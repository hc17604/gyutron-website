/** Independent client-only demo contract/isolation review. No browser or live service. */
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {ensureRules,updateRule} from '../src/platform/operations/rules.mjs';
import {saveAutomation,enqueueRun} from '../src/platform/operations/scheduler.mjs';
import {createQuote,archiveQuote,issueQuote,updateQuote,getQuote,quoteSnapshot} from '../src/platform/quotes/repository.mjs';
import {handleWorkspaceExperience} from '../src/api/workspace-experience.mjs';
import {previewImport,commitImport} from '../src/platform/operations/imports.mjs';
import {readWorkspaceTestMode,createWorkspaceTransport,switchWorkspaceTestMode} from '../src/admin/test-mode.mjs';
import {STAGES,CURRENCIES,CUSTOMER_STATUSES,TASK_STATUSES,TASK_PRIORITIES,ACTIVITY_TYPES} from '../src/platform/crm/schema.mjs';
import {STATUS_VALUES} from '../src/platform/schemas.mjs';
import {CATALOG_DEMO_IMAGE_PATHS} from '../src/admin/catalog-demo-assets.mjs';

// Execute the real browser ESM, retaining its export semantics and denying imports.
if (typeof vm.SourceTextModule !== 'function') {
  const child=spawnSync(process.execPath,['--experimental-vm-modules',fileURLToPath(import.meta.url)],{stdio:'inherit'});
  process.exit(child.status??1);
}
const attempts=[];
const deny=kind=>(...args)=>{attempts.push({kind,target:String(args[0]??'').slice(0,180)});throw Error('DEMO_ISOLATION_FORBIDDEN: '+kind);};
const forbiddenStore={getItem:deny('storage.read'),setItem:deny('storage.write'),removeItem:deny('storage.remove'),clear:deny('storage.clear')};
const scope=vm.createContext({URL,URLSearchParams,TextEncoder,TextDecoder,AbortController,AbortSignal,DOMException,Blob,structuredClone,crypto:{randomUUID},
  fetch:deny('fetch'),XMLHttpRequest:deny('XMLHttpRequest'),WebSocket:deny('WebSocket'),EventSource:deny('EventSource'),
  navigator:{sendBeacon:deny('beacon')},localStorage:forbiddenStore,sessionStorage:forbiddenStore,indexedDB:{open:deny('indexedDB')},caches:{open:deny('cache')},
  console:{log(){},warn(){},error(){}},setTimeout,clearTimeout,
},{codeGeneration:{strings:false,wasm:false}});
const {DEMO_CLIENT}=await import('../src/admin/demo-client.mjs');
assert.equal(typeof DEMO_CLIENT,'string','Serve a real ESM demo asset.');
const emitted=new vm.SourceTextModule(DEMO_CLIENT,{context:scope,identifier:'shipped-demo.mjs',importModuleDynamically:deny('dynamic import')});
await emitted.link(deny('module import'));
await emitted.evaluate({timeout:5000});
const {createDemoWorkspace}=emitted.namespace;
assert.equal(typeof createDemoWorkspace,'function');
const plain=value=>JSON.parse(JSON.stringify(value));
const now=()=>Date.parse('2026-11-04T08:30:00.000Z');
let language='en';
const fresh=()=>createDemoWorkspace({now,language:()=>language});
const failures=[];let passed=0;
async function test(name,run){try{await run();passed++;}catch(error){failures.push({name,error:String(error.message),stack:String(error.stack||'').slice(0,1100)});}}
const id=row=>row?.public_id||row?.id;
const list=async(workspace,path)=>{const packet=await workspace.api(path);assert.ok(packet&&Array.isArray(packet.data),path+' must return a data array');return packet;};
const one=async(workspace,path)=>{const packet=await workspace.api(path);assert.ok(packet&&packet.data&&typeof packet.data==='object',path+' must return a data object');return packet.data;};
const send=(workspace,path,method,body)=>workspace.api(path,{method,body});
async function rejects(workspace,path,method,body,status){await assert.rejects(()=>send(workspace,path,method,body),error=>{assert.equal(error.status,status);assert.equal(typeof error.code,'string');assert.ok(error.code);return true;});}
const quoteInput=(customer,overrides={})=>({customer_id:id(customer),title:'Independent synthetic proposal',currency:'USD',seller_name:'Synthetic seller',recipient_company:customer.name,
  items:[{sku:'QA-SCOPE',description:'Synthetic inspection scope',unit:'pcs',quantity:3,unit_price_minor:1999}],discount_minor:100,tax_minor:500,shipping_minor:175,
  terms:'Fictional test terms. No external delivery or payment.',notes:'Printed synthetic note',...overrides});

await test('customer status counts cover all pages and preserve the selected market and owner',async()=>{
  const w=fresh();
  const base=await list(w,'customers?with_contacts=true&limit=100');
  assert.ok(base.data.length>25);
  const expected=rows=>Object.fromEntries(['active','prospect','inactive'].map(status=>[status,rows.filter(row=>row.status===status).length]));
  const all=expected(base.data);
  assert.deepEqual(plain(base.meta.status_counts),all);
  const first=base.data.find(row=>row.country&&row.owner_id);
  const scope=new URLSearchParams({with_contacts:'true',country:first.country,owner_id:first.owner_id,status:first.status,limit:'1'});
  const filtered=await list(w,'customers?'+scope);
  assert.deepEqual(plain(filtered.meta.status_counts),expected(base.data.filter(row=>row.country===first.country&&row.owner_id===first.owner_id)));
  assert.equal(filtered.meta.total,filtered.meta.status_counts[first.status]);
  const small=await list(w,'customers?with_contacts=true&page=2&limit=1');
  assert.equal(small.data.length,1);assert.deepEqual(plain(small.meta.status_counts),all);
});

function liveDemoParityFixture(){
  const sqlite=new DatabaseSync(':memory:');
  for(const name of ['0001_init','0002_order_intents','0003_admin_workspace','0004_admin_identity','0005_crm_relation_guards','0006_operations_quotes','0007_operations','0009_workspace_experience','0016_customer_management','0017_customer_pool_claimed_at'])sqlite.exec(readFileSync(new URL('../migrations/'+name+'.sql',import.meta.url),'utf8'));
  const db={prepare(sql){return{sql,values:[],bind(...values){this.values=values;return this;},async first(){return sqlite.prepare(sql).get(...this.values)||null;},async all(){return{success:true,results:sqlite.prepare(sql).all(...this.values)};},async run(){return{success:true,meta:{changes:Number(sqlite.prepare(sql).run(...this.values).changes)}};}};},async batch(statements){sqlite.exec('BEGIN');try{const results=statements.map(statement=>/^\s*(SELECT|PRAGMA)\b/i.test(statement.sql)?{success:true,results:sqlite.prepare(statement.sql).all(...statement.values)}:{success:true,meta:{changes:Number(sqlite.prepare(statement.sql).run(...statement.values).changes)}});sqlite.exec('COMMIT');return results;}catch(error){sqlite.exec('ROLLBACK');throw error;}}};
  return{db,sqlite,owner:{id:'owner',name:'Synthetic owner',role:'owner'},close:()=>sqlite.close()};
}

const MODULE_REQUESTS={
  overview:['dashboard'],catalog:['catalog?locale=en&limit=5','catalog/categories?locale=zh'],analytics:['operations/meta','operations/sources?limit=100','operations/analytics'],
  customers:['customers?limit=25','customers?pool=true&with_contacts=true','workspace/customer-overview','workspace/customer-groups'],pipeline:['opportunities?limit=25'],quotes:['quotes?limit=25'],tasks:['tasks?limit=25'],
  inbox:['intake?resource=leads&limit=25'],activity:['activities?limit=25'],sources:['operations/sources?limit=100','operations/imports','operations/sync-runs'],
  reports:['operations/reports'],automations:['operations/automations','operations/runs'],rules:['operations/rules'],
  agent:['intelligence/status','intelligence/conversations?limit=50','intelligence/documents?page=1&page_size=100'],
  memory:['intelligence/status','intelligence/memory?page=1&page_size=25'],models:['intelligence/models','intelligence/models/usage'],
  users:['system','team'],security:['system'],backup:['system','system/backups'],license:['intelligence/license','intelligence/license/history'],
  health:['system'],audit:['audit?limit=25'],settings:['system','team'],
};

await test('overview links retain exact open-pipeline and overdue scopes without turning totals into invented metrics',async()=>{
  const w=fresh(),summary=await one(w,'dashboard');
  const open=await list(w,'opportunities?closed=false&limit=100');
  const overdue=await list(w,'tasks?overdue=true&limit=100');
  const allTasks=await list(w,'tasks?limit=100');
  assert.equal(open.meta.total,summary.counts.open_opportunities);
  assert.ok(open.data.every(row=>!['won','lost'].includes(row.stage)));
  assert.equal(overdue.meta.total,summary.counts.overdue_tasks);
  assert.ok(overdue.data.every(row=>row.status!=='done'&&row.due_date<'2026-11-04'));
  assert.equal(allTasks.data.filter(row=>row.status!=='done').length,summary.counts.open_tasks);
  const inbox=await Promise.all(['leads','rfqs','support','downloads'].map(resource=>list(w,'intake?resource='+resource+'&status=new&limit=100')));
  assert.equal(inbox.reduce((sum,result)=>sum+result.meta.total,0),summary.counts.unread_intake);
});

await test('synthetic daily automation times match the displayed Singapore schedule through pause and resume',async()=>{
  const w=fresh(),packet=await list(w,'operations/automations?limit=100');
  const row=packet.data.find(record=>record.config?.daily_at==='08:00');assert.ok(row);
  assert.equal(row.next_run_at,'2026-11-05T00:00:00.000Z');
  assert.equal(row.last_run_at,'2026-11-04T00:00:00.000Z');
  const paused=await send(w,'operations/automations/'+id(row),'PATCH',{version:row.version,enabled:false});
  assert.equal(paused.data.next_run_at,null);
  const resumed=await send(w,'operations/automations/'+id(row),'PATCH',{version:paused.data.version,enabled:true});
  assert.equal(resumed.data.next_run_at,'2026-11-05T00:00:00.000Z');
  const changed=await send(w,'operations/automations/'+id(row),'PATCH',{version:resumed.data.version,config:{...row.config,daily_at:'09:45'}});
  assert.equal(changed.data.next_run_at,'2026-11-05T01:45:00.000Z');
});

await test('demonstration charts use varied underlying orders and reconcile to their filtered totals',async()=>{
  const w=fresh(),data=await one(w,'operations/analytics');
  assert.ok(new Set(data.series.map(day=>day.orders)).size>3,'The demonstration must contain actual day-to-day variation.');
  assert.equal(data.series.reduce((sum,day)=>sum+day.orders,0),data.counts.orders);
  const scoped=await one(w,'operations/analytics?currency=USD');
  assert.equal(scoped.series.reduce((sum,day)=>sum+day.orders,0),scoped.counts.orders);
  assert.ok(scoped.revenue_by_currency.every(row=>row.currency==='USD'));
  const pipeline=(await one(w,'dashboard')).pipeline;
  const stageCounts=STAGES.map(stage=>pipeline.filter(row=>row.stage===stage).reduce((sum,row)=>sum+row.count,0));
  assert.ok(new Set(stageCounts).size>3,'Funnel proportions must reflect the varied synthetic records.');
  assert.equal(stageCounts.reduce((sum,count)=>sum+count,0),(await list(w,'opportunities?limit=100')).meta.total);
});

await test('explicit test URL wins over stored mode, invalid inputs never enable testing implicitly',()=>{
  assert.equal(readWorkspaceTestMode('https://ops.example.test/admin?test=1',()=> '0'),true);
  assert.equal(readWorkspaceTestMode('https://ops.example.test/admin?test=0',()=> '1'),false);
  assert.equal(readWorkspaceTestMode('https://ops.example.test/admin',()=> '1'),true);
  for(const value of ['true','yes','on','constructor','__proto__',''])assert.equal(readWorkspaceTestMode('https://ops.example.test/admin?test='+value,()=> '1'),false);
  assert.equal(readWorkspaceTestMode('https://ops.example.test/admin',()=>{throw Error('Storage denied');}),false);
});

await test('demo transport routes every verb locally and never falls through on unknown routes or load failures',async()=>{
  let live=0;const local=[];let writes=0;
  const request=createWorkspaceTransport({demo:true,loadDemo:async()=>({api:async(path,opts)=>{local.push([path,opts.method||'GET']);if(path==='unknown')throw Object.assign(Error('Unknown'),{status:404,code:'NOT_FOUND'});return{data:{demo:true}};}}),liveRequest:async()=>{live++;throw Error('Real API must not run');},onWrite:n=>{writes+=n;assert.ok(writes>=0);}});
  for(const method of ['GET','HEAD','POST','PATCH','PUT','DELETE'])assert.equal((await request('synthetic',{method})).data.demo,true);
  await assert.rejects(()=>request('unknown',{method:'POST'}));assert.equal(local.length,7);assert.equal(live,0);assert.equal(writes,0);
  const unavailable=createWorkspaceTransport({demo:true,loadDemo:async()=>{throw Error('Demo asset unavailable');},liveRequest:()=>{live++;},onWrite:n=>writes+=n});
  await assert.rejects(()=>unavailable('customers',{method:'POST'}));assert.equal(live,0);assert.equal(writes,0);
});

await test('demo transport aborts stale results, never executes an aborted queued mutation, and balances write state',async()=>{
  let release,entered=0,writes=0,blocked=false;
  const request=createWorkspaceTransport({demo:true,loadDemo:()=>new Promise(resolve=>{release=resolve;}),liveRequest:deny('live fallback'),blocked:()=>blocked,onWrite:n=>writes+=n});
  const pending=request('customers',{method:'POST'});assert.equal(writes,1);blocked=true;release({api:()=>{entered++;}});
  await assert.rejects(()=>pending,error=>error.name==='AbortError');assert.equal(entered,0);assert.equal(writes,0);
  let finish;blocked=false;
  const inFlight=createWorkspaceTransport({demo:true,loadDemo:async()=>({api:()=>new Promise(resolve=>{finish=resolve;})}),liveRequest:deny('live fallback'),blocked:()=>blocked,onWrite:n=>writes+=n});
  const active=inFlight('customers',{method:'POST'});await Promise.resolve();assert.equal(typeof finish,'function');blocked=true;finish({data:{committedLocally:true}});
  await assert.rejects(()=>active,error=>error.name==='AbortError');assert.equal(writes,0);
});

await test('live transport never instantiates a demo adapter and counts active writes through rejection',async()=>{
  let adapters=0,writes=0,finish;
  const request=createWorkspaceTransport({demo:false,loadDemo:()=>{adapters++;throw Error('Must not load');},liveRequest:()=>new Promise((_,reject)=>{finish=reject;}),onWrite:n=>writes+=n});
  const pending=request('tasks/X',{method:'PATCH',body:{version:1,status:'done'}});assert.equal(writes,1);finish(Error('Synthetic live transport error'));await assert.rejects(()=>pending);assert.equal(writes,0);assert.equal(adapters,0);
});

await test('mode switching blocks busy writes and dirty cancellation without reload or discarded state',async()=>{
  for(const scenario of [{writes:1,busy:false,leave:true,reason:'busy'},{writes:0,busy:true,leave:true,reason:'busy'},{writes:0,busy:false,leave:false,reason:'declined'}]){
    const calls=[];const result=await switchWorkspaceTestMode({enabled:true,href:'https://ops.example.test/admin#customers?record=REAL',activeWrites:()=>scenario.writes,isBusy:()=>scenario.busy,canLeave:async()=>{calls.push('leave');return scenario.leave;},discard:()=>calls.push('discard'),persist:()=>calls.push('persist'),reload:()=>calls.push('reload')});
    assert.equal(result.changed,false);assert.equal(result.reason,scenario.reason);assert.ok(!calls.includes('discard')&&!calls.includes('reload')&&!calls.includes('persist'));
  }
});

await test('write beginning while a leave confirmation is pending prevents the later reload',async()=>{
  let writes=0,release;const effects=[];const pending=switchWorkspaceTestMode({enabled:true,href:'https://ops.example.test/admin#quotes?id=REAL',activeWrites:()=>writes,isBusy:()=>false,canLeave:()=>new Promise(resolve=>release=resolve),discard:()=>effects.push('discard'),persist:()=>effects.push('persist'),reload:()=>effects.push('reload')});
  writes=1;release(true);assert.equal((await pending).reason,'busy');assert.deepEqual(effects,[]);
});

await test('both mode transitions reload a clean route; denied storage still uses the authoritative URL',async()=>{
  for(const enabled of [true,false]){
    const effects=[];const result=await switchWorkspaceTestMode({enabled,href:'https://ops.example.test/admin?lang=zh&test='+(enabled?'0':'1')+'#customers?record=PRIVATE-ID&view_id=OTHER-MODE',activeWrites:()=>0,isBusy:()=>false,canLeave:async()=>true,discard:()=>effects.push('discard'),persist:()=>{effects.push('persist');throw Error('Storage denied');},reload:url=>effects.push(url)});
    assert.equal(result.changed,true);assert.equal(effects[0],'discard');assert.equal(effects[1],'persist');const target=effects[2];assert.equal(typeof target,'string');assert.ok(!target.includes('PRIVATE-ID')&&!target.includes('OTHER-MODE'));assert.equal(target,'/admin?lang=zh&test='+(enabled?'1':'0')+'#customers');
  }
});

await test('personal demo pins reorder pages, scope exports and reset without sharing another demo session',async()=>{
 const a=fresh(),b=fresh(),all='customers?with_contacts=true&limit=100',seeded=(await a.api(all)).data;
 const row=seeded.find(x=>!x.is_pinned);
 await a.api('workspace/customer-pins/'+row.public_id,{method:'PUT'});
 const mine=(await a.api('customers?with_contacts=true&pinned=true&limit=100')).data;
 assert.ok(mine.some(x=>x.public_id===row.public_id));assert.equal(mine.length,4);
 assert.ok((await a.api('customers?with_contacts=true&limit=1&page=4')).data[0].is_pinned);
 assert.equal((await b.api('customers?with_contacts=true&pinned=true&limit=100')).data.length,3);
 for(const [field,dir] of [['name','asc'],['name','desc'],['created_at','desc'],['updated_at','desc']]){
  const rows=(await a.api('customers?with_contacts=true&status=active&limit=100&sort='+field+'&dir='+dir)).data;
  assert.ok(rows.every(r=>r.status==='active'));
  assert.deepEqual(rows.map(r=>Boolean(r.is_pinned)),rows.map(r=>Boolean(r.is_pinned)).sort((x,y)=>Number(y)-Number(x)));
  for(const pinned of [true,false]){
   const values=rows.filter(r=>Boolean(r.is_pinned)===pinned).map(r=>r[field]);
   assert.deepEqual(values,values.slice().sort((a,b)=>String(a).localeCompare(String(b),undefined,{numeric:true})*(dir==='asc'?1:-1)));
  }
 }
 const csv=a.exportData('export?resource=customers&pinned=true');
 assert.ok(csv.content.includes(row.public_id));
 assert.ok(!csv.content.includes(seeded.find(x=>!x.is_pinned&&x.public_id!==row.public_id).public_id));
 await a.api('workspace/customer-pins/'+row.public_id,{method:'DELETE'});
 assert.equal((await a.api('customers?with_contacts=true&pinned=true&limit=100')).data.length,3);
 assert.equal((await a.api('customers/'+row.public_id)).data.version,row.version);
});
await test('customer management demo exposes all fixture distributions and real scope filters',async()=>{
 let clock=now();
 const w=createDemoWorkspace({now:()=>clock}),active=(await list(w,'customers?with_contacts=true&limit=100')).data;
 const pooled=(await list(w,'customers?with_contacts=true&pool=true&limit=100')).data;
 const archived=(await list(w,'customers?archived=true&limit=100')).data;
 assert.equal(archived.length,3);
 assert.ok(archived.every(row=>row.archived_at&&!row.in_pool));
 assert.equal(active.length+pooled.length+archived.length,48);
 assert.ok(pooled.length>=3&&pooled.every(row=>row.in_pool&&row.pool_entered_at&&row.owner_id));
 assert.ok(active.every(row=>!row.in_pool));
 for(const name of ['customer_stage','purchase_intent','annual_purchase_band','purchase_category','customer_source']){
  assert.ok(new Set(active.map(row=>row[name])).size>=4,name);
  const value=active.find(row=>row[name]!==null)?.[name];
  const result=await list(w,'customers?with_contacts=true&'+new URLSearchParams({[name]:value}));
  assert.ok(result.data.length>0&&result.data.every(row=>String(row[name])===String(value)),name);
 }
 const overview=await one(w,'workspace/customer-overview');
 const warnings=await list(w,'customers?with_contacts=true&churn=true&limit=100');
 assert.equal(overview.pool_count,pooled.length);
 assert.equal(overview.churn_count,warnings.meta.total);
 assert.ok(warnings.meta.total>=4&&warnings.meta.total<=10);
 assert.equal(Object.values(overview.stage_counts).reduce((sum,value)=>sum+value,0),active.length);
 assert.ok(Object.hasOwn(overview.followups,'previous'));
 assert.ok(overview.followups.current>0);
 assert.ok(overview.followups.previous>0);
 assert.ok(overview.won_customers.current>0&&overview.won_customers.current<active.length/2);
 assert.ok(warnings.data.filter(row=>row.last_followup_at).length>=2);
 assert.ok(warnings.data.filter(row=>!row.last_followup_at).length>=2);
 assert.ok(warnings.data.every(row=>Date.parse(row.last_followup_at||row.created_at)<=clock-30*86400000));
 for(const tier of ['never','30','60','90','180','365']){
  const match=await list(w,'customers?no_sale_days='+tier+'&limit=100');
  const expected=active.filter(row=>tier==='never'?!row.last_sale_at:row.last_sale_at&&Date.parse(row.last_sale_at)<now()-Number(tier)*86400000);
  assert.ok(match.meta.total>0&&match.meta.total<active.length,tier);
  assert.deepEqual(match.data.map(id).sort(),expected.map(id).sort(),tier);
  clock+=60000;
  const shortlyAfter=await list(w,'customers?no_sale_days='+tier+'&limit=100');
  clock-=60000;
  assert.deepEqual(shortlyAfter.data.map(id).sort(),match.data.map(id).sort(),'Seeded duration filter is stable while inspecting '+tier);
 }
});

await test('demo churn matches follow-up and creation ages and restarts after claiming',async()=>{
 const end=now(),day=86400000;
 let clock=end-31*day;
 const w=createDemoWorkspace({now:()=>clock});
 const make=async name=>(await send(w,'customers','POST',{name,status:'active'})).data;
 const follow=async row=>send(w,'activities','POST',{customer_id:id(row),type:'call',subject:'Fixture follow-up'});
 const oldNone=await make('QA old unfollowed'),oldFollow=await make('QA old follow-up'),recentFollow=await make('QA recent follow-up');
 await follow(oldFollow);
 clock=end-5*day;
 await follow(recentFollow);
 clock=end;
 const fresh=await make('QA newly created');
 const customers=[fresh,oldNone,oldFollow,recentFollow];
 const values=await Promise.all(customers.map(async row=>(await one(w,'customers/'+id(row))).churn));
 assert.deepEqual(values,[0,1,1,0]);
 const returned=(await send(w,'workspace/customer-pool','POST',{action:'return',records:[{id:id(oldNone),version:oldNone.version}]})).data[0];
 assert.equal(returned.ok,true);
 const claimed=(await send(w,'workspace/customer-pool','POST',{action:'claim',records:[{id:id(oldNone),version:returned.data.version}]})).data[0];
 assert.equal(claimed.ok,true);
 assert.equal((await one(w,'customers/'+id(oldNone))).churn,0);
 assert.ok(!(await list(w,'customers?churn=true&limit=100')).data.some(row=>id(row)===id(oldNone)));
 clock=end+30*day;
 assert.equal((await one(w,'customers/'+id(oldNone))).churn,1,'Exactly thirty days after the claim qualifies.');
});

await test('customer stage, interest, group membership, pool and localized export share the same demo records',async()=>{
 const w=fresh();
 const created=(await send(w,'customers','POST',{name:'QA synthetic customer',status:'active',customer_stage:'inquiry',purchase_intent:1,annual_purchase_band:'10k_50k',purchase_category:'Mechanics',customer_source:'Trade fair'})).data;
 const route='customers/'+created.public_id;
 const updated=(await send(w,route,'PATCH',{version:created.version,customer_stage:'sample_order',purchase_intent:3})).data;
 assert.equal(updated.status,'active');
 assert.equal(updated.customer_stage,'sample_order');assert.equal(updated.purchase_intent,3);
 assert.ok((await list(w,'customers?no_sale_days=never')).data.some(row=>row.public_id===created.public_id));
 assert.ok(!(await list(w,'customers?no_sale_days=30')).data.some(row=>row.public_id===created.public_id),'An unknown date is not an elapsed period.');
 const groups=await list(w,'workspace/customer-groups');
 assert.ok(groups.data.length>=4);
 const group=(await send(w,'workspace/customer-groups','POST',{name:'QA priority accounts'})).data;
 const groupRoute='workspace/customer-groups/'+group.id;
 const request={records:[{id:created.public_id,version:updated.version}]};
 const assigned=(await send(w,groupRoute+'/members','POST',{...request,action:'add'})).data[0];
 assert.equal(assigned.ok,true);
 assert.equal((await list(w,'customers?group_id='+group.id)).meta.total,1);
 const csv=w.exportData('export?resource=customers&group_id='+group.id+'&language=zh').content;
 assert.match(csv,/QA priority accounts/);assert.match(csv,/QA synthetic customer/);
 const sent=(await send(w,'workspace/customer-pool','POST',{action:'return',records:[{id:created.public_id,version:assigned.data.version}]})).data[0];
 assert.equal(sent.ok,true);assert.equal(sent.data.in_pool,1);assert.ok(sent.data.pool_entered_at);
 assert.equal((await list(w,'customers?group_id='+group.id)).meta.total,0);
 const conflict=(await send(w,'workspace/customer-pool','POST',{action:'claim',...request})).data[0];
 assert.equal(conflict.error.code,'VERSION_CONFLICT');
 const claimed=(await send(w,'workspace/customer-pool','POST',{action:'claim',records:[{id:created.public_id,version:sent.data.version}]})).data[0];
 assert.equal(claimed.ok,true);assert.equal(claimed.data.owner_id,'owner');assert.equal(claimed.data.in_pool,0);
 assert.equal((await list(w,'customers?group_id='+group.id)).meta.total,1);
 const renamed=(await send(w,groupRoute,'PATCH',{version:group.version,name:'QA renamed accounts'})).data;
 assert.equal(renamed.customer_count,1);
 await send(w,groupRoute,'DELETE',{version:renamed.version});
 assert.equal((await one(w,route)).name,'QA synthetic customer');
 assert.equal((await list(w,'customers?group_id='+group.id)).meta.total,0);
});

await test('demo customer audit names resolve from the same store after pool changes and archiving',async()=>{
 const w=fresh();
 const seed=(await list(w,'audit?entity_type=customers&limit=25')).data;
 assert.ok(seed.length>0&&seed.every(row=>row.customer_name));
 const customer=(await send(w,'customers','POST',{name:'QA audit account'})).data;
 const move=async(action,version)=>(await send(w,'workspace/customer-pool','POST',{action,records:[{id:id(customer),version}]})).data[0];
 const returned=await move('return',customer.version);
 assert.equal(returned.ok,true);
 const claimed=await move('claim',returned.data.version);
 assert.equal(claimed.ok,true);
 await send(w,'customers/'+id(customer),'DELETE',{version:claimed.data.version});
 assert.ok(!(await list(w,'customers?limit=100')).data.some(row=>id(row)===id(customer)));
 const audit=(await list(w,'audit?entity_type=customers&entity_id='+id(customer))).data;
 assert.deepEqual([...audit.map(row=>row.action)].sort(),['archived','created','pool_claimed','pool_returned'].sort());
 assert.ok(audit.every(row=>row.customer_name===customer.name));
 assert.equal((await one(w,'audit/'+id(audit[0]))).customer_name,customer.name);
});

await test('mode changes preserve both queues but remove source-specific records and filters',async()=>{
 for(const enabled of [true,false])for(const entry of ['view=trade&queue=orders','view=delivery&queue=fulfillment']){
  let route;
  const {changed}=await switchWorkspaceTestMode({enabled,href:'https://workspace.example/admin?lang=en#analytics?'+entry+'&order_id=PRIVATE&q=buyer%40example.org&source_id=DEMO&page=2',activeWrites:()=>0,isBusy:()=>false,canLeave:async()=>true,discard:()=>{},persist:()=>{},reload:url=>{route=url;}});
  assert.equal(changed,true);assert.equal(route,'/admin?lang=en&test='+(enabled?'1':'0')+'#analytics?'+entry);
 }
});

await test('real navigation registry requires demo data for every module, including future additions',async()=>{
  const {renderAdminWorkspace}=await import('../src/admin/shell.mjs');
  const shell=renderAdminWorkspace({principal:{id:'qa-owner',name:'Synthetic QA',role:'owner'}});
  const navigation=[...shell.matchAll(/data-nav="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(navigation.length>=22);assert.equal(new Set(navigation).size,navigation.length);
  const w=fresh();assert.deepEqual([...w.modules].sort(),[...navigation].sort());
  assert.deepEqual(Object.keys(MODULE_REQUESTS).sort(),[...navigation].sort(),'Add explicit endpoint contract assertions for a newly added module.');
  for(const module of navigation)for(const path of MODULE_REQUESTS[module]){
    const packet=await w.api(path);assert.ok(packet&&Object.hasOwn(packet,'data'),module+': '+path+' has no JSON data envelope');
    assert.ok(packet.data!==null&&packet.data!==undefined,module+': '+path+' must not fake successful null data');
    if(Array.isArray(packet.data))assert.ok(packet.data.length>0,module+': '+path+' has no seeded data');
  }
});

await test('module execution and all controller endpoints use zero network or persistent storage',async()=>{
  const w=fresh();for(const paths of Object.values(MODULE_REQUESTS))for(const path of paths)await w.api(path);
  assert.deepEqual(attempts,[]);
  for(const name of ['api','reset','exportData','printQuote'])assert.equal(typeof w[name],'function',name);
});

await test('seeded customer/opportunity/task/activity relations resolve to actual records',async()=>{
  const w=fresh(),assigned=(await list(w,'customers?limit=100')).data,pool=(await list(w,'customers?pool=true&limit=100')).data,
   archived=(await list(w,'customers?archived=true&limit=100')).data,customers=[...assigned,...pool,...archived],opportunities=(await list(w,'opportunities?limit=100')).data;
  assert.equal(customers.length,48);
  assert.equal(new Set(customers.map(id)).size,48,'The three list scopes must account for all 48 seeded customers without overlap.');
  assert.ok(customers.length>=40);assert.ok(opportunities.length>=60);
  const customerIds=new Set(customers.map(id)),opportunityIds=new Set(opportunities.map(id));
  const auditTargets={customers:customerIds,opportunities:opportunityIds,quotation:new Set((await list(w,'quotes?limit=100')).data.map(id)),
    'intake.leads':new Set((await list(w,'intake?resource=leads&limit=100')).data.map(id)),authentication:new Set(['owner']),
    backup:new Set((await list(w,'system/backups')).data.map(row=>row.filename))};
  for(const entry of (await list(w,'audit?limit=100')).data)assert.ok(auditTargets[entry.entity_type]?.has(entry.entity_id),'Audit entry must identify an existing entity of its stated type.');
  for(const row of customers)assert.ok(CUSTOMER_STATUSES.includes(row.status));
  for(const row of opportunities){assert.ok(customerIds.has(row.customer_id),'Dangling opportunity customer');assert.ok(Number.isSafeInteger(row.amount_minor));assert.ok(STAGES.includes(row.stage));assert.ok(CURRENCIES.includes(row.currency));}
  const tasks=(await list(w,'tasks?limit=100')).data,activities=(await list(w,'activities?limit=100')).data;
  assert.ok(tasks.length>=50);assert.ok(activities.length>0);
  for(const row of tasks){assert.ok(TASK_STATUSES.includes(row.status));assert.ok(TASK_PRIORITIES.includes(row.priority));}
  for(const row of activities)assert.ok(ACTIVITY_TYPES.includes(row.type));
  for(const row of [...tasks,...activities]){if(row.customer_id)assert.ok(customerIds.has(row.customer_id));if(row.opportunity_id){assert.ok(opportunityIds.has(row.opportunity_id));const opportunity=opportunities.find(o=>id(o)===row.opportunity_id);if(row.customer_id)assert.equal(row.customer_id,opportunity.customer_id);}}
  const linkedRequest=(await w.api('intake/rfqs/DEMO-RFQS-14')).data;
  assert.equal(linkedRequest.conversion.customer_id,linkedRequest.customer_id);
  assert.equal(linkedRequest.conversion.opportunity_id,linkedRequest.opportunity_id);
  assert.equal(linkedRequest.quantity,'20–50 pcs');
  assert.equal((await w.api('intake/rfqs/DEMO-RFQS-0')).data.conversion,null);
  for(const path of ['leads','rfqs','support','downloads']){const rows=(await list(w,'intake?resource='+path+'&limit=25')).data;assert.ok(rows.length>0,path+' needs synthetic examples');const table={leads:'leads',rfqs:'rfqs',support:'support_requests',downloads:'download_requests'}[path];for(const row of rows){assert.ok(STATUS_VALUES[table].includes(row.status),path+' contains a non-production state '+row.status);if(row.customer_id)assert.ok(customerIds.has(row.customer_id));if(row.opportunity_id)assert.equal(opportunities.find(o=>id(o)===row.opportunity_id)?.customer_id,row.customer_id,'Converted inbox item links to a different customer.');}}
});

await test('pagination, search and filters operate on the whole synthetic set',async()=>{
  const w=fresh(),a=await list(w,'customers?page=1&limit=7'),b=await list(w,'customers?page=2&limit=7');
  assert.equal(a.data.length,7);assert.equal(b.data.length,7);assert.ok(a.meta.total>14);assert.equal(a.meta.page,1);assert.equal(b.meta.page,2);
  assert.ok(!a.data.some(x=>b.data.some(y=>id(x)===id(y))),'Pages must not repeat the first records.');
  const target=b.data[3],search=await list(w,'customers?q='+encodeURIComponent(target.name));assert.ok(search.data.some(r=>id(r)===id(target)));
  const status=target.status,filtered=await list(w,'customers?status='+encodeURIComponent(status)+'&limit=100');assert.ok(filtered.data.length);assert.ok(filtered.data.every(r=>r.status===status));
  const byCustomer=await list(w,'opportunities?customer_id='+encodeURIComponent(id(target))+'&limit=100');assert.ok(byCustomer.data.every(r=>r.customer_id===id(target)));
  assert.equal((await list(w,'customers?q=INDEPENDENT_QA_DOES_NOT_EXIST_78934')).data.length,0);
});

await test('Inbox oldest received reverses the full synthetic order and its exports in English and Chinese',async()=>{
  const ids=rows=>Array.from(rows,id);
  const csvIds=content=>content.split('\r\n').slice(1).map(line=>/^"(DEMO-[A-Z]+-\d+)"/.exec(line)?.[1]);
  for(const lang of ['en','zh']){
    const w=createDemoWorkspace({now,language:()=>lang});
    for(const resource of ['leads','rfqs','support','downloads']){
      const query='resource='+resource;
      const latest=await list(w,'intake?'+query+'&limit=100');
      const explicitLatest=await list(w,'intake/'+resource+'?dir=desc&limit=100');
      const oldest=await list(w,'intake?'+query+'&dir=asc&limit=100');
      assert.ok(latest.data.length>4,resource+' has enough records to paginate');
      assert.ok(latest.data.some((row,index)=>index>0&&row.created_at===latest.data[index-1].created_at),resource+' exercises stable arrival ties');
      assert.deepEqual(ids(explicitLatest.data),ids(latest.data));
      assert.deepEqual(ids(oldest.data),ids(latest.data).reverse());
      assert.deepEqual(ids((await list(w,'intake?'+query+'&dir=asc&page=2&limit=4')).data),ids(oldest.data).slice(4,8));
      assert.deepEqual(csvIds(w.exportData('export?'+query).content),ids(latest.data));
      assert.deepEqual(csvIds(w.exportData('export?'+query+'&dir=asc').content),ids(oldest.data));
      const company=oldest.data.find(row=>row.status==='new').company;
      const scope=query+'&status=new&dir=asc&q='+encodeURIComponent(company);
      const filtered=await list(w,'intake?'+scope);
      assert.ok(filtered.data.length>0);
      assert.ok(filtered.data.every(row=>row.status==='new'&&row.company===company));
      assert.deepEqual(csvIds(w.exportData('export?'+scope).content),ids(filtered.data));
      assert.deepEqual(ids((await list(w,'intake?'+query+'&limit=100')).data),ids(latest.data));
    }
  }
});

await test('customer CRUD, CAS conflict, archive and restore persist only within one instance',async()=>{
  const w=fresh(),other=fresh();const payload={name:'Independent demo contract co',contact_name:'Synthetic reviewer',email:'independent@example.test',country:'SG',industry:'Automation',status:'active',notes:'Only in this demo instance'};
  const before=plain(payload),created=(await send(w,'customers','POST',payload)).data;assert.ok(id(created));assert.deepEqual(payload,before);
  let saved=(await send(w,'customers/'+id(created),'PATCH',{version:created.version,notes:'Changed locally'})).data;assert.equal(saved.notes,'Changed locally');assert.ok(saved.version>created.version);
  await rejects(w,'customers/'+id(created),'PATCH',{version:created.version,notes:'Must not overwrite'},409);
  assert.equal((await one(w,'customers/'+id(created))).notes,'Changed locally');
  assert.equal((await list(other,'customers?q=Independent%20demo%20contract')).data.length,0);
  saved=(await send(w,'customers/'+id(created),'DELETE',{version:saved.version})).data;assert.ok(saved.archived_at);
  assert.ok(!(await list(w,'customers?q=Independent%20demo%20contract')).data.some(r=>id(r)===id(created)));
  assert.ok((await list(w,'customers?archived=true&q=Independent%20demo%20contract')).data.some(r=>id(r)===id(created)));
  saved=(await send(w,'customers/'+id(created)+'/restore','POST',{version:saved.version})).data;assert.ok(!saved.archived_at);
  w.reset();assert.equal((await list(w,'customers?q=Independent%20demo%20contract')).data.length,0);
});

await test('callers cannot mutate internal records through returned envelopes or bootstrap references',async()=>{
  const w=fresh(),packet=await list(w,'customers?limit=25'),original=plain(packet.data[0]);packet.data[0].name='MUTATED RETURN';packet.data.push({public_id:'ghost'});packet.meta.total=0;
  assert.deepEqual(plain(await one(w,'customers/'+id(original))),original);
  const boot=await one(w,'bootstrap');boot.principal.role='viewer';boot.permissions={};assert.notEqual((await one(w,'bootstrap')).principal.role,'viewer');
});

await test('contacts and saved views support real versioned editing and customer relationships',async()=>{
  const w=fresh(),customer=(await list(w,'customers?limit=1')).data[0];
  let contact=(await send(w,'workspace/contacts','POST',{customer_id:id(customer),name:'Independent synthetic contact',email:'contact@example.test',job_title:'Engineering',is_primary:true})).data;
  assert.ok(id(contact));let related=await one(w,'workspace/record/customers/'+id(customer));assert.ok(related.related.contacts.some(c=>id(c)===id(contact)));
  contact=(await send(w,'workspace/contacts/'+id(contact),'PATCH',{version:contact.version,job_title:'Purchasing'})).data;assert.equal(contact.job_title,'Purchasing');
  const contacts=(await list(w,'workspace/contacts?customer_id='+encodeURIComponent(id(customer)))).data;assert.equal(contacts.filter(c=>c.is_primary&&!c.archived_at).length,1);
  let view=(await send(w,'workspace/views','POST',{resource:'customers',name:'Independent active accounts',visibility:'private',config:{filters:{status:'active'},columns:['name','status'],sort:'name',dir:'asc',limit:25}})).data;
  assert.ok(view.id);assert.ok((await list(w,'workspace/views?resource=customers')).data.some(v=>v.id===view.id));
  const oldVersion=view.version;view=(await send(w,'workspace/views/'+view.id,'PATCH',{version:view.version,name:'Renamed independent view'})).data;assert.equal(view.name,'Renamed independent view');
  await rejects(w,'workspace/views/'+view.id,'PATCH',{version:oldVersion,name:'Stale'},409);
  await send(w,'workspace/views/'+view.id,'DELETE',{version:view.version});assert.ok(!(await list(w,'workspace/views?resource=customers')).data.some(v=>v.id===view.id));
});

await test('bulk operations return per-record conflicts and honor the bounded five-record contract',async()=>{
  const w=fresh(),tasks=(await list(w,'tasks?limit=6')).data;
  const result=(await send(w,'workspace/bulk','POST',{resource:'tasks',action:'update',records:[{id:id(tasks[0]),version:tasks[0].version},{id:id(tasks[1]),version:tasks[1].version+100}],changes:{priority:'urgent'}})).data;
  assert.equal(result.results.length,2);assert.equal(result.results[0].ok,true);assert.equal(result.results[1].ok,false);assert.equal(result.results[1].error.code,'VERSION_CONFLICT');
  assert.equal((await one(w,'tasks/'+id(tasks[0]))).priority,'urgent');assert.equal((await one(w,'tasks/'+id(tasks[1]))).priority,tasks[1].priority);
  await rejects(w,'workspace/bulk','POST',{resource:'tasks',action:'update',records:tasks.map(t=>({id:id(t),version:t.version})),changes:{priority:'low'}},422);
});

await test('CSV preview does not import records; commit is idempotent and analytics reflects actual imported amounts',async()=>{
  const w=fresh(),source=(await send(w,'operations/sources','POST',{name:'Independent CSV sandbox',kind:'csv_generic'})).data;
  const csv='external_id,order_number,email,status,total,currency,created_at\nINDEPENDENT-ORDER,DEMO-NEW,buyer@example.test,paid,123.45,USD,2026-11-04\nINDEPENDENT-ORDER,DEMO-DUP,buyer@example.test,paid,900,USD,2026-11-04\nINVALID-ORDER,BAD,buyer@example.test,paid,1.001,USD,2026-11-04';
  const staged=(await send(w,'operations/imports/preview','POST',{source_id:id(source),entity:'orders',format:'generic',csv})).data;assert.equal(staged.batch.valid_rows,1);assert.equal(staged.batch.invalid_rows,1);assert.equal(staged.batch.duplicate_rows,1);
  const filter='source_id='+encodeURIComponent(id(source))+'&from=2026-11-01&to=2026-11-04';
  assert.equal((await list(w,'operations/records?entity=orders&'+filter)).data.length,0);
  let batch=staged.batch;for(let i=0;i<10&&batch.status!=='completed';i++)batch=(await send(w,'operations/imports/'+id(batch)+'/commit','POST',{version:batch.version})).data;
  assert.equal(batch.status,'completed');assert.equal(batch.imported_rows,1);await send(w,'operations/imports/'+id(batch)+'/commit','POST',{version:batch.version});
  const orders=(await list(w,'operations/records?entity=orders&'+filter)).data;assert.equal(orders.length,1);assert.equal(orders[0].total_minor,12345);
  const analytics=await one(w,'operations/analytics?'+filter);assert.equal(analytics.counts.orders,1);assert.equal(analytics.revenue_by_currency.find(v=>v.currency==='USD').amount_minor_exact,'12345');
  const artifact=w.exportData('operations/imports/'+id(batch)+'/errors.csv');assert.match(artifact.mime,/csv/);assert.match(artifact.content,/INVALID|1\.001|fraction|invalid/i);
});

await test('fully refunded orders remain in before-refund order value while payment movement is reconciled separately',async()=>{
  const w=fresh(),source=(await send(w,'operations/sources','POST',{name:'Independent refund fixture',kind:'csv_generic'})).data;
  async function imported(entity,csv){let batch=(await send(w,'operations/imports/preview','POST',{source_id:id(source),entity,format:'generic',csv})).data.batch;assert.equal(batch.valid_rows,entity==='orders'?1:2);for(let step=0;step<10&&batch.status!=='completed';step++)batch=(await send(w,'operations/imports/'+id(batch)+'/commit','POST',{version:batch.version})).data;assert.equal(batch.status,'completed');}
  await imported('orders','external_id,status,total,currency,created_at\nREFUNDED-ONE,refunded,100.00,USD,2026-11-04');
  await imported('payments','external_id,order_external_id,status,amount,currency,created_at\nPAID-ONE,REFUNDED-ONE,paid,100.00,USD,2026-11-04\nREFUND-ONE,REFUNDED-ONE,refunded,100.00,USD,2026-11-04');
  const analytics=await one(w,'operations/analytics?source_id='+encodeURIComponent(id(source))+'&from=2026-11-04&to=2026-11-04');
  assert.equal(analytics.counts.orders,1);assert.equal(analytics.revenue_by_currency.find(v=>v.currency==='USD')?.amount_minor_exact,'10000');
  assert.equal(analytics.series[0].revenue_by_currency.find(v=>v.currency==='USD')?.amount_minor_exact,'10000');
  const ledger=analytics.reconciliation.payments_by_currency.find(v=>v.currency==='USD');assert.equal(ledger.paid_minor_exact,'10000');assert.equal(ledger.refunded_minor_exact,'10000');assert.equal(ledger.net_minor_exact,'0');
});

await test('unknown endpoints, unsupported methods and absolute remote URLs fail closed',async()=>{
  const w=fresh();for(const path of ['future-module/records','customers/DOES-NOT-EXIST','operations/future-route','intelligence/future-route']){
    await assert.rejects(()=>w.api(path),error=>{assert.ok([404,405,422].includes(error.status));assert.equal(typeof error.code,'string');return true;});
  }
  for(const path of ['https://example.test/admin/api/customers','//example.test/customers'])await assert.rejects(()=>w.api(path));
  await assert.rejects(()=>w.api('dashboard',{method:'TRACE'}));assert.deepEqual(attempts,[]);
});

await test('aborted calls do not create records and JSON string bodies behave like object bodies',async()=>{
  const w=fresh(),abort=new AbortController();abort.abort();const count=(await list(w,'customers?limit=100')).meta.total;
  await assert.rejects(()=>w.api('customers',{method:'POST',signal:abort.signal,body:{name:'Must not exist'}}),error=>error.name==='AbortError');
  assert.equal((await list(w,'customers?limit=100')).meta.total,count);
  const created=(await w.api('customers',{method:'POST',body:JSON.stringify({name:'JSON body demo customer',status:'prospect'})})).data;
  assert.equal((await one(w,'customers/'+id(created))).name,'JSON body demo customer');
});

await test('quotes use exact minor totals, validate integers and reject subtotal overflow',async()=>{
  const w=fresh(),customer=(await list(w,'customers?limit=1')).data[0],payload=quoteInput(customer);
  const calculated=(await send(w,'quotes/calculate','POST',payload)).data;
  assert.equal(calculated.subtotal_minor,5997);assert.equal(calculated.total_minor,6572);
  const max=(await send(w,'quotes/calculate','POST',quoteInput(customer,{items:[{description:'Free scope',quantity:Number.MAX_SAFE_INTEGER,unit_price_minor:0}],discount_minor:0,tax_minor:0,shipping_minor:0}))).data;assert.equal(max.total_minor,0);
  for(const items of [[{description:'fraction',quantity:1.5,unit_price_minor:1}],[{description:'overflow',quantity:2,unit_price_minor:1000000000000}],[{description:'A',quantity:1,unit_price_minor:600000000000},{description:'B',quantity:1,unit_price_minor:600000000000}]]){
    await rejects(w,'quotes/calculate','POST',quoteInput(customer,{items,discount_minor:400000000000,tax_minor:0,shipping_minor:0}),422);
  }
});

await test('issuing freezes quote data, revisions preserve linkage, and local print escapes content',async()=>{
  const w=fresh(),customer=(await list(w,'customers?limit=1')).data[0];let quote=(await send(w,'quotes','POST',quoteInput(customer,{title:'<script>never_execute()</script>'}))).data;
  quote=(await send(w,'quotes/'+id(quote)+'/issue','POST',{version:quote.version})).data;assert.equal(quote.status,'issued');
  await assert.rejects(()=>send(w,'quotes/'+id(quote),'PATCH',{version:quote.version,title:'Cannot mutate issued'}));
  const frozen=plain(await one(w,'quotes/'+id(quote)));await send(w,'customers/'+id(customer),'PATCH',{version:customer.version,name:'Changed current CRM name'});
  assert.deepEqual(plain(await one(w,'quotes/'+id(quote))),frozen);
  const revision=(await send(w,'quotes/'+id(quote)+'/revise','POST',{version:quote.version})).data;assert.equal(revision.status,'draft');assert.equal(revision.revision,quote.revision+1);assert.equal(revision.family_id,quote.family_id);
  const html=w.printQuote(id(quote),{lang:'en'});assert.equal(typeof html,'string');assert.match(html,/test|demo|fictional/i);assert.ok(!html.includes('<script>never_execute()'));assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(!/https?:\/\/|\/admin\/api\//i.test(html),'Local demo print must not include remote resources or live API links.');
});

await test('local export artifacts contain demo records only and cannot fetch live backups',async()=>{
  const w=fresh();const csv=w.exportData('export?resource=customers');assert.equal(typeof csv.content,'string');assert.match(csv.mime,/csv/);assert.ok(csv.content.split('\n').length>20);
  const [rawHeader,...rawRows]=csv.content.trimStart().split('\r\n');assert.match(rawHeader,/"public_id"/);
  const cells=line=>line.match(/"(?:[^"]|"")*"/g)||[];
  const referenceColumns=new Set(cells(rawHeader).flatMap((key,index)=>['"id"','"public_id"'].includes(key)?[index]:[]));
  const expectedRows=rawRows.map(row=>cells(row).filter((_,index)=>!referenceColumns.has(index)).join(','));
  for(const [language,caption] of [['en','Name'],['zh','名称']]){
    const [header,...rows]=w.exportData('export?resource=customers&language='+language).content.trimStart().split('\r\n');
    assert.ok(header.includes('"'+caption+'"'));assert.doesNotMatch(header,/_|Record reference|记录编号/);
    assert.deepEqual(rows,expectedRows);
    assert.ok(rows.every(row=>!row.includes('DEMO-CUS-')));
  }
  const history=(await list(w,'system/backups')).data;assert.ok(history.length);
  for(const suffix of ['sql','json']){const artifact=w.exportData('system/backups/'+encodeURIComponent(history[0].filename)+'/'+suffix);assert.equal(typeof artifact.content,'string');assert.match(artifact.content,/demo|synthetic|test|fictional/i);}
  await assert.rejects(async()=>w.exportData('system/backups/PRODUCTION-UNKNOWN/json'));
  assert.deepEqual(attempts,[]);
});

await test('local human exports print CRM customer names in the corresponding position for all four related resources',async()=>{
  const w=fresh();
  const customers=new Map((await list(w,'customers?archived=all&limit=100')).data.map(row=>[row.public_id,row.name]));
  const cells=line=>line.match(/"(?:[^"]|"")*"/g)?.map(cell=>cell.slice(1,-1).replaceAll('""','"'))||[];
  for(const resource of ['opportunities','tasks','activities','quotes']){
    const path='export?resource='+resource,machine=w.exportData(path).content;
    const [rawHeader,...rawRows]=machine.trimStart().split('\r\n').map(cells);
    const reference=rawHeader.indexOf('customer_id');assert.ok(reference>=0,resource);
    const names=rawRows.map(row=>customers.get(row[reference])||'');assert.ok(names.some(Boolean),resource);
    for(const [language,caption] of [['en','Customer name'],['zh','客户名称']]){
      const [header,...rows]=w.exportData(path+'&language='+language).content.trimStart().split('\r\n').map(cells);
      const index=header.indexOf(caption);assert.ok(index>=0,resource);
      assert.equal(index,rawHeader.slice(0,reference).filter(key=>key!=='customer_name').length);
      assert.equal(header.filter(key=>key===caption).length,1);
      assert.deepEqual(rows.map(row=>row[index]),names);
      assert.ok(rows.every(row=>!row.some(value=>/^DEMO-CUS-\d+$/.test(value))));
      const empty=w.exportData(path+'&language='+language+'&q=no-f1-matching-record').content;
      assert.ok(cells(empty.split('\r\n')[0]).includes(caption));
    }
    assert.equal(w.exportData(path).content,machine);
  }
});

await test('reports, automation and rules have real detail histories and deterministic in-memory advancement',async()=>{
  const w=fresh(),rules=(await list(w,'operations/rules')).data;assert.equal(rules.length,13);
  const reports=(await list(w,'operations/reports')).data;const detail=await one(w,'operations/reports/'+id(reports[0]));assert.ok((detail.content_markdown||detail.content||'').length>100);
  const automation=(await list(w,'operations/automations')).data[0];const launch=(await send(w,'operations/automations/'+id(automation)+'/run','POST',{})).data;let run=launch.run||launch;
  for(let step=0;step<64&&!['completed','failed'].includes(run.status);step++){const result=await send(w,'operations/runs/'+id(run)+'/process','POST',{});run=result.data.run||result.data;}
  assert.equal(run.status,'completed');const persisted=await one(w,'operations/runs/'+id(run));assert.equal((persisted.run||persisted).status,'completed');
});

await test('knowledge CRUD and chat retrieve selected sources without an external provider',async()=>{
  const w=fresh();const memory=(await send(w,'intelligence/memory','POST',{title:'Independent sample lead time',content:'Synthetic samples take exactly seven working days.',category:'general',source_ref:'independent-demo-contract'})).data;
  const document=(await send(w,'intelligence/documents','POST',{title:'Independent sample acceptance',filename:'acceptance.md',media_type:'text/markdown',content:'# Acceptance\nTwo stages: factory review, then sample approval.',source_ref:'independent-demo-contract'})).data;
  const chat=(await send(w,'intelligence/chat','POST',{request_id:'independent-chat-1',message:'What is the sample lead time and acceptance process?',language:'en',use_model:false,context:{crm:true,memory:true,rules:true,document_ids:[id(document)]}})).data;
  assert.ok(chat.conversation_id);assert.ok(chat.answer?.length>30);assert.ok(chat.citations?.length);assert.ok(chat.citations.some(c=>c.id===id(document)||c.id===id(memory)),'Citations must include actual selected/stored knowledge.');
  const conversation=await one(w,'intelligence/conversations/'+chat.conversation_id);assert.ok(conversation.messages.length>=2);assert.ok(conversation.runs.length);
  const archived=(await send(w,'intelligence/memory/'+id(memory)+'/archive','POST',{version:memory.version})).data;assert.ok(archived.archived_at);
  assert.deepEqual(attempts,[]);
});

await test('chat context switches actually suppress CRM/rules and selected knowledge is present in the answer',async()=>{
  const w=fresh();const memory=(await send(w,'intelligence/memory','POST',{title:'Zircon pilot preparation policy',content:'Zircon specimens require precisely seven working days.',category:'general'})).data;
  const document=(await send(w,'intelligence/documents','POST',{title:'Zircon acceptance',filename:'zircon.md',content:'Zircon acceptance has two gates: photometric review then sample approval.',media_type:'text/markdown'})).data;
  const response=(await send(w,'intelligence/chat','POST',{request_id:'context-selected',message:'Explain Zircon pilot preparation policy and acceptance',language:'en',use_model:false,context:{crm:false,memory:true,rules:false,document_ids:[id(document)]}})).data;
  assert.match(response.answer,/seven working days/);assert.match(response.answer,/photometric review/);assert.ok(response.citations.some(c=>c.id===id(memory)));assert.ok(response.citations.some(c=>c.id===id(document)));assert.ok(!response.citations.some(c=>/crm|rules|operations_summary/i.test(c.id)));
  const none=(await send(w,'intelligence/chat','POST',{request_id:'context-none',message:'Explain Zircon',language:'en',use_model:false,context:{crm:false,memory:false,rules:false,document_ids:[]}})).data;
  assert.equal(none.citations.length,0);assert.doesNotMatch(none.answer,/seven working days|photometric review|48 customers/);
  const docs=(await list(w,'intelligence/documents?page_size=100')).data.slice(0,9).map(id);await rejects(w,'intelligence/chat','POST',{request_id:'too-many-documents',message:'Must not silently trim selected references',context:{crm:false,memory:false,rules:false,document_ids:docs}},422);
  const before=(await list(w,'intelligence/conversations?limit=100')).meta.total;
  await rejects(w,'intelligence/chat','POST',{request_id:'invalid-document',message:'Unknown document',context:{crm:false,memory:false,rules:false,document_ids:['DOES-NOT-EXIST']}},404);
  assert.equal((await list(w,'intelligence/conversations?limit=100')).meta.total,before,'Rejected context must not create an empty conversation.');
});

await test('demo download rejects absolute schemes and malformed paths instead of returning a success artifact',async()=>{
  const w=fresh();for(const path of ['https://example.test/export?resource=customers','data:text/plain,hello','javascript:alert(1)','customers/%2e%2e/export?resource=customers','export/%ZZ','export?resource=FUTURE'])await assert.rejects(async()=>w.exportData(path));
  for(const path of ['data:text/plain,hello','javascript:alert(1)','customers/%2e%2e/system/backup','customers/%ZZ'])await assert.rejects(()=>w.api(path));
  assert.deepEqual(attempts,[]);
});

await test('license and model projections never claim real activation or leak saved provider secrets',async()=>{
  const w=fresh(),license=await one(w,'intelligence/license');assert.equal(license.signature_verified,false);assert.ok(license.demo||license.simulated||/demo|test|unconfigured|unlicensed/i.test(license.status));
  const models=await one(w,'intelligence/models');for(const key of ['api_key','api_key_ciphertext','key_ciphertext','secret'])assert.ok(!models[key],'Do not return provider secrets: '+key);
  await send(w,'intelligence/models/test','POST',{summary_send_ack:true}).catch(error=>{assert.ok(error.code);});assert.deepEqual(attempts,[]);
});

await test('English and Chinese generated replies and reports follow the selected language',async()=>{
  const answers=[];for(const lang of ['en','zh']){language=lang;const w=fresh();const chat=(await send(w,'intelligence/chat','POST',{request_id:'language-'+lang,message:lang==='zh'?'请汇总当前业务情况':'Summarize current business',language:lang,use_model:false,context:{crm:true,memory:true,rules:true,document_ids:[]}})).data;answers.push(chat.answer);const report=(await send(w,'operations/reports','POST',{type:'daily',language:lang})).data;const full=await one(w,'operations/reports/'+id(report));assert.ok((full.content_markdown||full.content||'').length>50);if(lang==='zh')assert.match(chat.answer,/[\u4e00-\u9fff]/);}
  assert.notEqual(answers[0],answers[1]);language='en';
});

await test('actual lazy controllers render demo data and replace live print/download URLs in both languages',async()=>{
  const [{WORKBENCH_CLIENT},{OPERATIONS_CLIENT},{INTELLIGENCE_CLIENT},{QUOTES_CLIENT}]=await Promise.all([
    import('../src/admin/workbench-ui.mjs'),import('../src/admin/operations-client.mjs'),import('../src/admin/intelligence-client.mjs'),import('../src/admin/quotes-client.mjs'),
  ]);
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  class Element {
    constructor(){this.innerHTML='';this.textContent='';this.value='';this.dataset={};this.open=false;this.isConnected=true;this.classList={add(){},remove(){},toggle(){},contains(){return false;}};}
    addEventListener(){} removeEventListener(){} setAttribute(){} getAttribute(){return null;} querySelector(){return null;} querySelectorAll(){return [];} contains(){return false;} append(){} appendChild(){} remove(){} close(){this.open=false;} showModal(){this.open=true;} insertAdjacentHTML(_,html){this.innerHTML+=html;}
  }
  for(const lang of ['en','zh']){
    language=lang;const w=fresh(),listeners=[],pending=[],calls=[],toasts=[];
    const document={addEventListener:(type,handler)=>listeners.push({type,handler}),removeEventListener(){},querySelector(){return null;},querySelectorAll(){return[];},getElementById(){return null;},createElement:()=>new Element()};
    const context=vm.createContext({URL,URLSearchParams,TextEncoder,TextDecoder,Intl,AbortController,AbortSignal,DOMException,Blob,FormData,setTimeout,clearTimeout,crypto:{randomUUID},document,location:{hash:'#overview',href:'https://demo.example.test/admin?test=1#overview',origin:'https://demo.example.test'},history:{replaceState(){}},window:{addEventListener(){},print(){},open:deny('window.open')},navigator:{clipboard:{writeText:async()=>{}}},fetch:deny('controller fetch')});
    const workbench=new vm.SourceTextModule(WORKBENCH_CLIENT,{context,identifier:'shipped-workbench.mjs'});await workbench.link(deny('unexpected workbench import'));await workbench.evaluate();
    const modules={};for(const [kind,code]of Object.entries({operations:OPERATIONS_CLIENT,intelligence:INTELLIGENCE_CLIENT,quotes:QUOTES_CLIENT})){
      const module=new vm.SourceTextModule(code,{context,identifier:'shipped-'+kind+'.mjs'});await module.link(specifier=>{assert.equal(specifier,'/admin/assets/workbench.js');return workbench;});await module.evaluate();modules[kind]=module.namespace;
    }
    const boot=await one(w,'bootstrap'),state={lang,testMode:true,tab:'overview',params:new URLSearchParams(),principal:boot.principal,permissions:boot.permissions,timezone:'Asia/Singapore',members:[]};
    const page=new Element(),dialog=new Element();const deps={state,page,dialog,api:(path,options)=>{calls.push({path,options});const promise=w.api(path,options);pending.push(promise);return promise;},esc,t:key=>key,toast:message=>toasts.push(message),navigate(){},can:()=>true,confirmAction:async()=>true,money:(amount,currency)=>String(amount??0)+' '+currency,date:value=>String(value??''),heading:(title,description,actions)=>'<h1>'+esc(title)+'</h1><p>'+esc(description)+'</p>'+(actions||''),pagination:meta=>'<p data-total="'+esc(meta?.total||0)+'"></p>',showDialog:html=>{dialog.innerHTML=html;dialog.open=true;},dialogHeader:title=>'<h2>'+esc(title)+'</h2>',setFormBusy(){},showFormError(){},openRecord(){},reload(){},openMemberForm(){},openPasswordForm(){},openBackupForm(){},loadPage(){}};
    assert.equal(typeof modules.operations.createOperationsController,'function');assert.equal(typeof modules.intelligence.createIntelligenceController,'function');assert.equal(typeof modules.quotes.createQuotesController,'function');
    const controllers={operations:modules.operations.createOperationsController(deps),intelligence:modules.intelligence.createIntelligenceController(deps),quotes:modules.quotes.createQuotesController(deps)};
    const routes={operations:['analytics','sources','reports','automations','rules'],intelligence:['agent','memory','models','users','security','backup','license','health'],quotes:['quotes']};
    for(const [kind,tabs]of Object.entries(routes))for(const tab of tabs){state.tab=tab;state.params=new URLSearchParams();page.innerHTML='';await controllers[kind].loadPage(state.params);assert.ok(page.innerHTML.length>100,lang+' '+tab+' did not render');assert.ok(!page.innerHTML.includes('[object Object]'),lang+' '+tab+' leaked an invalid value');assert.doesNotMatch(page.innerHTML,/href=["']\/admin\/(?:api\/|quotes\/|order-intents)/,lang+' '+tab+' contains a real business URL');assert.doesNotMatch(page.innerHTML,/href=["']\/admin\/assets\/local-source-sync\.mjs/,lang+' '+tab+' offers a real collector');}
    const issued=(await list(w,'quotes?limit=100')).data.find(row=>row.status!=='draft'&&!row.archived_at);assert.ok(issued);
    state.tab='quotes';state.params=new URLSearchParams({id:id(issued)});await controllers.quotes.loadPage(state.params);assert.match(page.innerHTML,/data-demo-action="print/);assert.doesNotMatch(page.innerHTML,/href=["']\/admin\/quotes\//);
    const imports=(await list(w,'operations/imports')).data;assert.ok(imports.length);state.tab='sources';state.params=new URLSearchParams({id:id(imports[0])});await controllers.operations.loadPage(state.params);assert.match(page.innerHTML,/data-demo-action="export/);assert.doesNotMatch(page.innerHTML,/href=["']\/admin\/api\//);
    state.tab='memory';state.params=new URLSearchParams({kind:'documents'});await controllers.intelligence.loadPage(state.params);assert.doesNotMatch(page.innerHTML,/href=["']\/admin\/assets\/local-source-sync/);
    async function intelligenceAction(name,recordId=''){
      const start=pending.length,control={dataset:{ai:name,id:recordId},disabled:false,isConnected:true};const event={target:{closest:selector=>selector==='[data-ai]'?control:null},preventDefault(){}};
      for(const listener of listeners.filter(item=>item.type==='click'))listener.handler(event);
      // The shipped delegated listener intentionally does not return its async action.
      // Drain its deterministic confirm -> API -> render microtasks, without timers/network.
      for(let turn=0;turn<8;turn++){await Promise.resolve();await Promise.all(pending.slice(start));}
    }
    state.tab='models';state.params=new URLSearchParams();await controllers.intelligence.loadPage(state.params);await intelligenceAction('test-model');
    assert.match(toasts.at(-1),lang==='zh'?/本地模拟|未联系/:/local demo|no provider/i);assert.doesNotMatch(toasts.at(-1),/Model endpoint responded|模型服务已响应/);
    state.tab='backup';await controllers.intelligence.loadPage(state.params);const backup=(await list(w,'system/backups')).data[0];await intelligenceAction('verify-backup',backup.filename);
    assert.match(dialog.innerHTML,lang==='zh'?/演示校验完成|本地模拟/:/Demo verification|Local simulation/);assert.doesNotMatch(dialog.innerHTML,/name=["']password/);
    const verifyCall=calls.findLast(call=>/system\/backups\/.+\/verify$/.test(call.path));assert.ok(verifyCall);assert.ok(!Object.hasOwn(verifyCall.options.body,'password'));
  }
  language='en';assert.deepEqual(attempts,[]);
});

await test('actual CRM column helpers neither read nor overwrite live column preferences in demo mode',async()=>{
  const {CRM_EXPERIENCE_CLIENT}=await import('../src/admin/crm-experience-client.mjs');
  const stored=new Map([['gyutron.crm.columns.owner.customers','["country"]']]),access=[];
  const state={testMode:true,principal:{id:'owner'}},context=vm.createContext({state,specs:{customers:{fields:['name','country','status']}},demoColumns:new Map(),localStorage:{getItem:key=>{access.push(['read',key]);return stored.get(key)||null;},setItem:(key,value)=>{access.push(['write',key]);stored.set(key,value);}}});
  for(const name of ['columnKey','normalizeColumns','storeColumns','readColumns']){const line=CRM_EXPERIENCE_CLIENT.split('\n').find(row=>row.includes('function '+name+'('));assert.ok(line,'Retain a reviewable column storage contract.');vm.runInContext(line,context);}
  assert.deepEqual(Array.from(context.readColumns('customers')),['name','country','status']);context.storeColumns('customers',['name','status']);assert.deepEqual(Array.from(context.readColumns('customers')),['name','status']);assert.deepEqual(access,[]);assert.equal(stored.get('gyutron.crm.columns.owner.customers'),'["country"]');
  state.testMode=false;assert.deepEqual(Array.from(context.readColumns('customers')),['name','country']);state.testMode=true;assert.deepEqual(Array.from(context.readColumns('customers')),['name','status']);assert.equal(access.length,1);
});

await test('actual emitted main client selects demo before business requests and capture guards block live bypasses',async()=>{
  const {ADMIN_CLIENT}=await import('../src/admin/client.mjs');
  const marker='  initializeWorkspace();\n})();';assert.equal(ADMIN_CLIENT.split(marker).length,2,'Update the independent core harness when initialization changes.');
  for(const brokenAsset of [false,true]){
    const listeners=[],nodes=new Map();
    class Node {
      constructor(){this.dataset={};this.textContent='';this.innerHTML='';this.value='';this.open=false;this.hidden=false;this.disabled=false;this.isConnected=true;this.attributes={};this.options=[{value:'en',remove(){}},{value:'zh',remove(){}}];this.classList={add(){},remove(){},toggle(){},contains(){return false;}};}
      addEventListener(){} removeEventListener(){} setAttribute(k,v){this.attributes[k]=v;} getAttribute(k){return this.attributes[k]??null;} querySelector(){return new Node();} querySelectorAll(){return[];} contains(){return false;} append(){} appendChild(){} focus(){} remove(){} close(){this.open=false;} showModal(){this.open=true;} show(){this.open=true;}
    }
    const getNode=key=>{if(!nodes.has(key))nodes.set(key,new Node());return nodes.get(key);};
    getNode('workspace-bootstrap').textContent=JSON.stringify({lang:'en',csrfToken:'DO-NOT-SEND-LIVE-CSRF',principal:{id:'REAL-IDENTITY-MUST-NOT-QUERY',name:'Real identity fixture',role:'owner'}});
    const document={body:new Node(),head:new Node(),documentElement:new Node(),getElementById:getNode,querySelector:getNode,querySelectorAll:()=>[],createElement:()=>new Node(),addEventListener:(type,handler,capture)=>listeners.push({type,handler,capture}),removeEventListener(){}};
    const context=vm.createContext({URL,URLSearchParams,TextEncoder,TextDecoder,Intl,AbortController,AbortSignal,DOMException,Blob,FormData,crypto:{randomUUID},document,location:{href:'https://demo.example.test/admin?test=1#overview',origin:'https://demo.example.test',pathname:'/admin',search:'?test=1',hash:'#overview',assign:deny('unexpected reload')},history:{replaceState(){}},localStorage:{getItem:()=>null,setItem(){}},sessionStorage:{getItem:()=>null,setItem(){}},navigator:{language:'en'},window:{addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}})},fetch:deny('core live fetch'),setTimeout:()=>0,clearTimeout(){},console:{log(){},warn(){},error(){}}});
    const demo=new vm.SourceTextModule(DEMO_CLIENT,{context,identifier:'core-real-demo.mjs'});await demo.link(deny('unexpected core demo import'));await demo.evaluate();
    const source=ADMIN_CLIENT.replace(marker,'  globalThis.__coreQa={state,api,exportButton,loadSettings};\n})();');
    const script=new vm.Script(source,{filename:'actual-emitted-workspace.js',importModuleDynamically:async specifier=>{assert.equal(specifier,'/admin/assets/demo.js');if(brokenAsset)throw Error('Synthetic demo asset failed');return demo;}});
    script.runInContext(context,{timeout:5000});const core=context.__coreQa;assert.equal(core.state.testMode,true);
    if(brokenAsset){await assert.rejects(()=>core.api('bootstrap'));assert.deepEqual(attempts,[]);continue;}
    const bootstrap=(await core.api('bootstrap')).data;assert.ok(bootstrap.principal.id!=='REAL-IDENTITY-MUST-NOT-QUERY');core.state.principal=bootstrap.principal;core.state.permissions=bootstrap.permissions;
    assert.ok((await core.api('customers?limit=25')).data.length);await assert.rejects(()=>core.api('UNIMPLEMENTED-FUTURE-MODULE'));
    const exportHtml=core.exportButton('customers');assert.match(exportHtml,/data-demo-action="export/);assert.doesNotMatch(exportHtml,/href=/);
    core.state.tab='settings';await core.loadSettings(core.state.loadId);assert.match(getNode('workspace-page').innerHTML,/data-demo-action="orders/);assert.doesNotMatch(getNode('workspace-page').innerHTML,/href=["']\/admin\/order-intents/);
    for(const type of ['click','auxclick']){
      const handler=listeners.findLast(item=>item.type===type&&item.capture===true)?.handler;assert.equal(typeof handler,'function');let prevented=0,stopped=0;
      const link={href:'https://demo.example.test/admin/api/export?resource=customers',getAttribute:()=>'/admin/api/export?resource=customers'};
      handler({target:{closest:selector=>selector==='a[href]'?link:null},preventDefault(){prevented++;},stopImmediatePropagation(){stopped++;}});assert.equal(prevented,1);assert.equal(stopped,1);
    }
    const submit=listeners.findLast(item=>item.type==='submit'&&item.capture===true)?.handler;let prevented=0,stopped=0;submit({target:{action:'https://demo.example.test/admin/logout'},preventDefault(){prevented++;},stopImmediatePropagation(){stopped++;}});await Promise.resolve();await Promise.resolve();assert.equal(prevented,1);assert.equal(stopped,1);
    assert.deepEqual(attempts,[]);
  }
});

await test('single-rule automations and policy rules retain the same frozen rule scope as the live SQLite scheduler',async()=>{
  const h=liveDemoParityFixture(),w=fresh();
  try{
    await ensureRules(h.db);
    const input={name:'Single-rule scope fixture',kind:'rules',rule_id:'data_hygiene',enabled:false,interval_minutes:60,config:{}},live=await saveAutomation(h.db,input,h.owner),demo=await oneResult(send(w,'operations/automations','POST',input)),liveRun=await enqueueRun(h.db,{automation:live},h.owner),demoPacket=await oneResult(send(w,'operations/automations/'+id(demo)+'/run','POST',{request_id:'rule-scope-fixture'})),demoRun=demoPacket.run||demoPacket;
    assert.deepEqual(liveRun.snapshot.rules.map(rule=>rule.id),['data_hygiene']);assert.deepEqual(plain(demoRun.snapshot.rules.map(rule=>rule.id)),['data_hygiene']);assert.equal(demoRun.snapshot.requested_rule_id,'data_hygiene');assert.ok((demoPacket.findings||[]).every(finding=>finding.rule_id==='data_hygiene'));
    const replay=await oneResult(send(w,'operations/automations/'+id(demo)+'/run','POST',{request_id:'rule-scope-fixture'}));assert.equal(id(replay.run||replay),id(demoRun));
    const policyInput={...input,name:'Priority policy fixture',rule_id:'priority_countries'},livePolicy=await saveAutomation(h.db,policyInput,h.owner),demoPolicy=await oneResult(send(w,'operations/automations','POST',policyInput)),livePolicyRun=await enqueueRun(h.db,{automation:livePolicy},h.owner),demoPolicyPacket=await oneResult(send(w,'operations/automations/'+id(demoPolicy)+'/run','POST',{})),demoPolicyRun=demoPolicyPacket.run||demoPolicyPacket;
    assert.ok(livePolicyRun.snapshot.rules.length>1);assert.deepEqual(plain(demoPolicyRun.snapshot.rules.map(rule=>rule.id).sort()),livePolicyRun.snapshot.rules.map(rule=>rule.id).sort());assert.equal(demoPolicyRun.snapshot.requested_rule_id,'priority_countries');
    await updateRule(h.db,'data_hygiene',{version:1,enabled:false},h.owner);const demoRule=await one(w,'operations/rules/data_hygiene');await send(w,'operations/rules/data_hygiene','PATCH',{version:demoRule.version,enabled:false});
    await assert.rejects(()=>enqueueRun(h.db,{automation:live},h.owner),error=>error.status===409&&error.code==='RULE_PAUSED');await assert.rejects(()=>send(w,'operations/automations/'+id(demo)+'/run','POST',{}),error=>error.status===409&&error.code==='RULE_PAUSED');
    assert.deepEqual(plain(demoRun.snapshot.rules.map(rule=>rule.id)),['data_hygiene'],'Later rule edits cannot change an existing run snapshot.');
  }finally{h.close();}
});

await test('health derives next-run time from enabled schedules and becomes empty when all automations are paused',async()=>{
  const h=liveDemoParityFixture(),w=fresh();
  try{
    const input={name:'Health cadence fixture',kind:'native_sync',enabled:true,interval_minutes:120,config:{source_id:'native-website'}},live=await saveAutomation(h.db,input,h.owner),demo=await oneResult(send(w,'operations/automations','POST',input));
    const enabled=(await list(w,'operations/automations?limit=100')).data.filter(row=>row.enabled&&row.next_run_at),expected=enabled.map(row=>row.next_run_at).sort()[0];assert.equal((await one(w,'system')).operations.next_scheduled_at,expected);assert.equal(h.sqlite.prepare('SELECT MIN(next_run_at) at FROM ops_automations WHERE enabled=1').get().at,live.next_run_at);
    await saveAutomation(h.db,{version:live.version,enabled:false},h.owner,live.id);for(const row of (await list(w,'operations/automations?limit=100')).data)if(row.enabled)await send(w,'operations/automations/'+id(row),'PATCH',{version:row.version,enabled:false});
    assert.equal((await list(w,'operations/automations?limit=100')).data.filter(row=>row.enabled).length,0);assert.equal(h.sqlite.prepare('SELECT MIN(next_run_at) at FROM ops_automations WHERE enabled=1').get().at,null);assert.equal((await one(w,'system')).operations.next_scheduled_at,null);
    const paused=await one(w,'operations/automations/'+id(demo)),resumed=await oneResult(send(w,'operations/automations/'+id(demo),'PATCH',{version:paused.version,enabled:true}));assert.equal((await one(w,'system')).operations.next_scheduled_at,resumed.next_run_at);
  }finally{h.close();}
});

await test('an archived draft rejects issue without changing amounts or version, then issues normally after restore like live SQLite',async()=>{
  const h=liveDemoParityFixture(),w=fresh();
  try{
    const at=new Date(now()).toISOString();h.sqlite.prepare('INSERT INTO crm_customers(public_id,name,owner_id,created_at,updated_at) VALUES(?,?,?,?,?)').run('CUS-ARCHIVED-QUOTE','Synthetic recipient','owner',at,at);
    const input=quoteInput({public_id:'CUS-ARCHIVED-QUOTE',name:'Synthetic recipient'}),live=await createQuote(h.db,{},input,h.owner),liveArchived=await archiveQuote(h.db,live.public_id,{version:live.version},h.owner),customer=await oneResult(send(w,'customers','POST',{name:'Synthetic recipient'})),demo=await oneResult(send(w,'quotes','POST',{...input,customer_id:id(customer)})),demoArchived=await oneResult(send(w,'quotes/'+id(demo),'DELETE',{version:demo.version}));
    const auditBefore=h.sqlite.prepare('SELECT COUNT(*) n FROM crm_audit').get().n;await assert.rejects(()=>issueQuote(h.db,liveArchived.public_id,{version:liveArchived.version},h.owner),error=>error.status===409&&error.code==='ARCHIVED_RECORD');await assert.rejects(()=>send(w,'quotes/'+id(demo)+'/issue','POST',{version:demoArchived.version}),error=>error.status===409&&error.code==='ARCHIVED_RECORD');
    const unchanged=await one(w,'quotes/'+id(demo));assert.equal(unchanged.status,'draft');assert.equal(unchanged.version,demoArchived.version);assert.equal(unchanged.total_minor,liveArchived.total_minor);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM crm_audit').get().n,auditBefore);
    const liveRestored=await archiveQuote(h.db,liveArchived.public_id,{version:liveArchived.version},h.owner,{restore:true}),liveIssued=(await issueQuote(h.db,liveRestored.public_id,{version:liveRestored.version},h.owner)).data,demoRestored=await oneResult(send(w,'quotes/'+id(demo)+'/restore','POST',{version:unchanged.version})),demoIssued=await oneResult(send(w,'quotes/'+id(demo)+'/issue','POST',{version:demoRestored.version}));
    assert.equal(liveIssued.status,'issued');assert.equal(demoIssued.status,'issued');assert.equal(demoIssued.archived_at,null);assert.equal(demoIssued.total_minor,liveIssued.total_minor);assert.equal(demoIssued.snapshot.total_minor,liveIssued.total_minor);
  }finally{h.close();}
});

async function oneResult(promise){return(await promise).data;}

async function liveContact(h,path,method='GET',body){
  const url=new URL('https://synthetic.example/admin/api/workspace/contacts'+path),response=await handleWorkspaceExperience(new Request(url,{method,headers:{origin:url.origin,'content-type':'application/json'},...(body?{body:JSON.stringify(body)}:{})}),{DB:h.db},h.owner,url),packet=await response.json();assert.ok(response.ok,JSON.stringify(packet));return packet.data;
}

await test('new quotations use the active primary contact without mixing in legacy email or phone, and preserve explicit recipient fields',async()=>{
  const h=liveDemoParityFixture(),w=fresh();
  try{
    const at=new Date(now()).toISOString(),legacy={name:'Contact default fixture',contact_name:'Former Buyer',email:'former@synthetic.example',phone:'former-phone'};
    h.sqlite.prepare('INSERT INTO crm_customers(public_id,name,contact_name,email,phone,owner_id,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?)').run('CUS-CONTACT-DEFAULT',legacy.name,legacy.contact_name,legacy.email,legacy.phone,'owner',at,at);
    const customer=await oneResult(send(w,'customers','POST',legacy));
    for(const target of ['live','demo']){
      const customer_id=target==='live'?'CUS-CONTACT-DEFAULT':id(customer),contact={customer_id,name:'Former Buyer',email:legacy.email,phone:legacy.phone,is_primary:true};
      const former=target==='live'?await liveContact(h,'','POST',contact):await oneResult(send(w,'workspace/contacts','POST',contact));
      const current={customer_id,name:'Current Purchasing Lead',email:'',phone:'',is_primary:true};
      if(target==='live'){await liveContact(h,'','POST',current);const latest=await liveContact(h,'/'+id(former));await liveContact(h,'/'+id(former),'DELETE',{version:latest.version});}
      else{await send(w,'workspace/contacts','POST',current);const latest=await one(w,'workspace/contacts/'+id(former));await send(w,'workspace/contacts/'+id(former),'DELETE',{version:latest.version});}
    }
    const input=quoteInput({public_id:'CUS-CONTACT-DEFAULT',name:legacy.name}),live=await createQuote(h.db,{},input,h.owner),demo=await oneResult(send(w,'quotes','POST',{...input,customer_id:id(customer)}));
    for(const row of [live,demo]){assert.equal(row.recipient_name,'Current Purchasing Lead');assert.equal(row.recipient_email,'');assert.equal(row.recipient_phone,'');assert.equal(row.recipient_company,legacy.name);}
    const selectedLive=(await liveContact(h,'?customer_id=CUS-CONTACT-DEFAULT&limit=1'))[0],selectedDemo=(await list(w,'workspace/contacts?customer_id='+id(customer)+'&limit=1')).data[0];assert.equal(selectedLive.name,'Current Purchasing Lead');assert.equal(selectedDemo.name,selectedLive.name);
    const explicit={...input,recipient_name:'Explicit Recipient',recipient_email:'explicit@synthetic.example',recipient_phone:'',recipient_company:'Explicit Company'},explicitLive=await createQuote(h.db,{},explicit,h.owner),explicitDemo=await oneResult(send(w,'quotes','POST',{...explicit,customer_id:id(customer)}));
    for(const row of [explicitLive,explicitDemo])for(const key of ['recipient_company','recipient_name','recipient_email','recipient_phone'])assert.equal(row[key],explicit[key]);
    const renamed={version:selectedLive.version,name:'Later CRM Contact',email:'later@synthetic.example',phone:'later-phone'};await liveContact(h,'/'+id(selectedLive),'PATCH',renamed);await send(w,'workspace/contacts/'+id(selectedDemo),'PATCH',{...renamed,version:selectedDemo.version});
    const updatedLive=await updateQuote(h.db,live.public_id,{version:live.version,title:'Edited existing draft'},h.owner),updatedDemo=await oneResult(send(w,'quotes/'+id(demo),'PATCH',{version:demo.version,title:'Edited existing draft'}));
    for(const row of [updatedLive,updatedDemo]){assert.equal(row.recipient_name,'Current Purchasing Lead');assert.equal(row.recipient_email,'');assert.equal(row.recipient_phone,'');}
    const issuedLive=(await issueQuote(h.db,live.public_id,{version:updatedLive.version},h.owner)).data,issuedDemo=await oneResult(send(w,'quotes/'+id(demo)+'/issue','POST',{version:updatedDemo.version}));
    assert.equal((await quoteSnapshot(h.db,issuedLive.public_id,h.owner)).document.recipient_name,'Current Purchasing Lead');assert.equal(issuedDemo.snapshot.recipient_name,'Current Purchasing Lead');assert.equal((await getQuote(h.db,issuedLive.public_id,h.owner)).recipient_email,'');
  }finally{h.close();}
});

await test('contact ordering matches live and legacy defaults are used only after every active contact is archived',async()=>{
  const h=liveDemoParityFixture(),w=fresh();
  try{
    const at=new Date(now()).toISOString(),legacy={name:'Fallback fixture',contact_name:'Legacy Buyer',email:'legacy@synthetic.example',phone:'legacy-phone'};h.sqlite.prepare('INSERT INTO crm_customers(public_id,name,contact_name,email,phone,owner_id,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?)').run('CUS-CONTACT-FALLBACK',legacy.name,legacy.contact_name,legacy.email,legacy.phone,'owner',at,at);const customer=await oneResult(send(w,'customers','POST',legacy));
    for(const name of ['Zulu Active','Alpha Active']){await liveContact(h,'','POST',{customer_id:'CUS-CONTACT-FALLBACK',name,email:'',phone:'',is_primary:false});await send(w,'workspace/contacts','POST',{customer_id:id(customer),name,email:'',phone:'',is_primary:false});}
    const input=quoteInput({public_id:'CUS-CONTACT-FALLBACK',name:legacy.name}),live=await createQuote(h.db,{},input,h.owner),demo=await oneResult(send(w,'quotes','POST',{...input,customer_id:id(customer)}));assert.equal(live.recipient_name,'Alpha Active');assert.equal(demo.recipient_name,live.recipient_name);
    for(const row of await liveContact(h,'?customer_id=CUS-CONTACT-FALLBACK'))await liveContact(h,'/'+id(row),'DELETE',{version:row.version});for(const row of (await list(w,'workspace/contacts?customer_id='+id(customer))).data)await send(w,'workspace/contacts/'+id(row),'DELETE',{version:row.version});
    const fallbackLive=await createQuote(h.db,{},input,h.owner),fallbackDemo=await oneResult(send(w,'quotes','POST',{...input,customer_id:id(customer)}));for(const row of [fallbackLive,fallbackDemo]){assert.equal(row.recipient_name,legacy.contact_name);assert.equal(row.recipient_email,legacy.email);assert.equal(row.recipient_phone,legacy.phone);}
    const before=h.sqlite.prepare('SELECT COUNT(*) n FROM ops_quotes').get().n,failedDb={...h.db,prepare(sql){if(sql.includes('FROM crm_contacts'))throw Error('Synthetic contact lookup unavailable');return h.db.prepare(sql);}};await assert.rejects(()=>createQuote(failedDb,{},input,h.owner),/Synthetic contact lookup unavailable/);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_quotes').get().n,before,'A failed lookup cannot save legacy recipient details.');
  }finally{h.close();}
});

await test('CSV customer dates and customer/order emails validate and normalize like live SQLite before import',async()=>{
  const h=liveDemoParityFixture(),w=fresh();
  try{
    const at=new Date(now()).toISOString(),source='SRC-NORMALIZE-PARITY';h.sqlite.prepare("INSERT INTO ops_data_sources(id,name,kind,created_at,updated_at) VALUES(?,?,'csv_generic',?,?)").run(source,'Normalization fixture',at,at);const demoSource=await oneResult(send(w,'operations/sources','POST',{name:'Normalization fixture',kind:'csv_generic'}));
    async function previews(entity,csv){const input={source_id:source,entity,format:'generic',csv};return[await previewImport(h.db,input,h.owner),await oneResult(send(w,'operations/imports/preview','POST',{...input,source_id:id(demoSource)}))];}
    const invalid='customer_id,name,email,source_created_at\nBAD-DATE,First,first@synthetic.example,not-a-date\nBAD-EMAIL,Second,invalid-email,2026-11-04';
    for(const packet of await previews('customers',invalid)){assert.equal(packet.batch.valid_rows,0);assert.equal(packet.batch.invalid_rows,2);assert.match(packet.errors[0].message,/date|timezone/i);assert.match(packet.errors[1].message,/email/i);}
    assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_commerce_customers WHERE source_id=?').get(source).n,0);assert.equal((await list(w,'operations/records?entity=customers&source_id='+id(demoSource))).meta.total,0);
    for(const packet of await previews('customers','customer_id,email,source_created_at\nTOO-LONG,'+'a'.repeat(185)+'@synthetic.example,2026-11-04\nINVALID-DAY,day@synthetic.example,2026-02-30')){assert.equal(packet.batch.valid_rows,0);assert.equal(packet.batch.invalid_rows,2);}
    const corrected='customer_id,name,email,source_created_at\nBAD-DATE,First, FIRST@SYNTHETIC.EXAMPLE ,2026-11-04 08:30:00 +0800\nBAD-EMAIL,Second, SECOND@SYNTHETIC.EXAMPLE ,2026-11-04';
    const [live,demo]=await previews('customers',corrected);for(const packet of [live,demo]){assert.equal(packet.batch.valid_rows,2);assert.equal(packet.batch.invalid_rows,0);assert.equal(packet.sample[0].email,'first@synthetic.example');assert.equal(packet.sample[0].source_created_at,'2026-11-04T00:30:00.000Z');assert.equal(packet.sample[1].source_created_at,'2026-11-04T00:00:00.000Z');}
    const imported=await commitImport(h.db,live.batch.id,{version:live.batch.version},h.owner),demoImported=await oneResult(send(w,'operations/imports/'+id(demo.batch)+'/commit','POST',{version:demo.batch.version}));assert.equal(imported.imported_rows,2);assert.equal(demoImported.imported_rows,2);const liveCustomer=h.sqlite.prepare('SELECT email,source_created_at FROM ops_commerce_customers WHERE source_id=? AND external_id=?').get(source,'BAD-DATE'),demoCustomer=(await list(w,'operations/records?entity=customers&source_id='+id(demoSource))).data.find(row=>row.external_id==='BAD-DATE');assert.equal(demoCustomer.email,liveCustomer.email);assert.equal(demoCustomer.source_created_at,liveCustomer.source_created_at);
    const orders='external_id,currency,total,source_created_at,email\nINVALID-ORDER,USD,1,2026-11-04,invalid-email\nVALID-ORDER,USD,1,2026-11-04, BUYER@SYNTHETIC.EXAMPLE ';
    for(const packet of await previews('orders',orders)){assert.equal(packet.batch.valid_rows,1);assert.equal(packet.batch.invalid_rows,1);assert.equal(packet.sample[1].customer_email,'buyer@synthetic.example');}
    for(const [entity,csv] of [['order_items','external_id,order_external_id,quantity,currency,unit_price,source_created_at\nITEM,ORDER,1,USD,1,not-a-date'],['payments','external_id,order_external_id,currency,amount,source_created_at\nPAYMENT,ORDER,USD,1,not-a-date']])for(const packet of await previews(entity,csv)){assert.equal(packet.batch.valid_rows,0);assert.equal(packet.batch.invalid_rows,1);}
  }finally{h.close();}
});

await test('catalogue illustrations and concrete synthetic scenarios keep the original 36 identities and read-only scope',async()=>{
  const w=fresh(),packet=await w.api('catalog?limit=100&locale=zh'),rows=packet.data;
  assert.equal(rows.length,36);assert.equal(packet.meta.total,36);assert.equal(packet.meta.source,'demo_catalogue');assert.equal(packet.meta.content_locale,'en');assert.equal(packet.meta.ui_locale,'zh');assert.equal(packet.meta.image_mode,'local');
  const categories=['vision','identification','measurement'],expected=categories.flatMap(category=>Array.from({length:12},(_,i)=>'demo-'+category.slice(0,3)+'-'+(100+i)));
  assert.deepEqual(plain(rows.map(row=>row.id)).sort(),expected.sort());assert.equal(new Set(rows.map(row=>row.image)).size,9);
  for(const row of rows){assert.ok(CATALOG_DEMO_IMAGE_PATHS.includes(row.image));assert.equal(row.status,null);assert.ok(row.short_description.startsWith('Illustrative '));assert.match(row.short_description,/Demonstration station [1-4]\./);assert.ok(row.specs['Demo workflow']);assert.match(row.specs['Demo signal'],/Synthetic|Simulated/);assert.equal(row.specs.Reference,row.model);assert.equal((await w.api('catalog/'+row.id)).data.image,row.image);}
  assert.equal(new Set(rows.map(row=>row.specs['Demo workflow'])).size,9);assert.equal(packet.capabilities.write,false);assert.equal(packet.capabilities.publish,false);assert.equal(packet.capabilities.inventory,false);
});

await test('all completed test operations still caused no network or storage access',()=>assert.deepEqual(attempts,[]));

console.log(JSON.stringify({suite:'admin-demo-contract-isolation',passed,failed:failures.length,emitted_esm_vm:true,network_attempts:attempts,production_accessed:false,browser_used:false,failures},null,2));
if(failures.length)process.exitCode=1;
