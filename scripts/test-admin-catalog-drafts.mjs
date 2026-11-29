/** Exercise the shipped admin router with isolated SQLite, real sessions, and the emitted Demo module. */
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readdirSync, readFileSync } from 'node:fs';
import { handleAdmin } from '../src/api/admin.mjs';
import { createWorkspaceSession, SESSION_COOKIE } from '../src/platform/security/workspace-auth.mjs';
import { DEMO_CLIENT } from '../src/admin/demo-client.mjs';

const sql=new DatabaseSync(':memory:');
sql.exec('PRAGMA foreign_keys=ON');
const migrations=new URL('../migrations/',import.meta.url);
for(const file of readdirSync(migrations).filter(name=>name.endsWith('.sql')).sort())sql.exec(readFileSync(new URL(file,migrations),'utf8'));
function execute(s) {
  const stmt=sql.prepare(s.sql);
  if(stmt.columns().length)return {results:stmt.all(...s.values),meta:{changes:0}};
  return {results:[],meta:{changes:stmt.run(...s.values).changes}};
}
const db={
  prepare(query) {
    return {sql:query,values:[],bind(...values){this.values=values;return this;},async first(){return sql.prepare(this.sql).get(...this.values)||null;},async all(){return execute(this);},async run(){return execute(this);}};
  },
  async batch(statements){
    sql.exec('BEGIN IMMEDIATE');
    try{const results=statements.map(execute);sql.exec('COMMIT');return results;}catch(e){sql.exec('ROLLBACK');throw e;}
  }
};
const env={DB:db,ADMIN_PASSWORD:'fixture-owner',ADMIN_SECRET:'fixture-secret'};
const origin='https://drafts.synthetic.test',sessions={},fields={title:' Inspection camera ',model:'CAM-07',category:'Vision',description:'Global shutter'};
for(const role of ['owner','manager','sales','viewer']){
  let user=null;
  if(role!=='owner'){
    const now=new Date().toISOString();
    user={id:'qa-'+role,name:role,role,email:role+'@synthetic.example',password_hash:'fixture',active:1};
    sql.prepare('INSERT INTO admin_users(id,email,name,role,password_hash,active,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?)').run(user.id,user.email,user.name,role,user.password_hash,1,now,now);
  }
  sessions[role]=await createWorkspaceSession(db,env,user);
}
async function request(path='',method='GET',body,role='owner',overrides={}){
  const session=sessions[role],headers={'content-type':'application/json',origin,...(session?{cookie:SESSION_COOKIE+'='+session.token,'x-csrf-token':session.csrfToken}:{}),...overrides};
  const response=await handleAdmin(new Request(origin+'/admin/api/catalog-drafts'+path,{method,headers, ...(body!==undefined?{body:JSON.stringify(body)}:{})}),env,{});
  assert.match(response.headers.get('cache-control'),/no-store/);
  return {status:response.status,...await response.json()};
}
const attempt=async(promise,status,code)=>{
  const packet=await promise;assert.equal(packet.status,status,JSON.stringify(packet));if(code)assert.equal(packet.error?.code,code);return packet;
};
const audit=()=>sql.prepare("SELECT action,entity_id FROM crm_audit WHERE entity_type='catalog_drafts' ORDER BY id").all();
let n=0;async function test(name,fn){await fn();n++;console.log('PASS '+name);}
const failFetch=globalThis.fetch;let network=0;
globalThis.fetch=async()=>{network++;throw Error('Unexpected network access');};
try{
  let draft;
  await test('real route requires valid session, current CSRF, origin and write role before writing',async()=>{
    await attempt(request('','GET',undefined,'anonymous'),401);
    await attempt(request('','POST',fields,'sales',{'x-csrf-token':'stale'}),403,'INVALID_CSRF');
    await attempt(request('','POST',fields,'sales',{origin:'https://other.test'}),403,'INVALID_ORIGIN');
    await attempt(request('','POST',fields,'viewer'),403,'FORBIDDEN');
    const p=await attempt(request('','GET',undefined,'viewer'),200);assert.deepEqual(p.capabilities,{write:false,review:false});assert.equal(p.meta.total,0);assert.equal(audit().length,0);
  });
  await test('server validates schema and owns status, author and version',async()=>{
    for(const key of ['version','status','created_by','updated_by','id','published_at'])await attempt(request('','POST',{...fields,[key]:'x'}),422,'INVALID_FIELD');
    for(const bad of [{title:''},{model:'  '},{title:[]},{description:'x'.repeat(4001)}])await attempt(request('','POST',{...fields,...bad}),422,'VALIDATION_ERROR');
    await attempt(request('','POST',fields,'sales',{'content-type':'text/plain'}),415);
    await attempt(request('','POST',{...fields,description:'x'.repeat(90000)},'owner'),413);
    const p=await attempt(request('','POST',fields,'sales'),201);draft=p.data;
    assert.equal(draft.title,'Inspection camera');assert.equal(draft.status,'draft');assert.equal(draft.created_by,'qa-sales');assert.equal(draft.version,1);assert.deepEqual(p.capabilities,{write:true,review:false});
    assert.deepEqual((await request('/'+draft.id,'GET',undefined,'viewer')).data,draft);
  });
  await test('concurrent updates admit one writer and one audit entry; stale and invalid requests do not mutate',async()=>{
    const path='/'+draft.id;
    await attempt(request(path,'PATCH',{version:1,status:'approved'}),422,'INVALID_FIELD');
    await attempt(request(path,'PATCH',{title:'Missing version'}),422,'INVALID_VERSION');
    await attempt(request(path,'PATCH',{version:1}),422,'EMPTY_UPDATE');
    const responses=await Promise.all([request(path,'PATCH',{version:1,description:'Left'},'sales'),request(path,'PATCH',{version:1,description:'Right'},'manager')]);
    assert.deepEqual(responses.map(r=>r.status).sort(),[200,409]);assert.equal(responses.find(r=>r.status===409).error.code,'VERSION_CONFLICT');
    draft=(await request(path)).data;assert.equal(draft.version,2);assert.equal(audit().length,2);
    await attempt(request(path+'/approve','POST',{version:2}),409,'INVALID_STATE');
  });
  await test('submit, return, resubmit and approve enforce transitions and managerial review; approval stays internal',async()=>{
    const path='/'+draft.id;
    await attempt(request(path+'/submit','POST',{version:2,title:'hidden'}),422,'INVALID_FIELD');
    draft=(await attempt(request(path+'/submit','POST',{version:2},'sales'),200)).data;assert.equal(draft.status,'in_review');
    await attempt(request(path,'PATCH',{version:3,description:'edit while under review'}),409,'INVALID_STATE');
    for(const action of ['approve','return'])for(const role of ['sales','viewer'])await attempt(request(path+'/'+action,'POST',{version:3},role),403,'FORBIDDEN');
    draft=(await attempt(request(path+'/return','POST',{version:3},'manager'),200)).data;assert.equal(draft.status,'draft');
    await attempt(request(path+'/submit','POST',{version:4},'sales'),200);
    draft=(await attempt(request(path+'/approve','POST',{version:5},'manager'),200)).data;assert.equal(draft.status,'approved');assert.equal(draft.updated_by,'qa-manager');
    await attempt(request(path+'/return','POST',{version:6},'manager'),409,'INVALID_STATE');
    await attempt(request(path,'DELETE',{version:6},'owner'),405);
    assert.deepEqual(audit().map(r=>r.action),['created','updated','submit','return','submit','approve']);
    assert.equal(sql.prepare('SELECT count(*) n FROM ops_commerce_order_items').get().n,0);
  });
  await test('list uses global filtered counts with deterministic pagination and isolated status queues',async()=>{
    for(let i=0;i<3;i++)await attempt(request('','POST',{...fields,model:'TEST-'+i}),201);
    const p1=await request('?status=draft&q=tEsT&limit=2'),p2=await request('?status=draft&q=test&limit=2&page=2');
    assert.equal(p1.meta.total,3);assert.equal(p2.meta.total,3);assert.equal(p2.data.length,1);assert.equal(new Set([...p1.data,...p2.data].map(r=>r.id)).size,3);
    assert.equal((await request('?status=approved')).data[0].id,draft.id);
    for(const query of ['?status=published','?status=draft&status=approved','?page=0','?limit=101','?unsupported=1'])await attempt(request(query),422);
    await attempt(request('/unknown'),404);
  });
  await test('audit failure rolls back the version and transition in the same transaction',async()=>{
    const row=(await request('?status=draft&limit=1')).data[0];
    sql.exec("CREATE TRIGGER draft_test_abort BEFORE INSERT ON crm_audit WHEN NEW.entity_type='catalog_drafts' BEGIN SELECT RAISE(ABORT,'rollback test'); END");
    try{await attempt(request('/'+row.id+'/submit','POST',{version:row.version}),503);assert.equal((await request('/'+row.id)).data.version,row.version);assert.equal((await request('/'+row.id)).data.status,'draft');}finally{sql.exec('DROP TRIGGER draft_test_abort');}
  });
  await test('emitted Demo supports the full review flow, rejects stale edits, resets and never falls back to the live database',async()=>{
    const {createDemoWorkspace}=await import('data:text/javascript;base64,'+Buffer.from(DEMO_CLIENT).toString('base64'));
    const demo=createDemoWorkspace(),other=createDemoWorkspace(),call=(path='',method='GET',body)=>demo.api('catalog-drafts'+path,{method,body});
    const counts=(await call()).meta.total;assert.equal(counts,9);
    for(const state of ['draft','in_review','approved']){
      const queue=await call('?status='+state);assert.equal(queue.meta.total,3);
      assert.equal(new Set(queue.data.map(row=>row.title)).size,3);
      assert.equal(new Set(queue.data.map(row=>row.category)).size,3);
    }
    const fresh=(await call('','POST',fields)).data,path='/'+fresh.id;
    assert.equal((await call(path,'PATCH',{version:1,category:'Optics'})).data.version,2);
    await assert.rejects(call(path,'PATCH',{version:1,title:'Stale'}),e=>e.code==='VERSION_CONFLICT');
    await assert.rejects(call(path,'PATCH',{version:2,status:'approved'}),e=>e.code==='INVALID_FIELD');
    await assert.rejects(call(path+'/approve','POST',{version:2}),e=>e.code==='INVALID_STATE');
    await call(path+'/submit','POST',{version:2});await call(path+'/return','POST',{version:3});await call(path+'/submit','POST',{version:4});
    assert.equal((await call(path+'/approve','POST',{version:5})).data.status,'approved');
    assert.equal((await call('?q=Optics&status=approved')).meta.total,1);
    assert.equal((await other.api('catalog-drafts')).meta.total,9);demo.reset();assert.equal((await call()).meta.total,9);
    assert.equal((await request()).meta.total,4);assert.equal(network,0);
  });
  await test('a repeated or concurrent creation returns one draft per actor and request key; a different payload conflicts',async()=>{
    const key='QA-create-key-123',headers={'Idempotency-Key':key},before=audit().length;
    const [a,b]=await Promise.all([request('','POST',fields,'sales',headers),request('','POST',fields,'sales',headers)]);
    assert.deepEqual([a.status,b.status].sort(),[200,201]);assert.equal(a.data.id,b.data.id);assert.equal(audit().length,before+1);
    assert.equal(Object.hasOwn(a.data,'request_hash'),false);
    await attempt(request('/'+a.data.id,'PATCH',{version:1,title:'Updated title'},'sales'),200);
    const replay=await attempt(request('','POST',fields,'sales',headers),200);assert.equal(replay.data.title,'Updated title');
    await attempt(request('','POST',{...fields,title:'Different request'},'sales',headers),409,'IDEMPOTENCY_CONFLICT');
    const separate=await attempt(request('','POST',fields,'manager',headers),201);assert.notEqual(separate.data.id,a.data.id);
    await attempt(request('','POST',fields,'sales',{'Idempotency-Key':'bad'}),422,'INVALID_IDEMPOTENCY_KEY');
    const {createDemoWorkspace}=await import('data:text/javascript;base64,'+Buffer.from(DEMO_CLIENT).toString('base64'));
    const demo=createDemoWorkspace(),method='POST';
    const local=await Promise.all([1,2].map(()=>demo.api('catalog-drafts',{method,headers,body:fields})));
    assert.equal(local[0].data.id,local[1].data.id);assert.equal((await demo.api('catalog-drafts')).meta.total,10);
    await assert.rejects(demo.api('catalog-drafts',{method,headers,body:{...fields,category:'Other'}}),e=>e.code==='IDEMPOTENCY_CONFLICT');
    assert.equal(network,0);
  });
  await test('trade terms validate, survive edits and approvals, and preserve V12 idempotency in SQLite and Test mode',async()=>{
    const {createDemoWorkspace}=await import('data:text/javascript;base64,'+Buffer.from(DEMO_CLIENT).toString('base64'));
    const demo=createDemoWorkspace();
    const routes=[
      async(path,method,body,headers={})=>request(path,method,body,'owner',headers),
      async(path,method,body,headers={})=>{try{return {status:200,...await demo.api('catalog-drafts'+path,{method,body,headers})};}catch(e){return{status:e.status,error:{code:e.code}};}},
    ];
    for(const call of routes){
      const legacy={'Idempotency-Key':'trade-legacy-request'};
      const old=await call('','POST',fields,legacy);assert.ok(old.data.id);
      const path='/'+old.data.id,empty={sales_unit:null,min_order_qty:null,lead_time_days:null};
      const replay=await call('','POST',{...fields,...empty},legacy);
      assert.equal(replay.data.id,old.data.id);assert.equal(replay.data.min_order_qty,null);
      if(call===routes[0]){
        const hash=(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify({...fields,title:fields.title.trim()}))));
        const expected=Buffer.from(hash).toString('hex');
        assert.equal(sql.prepare('SELECT request_hash FROM catalog_drafts WHERE id=?').get(old.data.id).request_hash,expected);
      }
      assert.equal((await call('','POST',{...fields,sales_unit:'piece'},legacy)).error.code,'IDEMPOTENCY_CONFLICT');
      for(const invalid of [{sales_unit:'custom'},{min_order_qty:2},{sales_unit:'set',min_order_qty:0},{sales_unit:'set',min_order_qty:1000001},{sales_unit:'set',min_order_qty:1.5},{sales_unit:'set',min_order_qty:'2'},{lead_time_days:-1},{lead_time_days:3651},{lead_time_days:0.25},{lead_time_days:'3'}]){
        assert.equal((await call(path,'PATCH',{version:1,...invalid})).error.code,'VALIDATION_ERROR');
      }
      const upper={sales_unit:'kg',min_order_qty:1000000,lead_time_days:3650};
      const max=await call(path,'PATCH',{version:1,...upper});assert.equal(max.data.min_order_qty,1000000);assert.equal(max.data.lead_time_days,3650);
      assert.equal((await call(path,'PATCH',{version:2,sales_unit:null})).error.code,'VALIDATION_ERROR');
      const cleared=await call(path,'PATCH',{version:2,...empty});assert.equal(cleared.data.min_order_qty,null);
      const applied={sales_unit:'set',min_order_qty:1,lead_time_days:0};
      await call(path,'PATCH',{version:3,...applied});await call(path,'PATCH',{version:4,description:'Edited'});
      assert.equal((await call(path,'GET')).data.lead_time_days,0);
      await call(path+'/submit','POST',{version:5});const done=await call(path+'/approve','POST',{version:6});
      assert.equal(done.data.status,'approved');
      for(const [k,v] of Object.entries(applied))assert.equal(done.data[k],v);
      assert.equal((await call(path,'PATCH',{version:7,min_order_qty:2})).error.code,'INVALID_STATE');
    }
  });
  await test('official library images survive editing, primary changes, review, replay and the v13 migration in SQLite and Demo',async()=>{
    const {DRAFT_MEDIA}=await import('../src/platform/catalog-media.mjs');
    const {readLocalProductCatalogue}=await import('../src/api/products.mjs');
    const actual=(await readLocalProductCatalogue('en')).products.filter(product=>product.image);
    assert.deepEqual(DRAFT_MEDIA.map(i=>[i.id,i.model,i.source]),actual.map(p=>[p.id,p.model,p.image]));
    for(const image of DRAFT_MEDIA){const b=readFileSync(new URL('../public'+image.src,import.meta.url));assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP');}
    const legacy=new DatabaseSync(':memory:');
    try{
      legacy.exec(readFileSync(new URL('0012_catalog_drafts.sql',migrations),'utf8'));
      legacy.exec(readFileSync(new URL('0013_catalog_trade_terms.sql',migrations),'utf8'));
      legacy.exec("INSERT INTO catalog_drafts(id,title,model,request_hash,created_by,updated_by,created_at,updated_at,sales_unit,min_order_qty,lead_time_days) VALUES ('legacy','Legacy','Z','legacy-key','a','a','now','now','set',3,0)");
      legacy.exec(readFileSync(new URL('0014_catalog_draft_media.sql',migrations),'utf8'));
      assert.deepEqual({...legacy.prepare('SELECT request_hash,min_order_qty,lead_time_days,media_ids FROM catalog_drafts').get()},{request_hash:'legacy-key',min_order_qty:3,lead_time_days:0,media_ids:'[]'});
      assert.throws(()=>legacy.exec("UPDATE catalog_drafts SET media_ids='not JSON'"));
    }finally{legacy.close();}
    const {createDemoWorkspace}=await import('data:text/javascript;base64,'+Buffer.from(DEMO_CLIENT).toString('base64'));
    const demo=createDemoWorkspace(),[a,b,c]=DRAFT_MEDIA.map(i=>i.id);
    const routes=[
      (p,m,v,h={})=>request(p,m,v,'owner',h),
      async(p,method,body,headers={})=>{try{return await demo.api('catalog-drafts'+p,{method,body,headers});}catch(e){return{error:{code:e.code}};}},
    ];
    for(const call of routes){
      const prior={'Idempotency-Key':'catalog-v13-replay'},newKey={'Idempotency-Key':'catalog-v14-replay'},terms={...fields,sales_unit:'set',min_order_qty:3,lead_time_days:0};
      const old=await call('','POST',terms,prior),replay=await call('','POST',{...terms,media_ids:[]},prior);
      assert.equal(replay.data.id,old.data.id);assert.deepEqual(replay.data.media_ids,[]);
      const made=await call('','POST',{...terms,media_ids:[a,b]},newKey),path='/'+made.data.id;
      assert.deepEqual(made.data.media_ids,[a,b]);assert.equal((await call('','POST',{...terms,media_ids:[a,b]},newKey)).data.id,made.data.id);
      assert.equal((await call('','POST',{...terms,media_ids:[b,a]},newKey)).error.code,'IDEMPOTENCY_CONFLICT');
      for(const ids of ['url',null,['https://external.example/p.png'],[a,a],DRAFT_MEDIA.slice(0,7).map(i=>i.id)]){
        assert.equal((await call(path,'PATCH',{version:1,media_ids:ids})).error.code,'VALIDATION_ERROR');
      }
      assert.deepEqual((await call(path,'PATCH',{version:1,title:'Changed name'})).data.media_ids,[a,b]);
      assert.deepEqual((await call(path,'PATCH',{version:2,media_ids:[b,c]})).data.media_ids,[b,c]);
      assert.deepEqual((await call(path,'PATCH',{version:3,media_ids:[]})).data.media_ids,[]);
      await call(path,'PATCH',{version:4,media_ids:[c,a,b]});await call(path+'/submit','POST',{version:5});
      const final=await call(path+'/approve','POST',{version:6});assert.deepEqual(final.data.media_ids,[c,a,b]);assert.equal(final.data.status,'approved');
      const reopened=await call(path,'GET');assert.deepEqual(reopened.data.media_ids,[c,a,b]);
      assert.equal((await call(path,'PATCH',{version:7,media_ids:[]})).error.code,'INVALID_STATE');
    }
  });
  console.log(JSON.stringify({suite:'catalog-drafts',passed:n,failed:0,network,production:false}));
}finally{globalThis.fetch=failFetch;sql.close();}
