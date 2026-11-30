import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { handleWorkspaceExperience } from '../src/api/workspace-experience.mjs';
import { createWorkspaceRecord, exportWorkspaceRecords, listWorkspaceRecords } from '../src/platform/crm/repository.mjs';
const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON');
for(const name of ['0001_init.sql','0002_order_intents.sql','0003_admin_workspace.sql','0004_admin_identity.sql','0005_crm_relation_guards.sql','0006_operations_quotes.sql','0007_operations.sql','0008_intelligence.sql','0009_workspace_experience.sql','0015_customer_pins.sql','0016_customer_management.sql','0017_customer_pool_claimed_at.sql'])sqlite.exec(readFileSync(new URL('../migrations/'+name,import.meta.url),'utf8'));
const db={prepare(sql){return{sql,values:[],bind(...v){this.values=v;return this;},async first(){return sqlite.prepare(sql).get(...this.values)||null;},async all(){return{success:true,results:sqlite.prepare(sql).all(...this.values),meta:{changes:0}};},async run(){return{success:true,meta:{changes:Number(sqlite.prepare(sql).run(...this.values).changes)}};}};},async batch(queries){sqlite.exec('BEGIN IMMEDIATE');try{const out=[];for(const q of queries)out.push(/^\s*(SELECT|PRAGMA)\b/i.test(q.sql)?await q.all():await q.run());sqlite.exec('COMMIT');return out;}catch(e){sqlite.exec('ROLLBACK');throw e;}}};
const owner={id:'owner',name:'Shared owner',role:'owner'},viewer={id:'viewer',name:'Viewer',role:'viewer'},other={id:'other',name:'Other',role:'sales'};
let passed=0;async function test(name,fn){await fn();passed++;process.stdout.write('PASS '+name+'\n');}
async function api(path,{method='GET',body,actor=owner,origin='https://test.example'}={}){const request=new Request('https://test.example/admin/api/workspace/'+path,{method,headers:{origin,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});const response=await handleWorkspaceExperience(request,{DB:db},actor);return{status:response.status,...await response.json()};}
const customer=await createWorkspaceRecord(db,'customers',{name:'Industrial Factory',email:'info@example.test'},owner),second=await createWorkspaceRecord(db,'customers',{name:'Second Factory'},owner);
let contact,another,privateView;
await test('contacts persist and customer details include real contacts',async()=>{const r=await api('contacts',{method:'POST',body:{customer_id:customer.public_id,name:'Alice',email:'ALICE@example.test',is_primary:true}});assert.equal(r.status,201);contact=r.data;assert.equal(contact.email,'alice@example.test');assert.equal(contact.is_primary,true);const detail=await api('record/customers/'+customer.public_id);assert.equal(detail.data.related.contacts[0].public_id,contact.public_id);});
await test('only one primary contact; prior primary version increments',async()=>{const r=await api('contacts',{method:'POST',body:{customer_id:customer.public_id,name:'Bob',is_primary:true}});another=r.data;assert.equal(r.status,201);const old=await api('contacts/'+contact.public_id);assert.equal(old.data.is_primary,false);assert.equal(old.data.version,2);assert.equal(sqlite.prepare('SELECT count(*) n FROM crm_contacts WHERE is_primary=1').get().n,1);});
await test('stale primary update does not clear the current primary',async()=>{const r=await api('contacts/'+contact.public_id,{method:'PATCH',body:{version:1,is_primary:true}});assert.equal(r.status,409);assert.equal((await api('contacts/'+another.public_id)).data.is_primary,true);});
await test('contact cross-customer move is rejected; history stays',async()=>{assert.equal((await api('contacts/'+contact.public_id,{method:'PATCH',body:{version:2,customer_id:second.public_id}})).status,409);assert.equal((await api('contacts/'+contact.public_id)).data.customer_id,customer.public_id);});
await test('contact archive and restore are versioned and do not reassign primary',async()=>{const archived=await api('contacts/'+another.public_id,{method:'DELETE',body:{version:1}});assert.equal(archived.status,200);assert.ok(archived.data.archived_at);const restored=await api('contacts/'+another.public_id+'/restore',{method:'POST',body:{version:2}});assert.equal(restored.status,200);assert.equal(restored.data.is_primary,false);});
await test('RBAC and origin protect contact writes',async()=>{assert.equal((await api('contacts',{method:'POST',body:{customer_id:customer.public_id,name:'Denied'},actor:viewer})).status,403);assert.equal((await api('contacts',{method:'POST',body:{customer_id:customer.public_id,name:'Denied'},origin:'https://other.example'})).status,403);});
await test('private view persists server side and is private to its creator',async()=>{const r=await api('views',{method:'POST',body:{name:'My active',resource:'customers',config:{filters:{status:'active'},columns:['name','email'],sort:'name',dir:'asc'}}});assert.equal(r.status,201);privateView=r.data;assert.equal((await api('views?resource=customers')).data[0].id,privateView.id);assert.equal((await api('views/'+privateView.id,{actor:other})).status,404);});
await test('team views are readable but only managed by permitted users',async()=>{const r=await api('views',{method:'POST',body:{name:'Team pipeline',resource:'opportunities',visibility:'team',config:{filters:{closed:false}}}});assert.equal(r.status,201);assert.ok((await api('views',{actor:viewer})).data.some(v=>v.id===r.data.id));assert.equal((await api('views/'+r.data.id,{method:'DELETE',actor:other,body:{version:1}})).status,403);});
await test('view CAS and malformed config rejection',async()=>{assert.equal((await api('views/'+privateView.id,{method:'PATCH',body:{version:1,name:'Updated'}})).status,200);assert.equal((await api('views/'+privateView.id,{method:'PATCH',body:{version:1,name:'Stale'}})).status,409);assert.equal((await api('views',{method:'POST',body:{name:'Bad',resource:'customers',config:{columns:['x;DROP TABLE']}}})).status,422);});
await test('bulk reports individual conflicts without claiming all succeeded',async()=>{const r=await api('bulk',{method:'POST',body:{resource:'customers',action:'update',records:[{id:customer.public_id,version:1},{id:second.public_id,version:99}],changes:{status:'active'}}});assert.equal(r.status,200);assert.deepEqual(r.data.summary,{total:2,succeeded:1,failed:1});assert.equal(r.data.results[1].error.code,'VERSION_CONFLICT');assert.equal((await api('bulk',{method:'POST',actor:viewer,body:{}})).status,403);});
await test('real record search returns matching contact and customer, not unrelated rows',async()=>{const r=await api('search?q=Alice');assert.equal(r.status,200);assert.ok(r.data.some(row=>row.resource==='contacts'&&row.id===contact.public_id));assert.equal((await api('search?q=unmatched-uuid')).data.length,0);});
await test('sort and amount/date filters use allowlisted SQL',async()=>{assert.equal((await listWorkspaceRecords(db,'customers',{sort:'name',dir:'asc'},owner)).data[0].name,'Industrial Factory');await assert.rejects(listWorkspaceRecords(db,'customers',{sort:'name;DROP TABLE crm_contacts'},owner));await assert.rejects(listWorkspaceRecords(db,'customers',{created_from:'2026-02-30'},owner));assert.equal((await listWorkspaceRecords(db,'customers',{created_to:'2020-01-01'},owner)).data.length,0);});
await test('contact changes produce before/after audit records',async()=>{const rows=sqlite.prepare("SELECT metadata_json FROM crm_audit WHERE entity_type='contacts'").all();assert.ok(rows.length>=4);assert.ok(rows.some(r=>JSON.parse(r.metadata_json).before?.name==='Bob'));assert.equal(sqlite.prepare('PRAGMA foreign_key_check').all().length,0);});
await test('primary contacts appear and are searchable in the real customer list',async()=>{const result=await listWorkspaceRecords(db,'customers',{q:'Alice',with_contacts:'true'},owner);assert.equal(result.data[0].public_id,customer.public_id);assert.equal(result.data[0].primary_contact_name,'Alice');assert.equal(result.data[0].contacts_count,2);});
await test('created date filters respect the workspace business timezone',async()=>{const boundary=await createWorkspaceRecord(db,'customers',{name:'Timezone boundary fixture'},owner);sqlite.prepare('UPDATE crm_customers SET created_at=? WHERE public_id=?').run('2026-11-02T16:30:00.000Z',boundary.public_id);const filters={q:'Timezone boundary',created_from:'2026-11-03',created_to:'2026-11-03'};assert.equal((await listWorkspaceRecords(db,'customers',{...filters,_timeZone:'Asia/Singapore'},owner)).data.length,1);assert.equal((await listWorkspaceRecords(db,'customers',{...filters,_timeZone:'UTC'},owner)).data.length,0);});
await test('customer countries come from the complete filtered list and website search composes with the country',async()=>{
 for(const [index,country,status] of [[0,'Japan','active'],[1,'Japan','active'],[2,'Singapore','active'],[3,'France','inactive']]){
  await createWorkspaceRecord(db,'customers',{name:'Country filter '+index,website:'https://region'+index+'.example',country,status},owner);
 }
 const filters={with_contacts:'true',q:'Country filter',status:'active',limit:1,sort:'name',dir:'asc'};
 const first=await listWorkspaceRecords(db,'customers',filters,viewer);
 assert.equal(first.data.length,1);assert.equal(first.meta.total,3);
 assert.deepEqual(first.meta.country_options,['Japan','Singapore']);
 assert.deepEqual(first.meta.status_counts,{prospect:0,active:3,inactive:1});
 const jp=await listWorkspaceRecords(db,'customers',{...filters,country:'Japan',page:'2'},viewer);
 assert.equal(jp.meta.total,2);assert.equal(jp.data[0].name,'Country filter 1');
 assert.deepEqual(jp.meta.country_options,first.meta.country_options);
 assert.deepEqual(jp.meta.status_counts,{prospect:0,active:2,inactive:0});
 const website=await listWorkspaceRecords(db,'customers',{...filters,country:'Singapore',q:'region2.example'},viewer);
 assert.equal(website.meta.total,1);assert.equal(website.data[0].country,'Singapore');
 const empty=await listWorkspaceRecords(db,'customers',{...filters,country:'France'},viewer);
 assert.equal(empty.meta.total,0);assert.deepEqual(empty.meta.country_options,first.meta.country_options);
 assert.deepEqual(empty.meta.status_counts,{prospect:0,active:0,inactive:1});
 const view=await api('views',{method:'POST',body:{name:'Japan region',resource:'customers',config:{filters:{country:'Japan',status:'active'}}}});
 assert.equal(view.data.config.filters.country,'Japan');
});
await test('Customer pins persist independently per actor across pages, filters, retries, saved views and archive',async()=>{
 const options={with_contacts:'true',limit:1,sort:'name',dir:'asc'},list=(actor,change={})=>listWorkspaceRecords(db,'customers',{...options,...change},actor);
 const one=await createWorkspaceRecord(db,'customers',{name:'ZZ pinned',country:'Canada',status:'active'},owner);
 const two=await createWorkspaceRecord(db,'customers',{name:'ZZ second',country:'Canada',status:'active'},owner);
 const pin=(id,method,actor)=>api('customer-pins/'+id,{method,actor});
 const snapshot=()=>sqlite.prepare('SELECT version,updated_at FROM crm_customers WHERE public_id=?').get(one.public_id);
 const original=snapshot();
 for(const person of [other,viewer]){assert.equal((await pin(one.public_id,'PUT',person)).status,200);assert.equal((await pin(one.public_id,'PUT',person)).data.is_pinned,true);}
 assert.deepEqual(original,snapshot());assert.equal((await list(other)).data[0].public_id,one.public_id);
 assert.equal((await list(owner,{pinned:'true'})).meta.total,0);
  assert.deepEqual((await exportWorkspaceRecords(db,'customers',{pinned:'true'},owner)).rows,[]);
  await assert.rejects(exportWorkspaceRecords(db,'customers',{pinned:'true'},viewer),error=>error.status===403);
 assert.equal((await pin(two.public_id,'PUT',other)).status,200);
 assert.equal((await list(other,{pinned:'true',country:'Canada',page:2})).data[0].public_id,two.public_id);
 assert.equal((await list(other,{pinned:'true',country:'Canada'})).meta.status_counts.active,2);
 assert.equal((await list(viewer,{pinned:'true'})).meta.total,1);
 const view=await api('views',{method:'POST',actor:viewer,body:{name:'My follow-ups',resource:'customers',config:{filters:{country:'Canada',pinned:true}}}});
 assert.equal(view.status,201);assert.equal(view.data.config.filters.pinned,true);
 assert.equal((await pin(one.public_id,'DELETE',viewer)).data.is_pinned,false);
 assert.equal((await list(other,{pinned:'true'})).meta.total,2);
 assert.equal((await list(other,{pinned:'true',country:'Germany'})).meta.total,0);
 sqlite.prepare('UPDATE crm_customers SET archived_at=? WHERE public_id=?').run(new Date().toISOString(),one.public_id);
 assert.equal((await pin(one.public_id,'PUT',other)).status,409);assert.equal((await list(other,{pinned:'true'})).meta.total,1);
 assert.equal((await list(other,{pinned:'true',archived:'true'})).data[0].public_id,one.public_id);
 assert.equal((await pin(one.public_id,'DELETE',other)).status,200);assert.equal((await pin(one.public_id,'DELETE',other)).status,200);
 assert.ok(sqlite.prepare('SELECT archived_at FROM crm_customers WHERE public_id=?').get(one.public_id).archived_at);
 assert.equal((await pin('missing','PUT',other)).status,404);
});
process.stdout.write(JSON.stringify({passed,failed:0})+'\n');
