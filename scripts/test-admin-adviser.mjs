/** Independent, synthetic-only adviser integration checks against real SQLite. */
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {handleOperationsApi} from '../src/api/operations-api.mjs';
import {handleShopEvent} from '../src/api/shop-events.mjs';
import {DEMO_CLIENT} from '../src/admin/demo-client.mjs';
import {ORDER_QUEUE_CLIENT} from '../src/admin/order-queue.mjs';
import {ADVISER_TREND_COMPARISON} from '../src/admin/adviser-trend-comparison.mjs';
import {previewObservations,commitObservations,aggregateObservations} from '../src/platform/operations/observations.mjs';
import {ADVISER_METRICS} from '../src/platform/operations/adviser-contract.mjs';
import {BACKUP_TABLES,BACKUP_SCHEMA_VERSION,createBackupSnapshot,backupToSql} from '../src/api/backup.mjs';

const VIEWS=['overview','map','shop','trade','delivery','team','visitors','market','products','keywords','traffic','profiles','ai','advertising','guide','dictionary'];
const ORIGIN='https://adviser.synthetic.test';
const owner={id:'owner',name:'Synthetic owner',role:'owner'};
const manager={id:'manager-review',name:'Synthetic manager',role:'manager'};
const sales={id:'sales-review',name:'Synthetic sales',role:'sales'};
const viewer={id:'viewer-review',name:'Synthetic viewer',role:'viewer'};
const failures=[],results=[],networkAttempts=[];
let passed=0;
const priorFetch=globalThis.fetch;
globalThis.fetch=async(...args)=>{networkAttempts.push(String(args[0]));throw Error('Network is forbidden in adviser integration tests.');};

async function test(name,fn){try{const details=await fn();passed++;results.push({name,passed:true,...(details||{})});}catch(error){failures.push({name,error:error.message,stack:String(error.stack||'').slice(0,1800)});results.push({name,passed:false,error:error.message});}}
const sha256=value=>createHash('sha256').update(value).digest('hex');
function csvCell(value){const text=String(value??'');return /[",\r\n]/.test(text)?'"'+text.replaceAll('"','""')+'"':text;}
const COLUMNS=['date','date_to','metric','value_exact','numerator','denominator','unit','currency','series','device','country','product','keyword','channel','industry'];
function metricCsv(rows,columns=COLUMNS){return columns.join(',')+'\n'+rows.map(row=>columns.map(key=>csvCell(row[key]??'')).join(',')).join('\n');}

function database(){
 const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON');
 const migrations=readdirSync(new URL('../migrations/',import.meta.url)).filter(name=>/^\d{4}_.+\.sql$/.test(name)).sort();
 for(const name of migrations)sqlite.exec(readFileSync(new URL('../migrations/'+name,import.meta.url),'utf8'));
 let calls=0,statements=0,returnedRows=0,beforeBatch=null;
 const runStatement=(sql,values)=>{statements++;const stmt=sqlite.prepare(sql);if(stmt.columns().length){const data=stmt.all(...values);returnedRows+=data.length;return {success:true,results:data,meta:{changes:Number(sqlite.prepare('SELECT changes() n').get().n)}};}const info=stmt.run(...values);return{success:true,results:[],meta:{changes:Number(info.changes)}};};
 const db={prepare(sql){return{sql,values:[],bind(...values){assert.ok(values.length<=100,'D1 bound-parameter limit exceeded.');this.values=values;return this;},async first(column){calls++;const result=runStatement(sql,this.values).results[0]||null;return column&&result?result[column]:result;},async all(){calls++;return runStatement(sql,this.values);},async run(){calls++;return runStatement(sql,this.values);}};},async batch(items){calls++;if(beforeBatch){const hook=beforeBatch;beforeBatch=null;await hook(items);}sqlite.exec('BEGIN IMMEDIATE');try{const result=items.map(item=>runStatement(item.sql,item.values));sqlite.exec('COMMIT');return result;}catch(error){sqlite.exec('ROLLBACK');throw error;}}};
 function insert(table,value){assert.match(table,/^[a-z_]+$/);const keys=Object.keys(value);sqlite.prepare('INSERT INTO '+table+' ('+keys.join(',')+') VALUES ('+keys.map(()=>'?').join(',')+')').run(...keys.map(key=>value[key]));}
 function trace(){return{d1_calls:calls,sql_statements:statements,returned_rows:returnedRows};}
 function resetTrace(){calls=0;statements=0;returnedRows=0;}
 return{sqlite,db,insert,trace,resetTrace,beforeNextBatch(fn){beforeBatch=fn;},close(){sqlite.close();}};
}
function harness({timezone='Asia/Singapore'}={}){
 const store=database(),env={DB:store.db,ADMIN_TIMEZONE:timezone};
 async function api(path,{method='GET',body,actor=owner,origin=ORIGIN,headers={}}={}){
  const request=new Request(ORIGIN+'/admin/api/operations/'+path,{method,headers:{origin,...(body===undefined?{}:{'content-type':'application/json'}),...headers},...(body===undefined?{}:{body:typeof body==='string'?body:JSON.stringify(body)})});
  store.resetTrace();const response=await handleOperationsApi(request,env,actor,new URL(request.url));
  if(!response)return{status:0,response:null,trace:store.trace(),data:undefined,value:undefined};
  const value=(response.headers.get('content-type')||'').includes('application/json')?await response.json():await response.text();
  return{status:response.status,response,value,data:value?.data,trace:store.trace()};
 }
 return{...store,env,api};
}
function ok(result,status=200){assert.equal(result.status,status,JSON.stringify(result.value));assert.ok(result.trace.d1_calls<=50,'D1 Free invocation limit exceeded: '+JSON.stringify(result.trace));return result.data;}
async function createSource(h,kind='csv_generic',name='Independent synthetic metrics'){return ok(await h.api('sources',{method:'POST',body:{kind,name}}),201);}
async function commitMetrics(h,source,csv){const preview=await h.api('adviser/preview',{method:'POST',body:{source_id:source.id,csv}});ok(preview);const digest=preview.data.sha256||sha256(csv);const committed=await h.api('adviser/commit',{method:'POST',body:{source_id:source.id,csv,sha256:digest}});ok(committed);return{preview,committed};}
const query=values=>new URLSearchParams(Object.entries(values).filter(([,value])=>value!==undefined).map(([key,value])=>[key,String(value)])).toString();

function commerceFixture(h){
 const at='2026-11-01T00:00:00.000Z';
 for(const id of ['source-a','source-b'])h.insert('ops_data_sources',{id,name:'Synthetic '+id,kind:'csv_generic',enabled:1,version:1,created_at:at,updated_at:at});
 const orders=[
  {id:'ORDER-A1',source_id:'source-a',external_id:'A1',order_number:'SYN-A1',customer_external_id:'BUYER-A',country:'US',status:'paid',fulfillment_status:'unfulfilled',currency:'USD',total_minor:10001,paid_at:'2026-11-01T03:00:00.000Z',fulfilled_at:null,source_created_at:'2026-11-01T02:00:00.000Z'},
  {id:'ORDER-A2',source_id:'source-a',external_id:'A2',order_number:'SYN-A2',customer_external_id:'BUYER-A',country:'DE',status:'partially_refunded',fulfillment_status:'fulfilled',currency:'USD',total_minor:30003,paid_at:'2026-11-02T03:00:00.000Z',fulfilled_at:'2026-11-03T03:00:00.000Z',source_created_at:'2026-11-02T02:00:00.000Z'},
  {id:'ORDER-A3',source_id:'source-a',external_id:'A3',order_number:'SYN-A3',customer_external_id:'BUYER-B',country:'US',status:'pending',fulfillment_status:'unfulfilled',currency:'EUR',total_minor:50005,paid_at:null,fulfilled_at:null,source_created_at:'2026-11-02T02:00:00.000Z'},
  {id:'ORDER-B1',source_id:'source-b',external_id:'B1',order_number:'SYN-B1',customer_external_id:'BUYER-C',country:'JP',status:'fulfilled',fulfillment_status:'fulfilled',currency:'JPY',total_minor:70007,paid_at:'2026-11-01T03:00:00.000Z',fulfilled_at:'2026-11-02T03:00:00.000Z',source_created_at:'2026-11-01T02:00:00.000Z'},
 ];
 for(const row of orders)h.insert('ops_commerce_orders',{...row,customer_email:'',created_at:at,updated_at:at});
 for(const [id,order,sku,quantity,price]of [['ITEM-A1','A1','CAM-A',1,10001],['ITEM-A2','A2','CAM-B',2,10001],['ITEM-A2C','A2','CAM-C',1,10001]])h.insert('ops_commerce_order_items',{id,source_id:'source-a',external_id:id,order_external_id:order,sku,title:'Synthetic '+sku,quantity,currency:'USD',unit_price_minor:price,line_total_minor:quantity*price,source_created_at:at,created_at:at,updated_at:at});
 for(const [id,order,status,amount]of [['PAY-A1','A1','paid',10001],['PAY-A2','A2','paid',30003],['REF-A2','A2','refunded',10001],['PAY-UNMATCHED','NO-ORDER','paid',20002]])h.insert('ops_commerce_payments',{id,source_id:'source-a',external_id:id,order_external_id:order,status,currency:'USD',amount_minor:amount,method:'wire',source_created_at:at,created_at:at,updated_at:at});
 for(const [id,country,status,company,utm]of [['INQ-A','US','new','Synthetic account','organic'],['INQ-B','DE','reviewing','Synthetic account','search'],['INQ-EXCLUDED','US','new','[TEST] Excluded account','e2e-test']])h.insert('leads',{public_id:id,name:'Synthetic contact',company,email:'',country,status,utm_source:utm,created_at:at,updated_at:at});
 return orders;
}
const measured=(packet,key,currency)=>{const metric=packet.metrics.find(row=>row.key===key&&(currency===undefined||row.currency===currency));assert.ok(metric,'Missing real metric '+key+' '+(currency||''));return metric;};
async function adviser(h,values={},actor=owner){return ok(await h.api('adviser?'+query({view:'overview',from:'2026-11-01',to:'2026-11-03',...values}),{actor}));}
async function observationsFixture(h){const rows=[
 {date:'2026-11-01',metric:'impressions',value_exact:'2',unit:'count'},{date:'2026-11-02',metric:'impressions',value_exact:'8',unit:'count'},
 {date:'2026-11-01',metric:'clicks',value_exact:'1',unit:'count'},{date:'2026-11-02',metric:'clicks',value_exact:'1',unit:'count'},
 {date:'2026-11-01',metric:'ctr',numerator:'1',denominator:'2',unit:'ratio'},{date:'2026-11-02',metric:'ctr',numerator:'1',denominator:'8',unit:'ratio'},
 {date:'2026-11-01',date_to:'2026-11-03',metric:'visitors',value_exact:'17',unit:'count'},
 {date:'2026-11-01',metric:'sessions',value_exact:'21',unit:'count'},{date:'2026-11-02',metric:'page_views',value_exact:'31',unit:'count'},
 {date:'2026-11-01',metric:'search_impressions',value_exact:'50',unit:'count',keyword:'laser'},{date:'2026-11-01',metric:'search_clicks',value_exact:'5',unit:'count',keyword:'laser'},{date:'2026-11-01',metric:'search_ctr',numerator:'5',denominator:'50',unit:'ratio',keyword:'laser'},
 {date:'2026-11-01',metric:'ad_spend',value_exact:'101',unit:'minor',currency:'USD',channel:'campaign-alpha'},
 {date:'2026-11-01',metric:'ad_clicks',value_exact:'5',unit:'count',channel:'campaign-alpha'},{date:'2026-11-01',metric:'ad_impressions',value_exact:'40',unit:'count',channel:'campaign-alpha'},
 {date:'2026-11-01',metric:'impressions',value_exact:'4',unit:'count',series:'peer_average'},{date:'2026-11-02',metric:'impressions',value_exact:'12',unit:'count',series:'peer_average'},
 ];const csv=metricCsv(rows);await commitObservations(h.db,{source_id:'source-a',csv,sha256:sha256(csv)},owner);return rows;}

// The tests below are intentionally independent expected-value cases, not a snapshot of implementation output.
await test('Shop Analysis keeps unique visitors, recorded page views and enquiries distinct from native product events',async()=>{
 const h=harness();
 try{
  commerceFixture(h);
  const native=await adviser(h,{view:'shop',source_id:'native-website'});
  assert.deepEqual(native.metrics.map(row=>row.key),['product_views','visitors','page_views','inquiries','cart_additions','quote_requests','orders']);
  assert.equal(measured(native,'visitors').value_exact,null);
  assert.equal(measured(native,'page_views').value_exact,null);
  await observationsFixture(h);
  const imported=await adviser(h,{view:'shop',source_id:'source-a'});
  assert.equal(measured(imported,'visitors').value_exact,'17');
  assert.equal(measured(imported,'page_views').value_exact,'31');
 }finally{h.close();}
});
await test('new adviser catalog is integrated into the authenticated API rather than an unhandled alias',async()=>{
 const h=harness();try{const r=await h.api('adviser/catalog');ok(r);assert.ok(r.data&&typeof r.data==='object');}finally{h.close();}
});
await test('commerce and website currency scopes remain distinct in the real SQL analytics packet',async()=>{
 const h=harness();try{commerceFixture(h);const r=await h.api('analytics?from=2026-11-01&to=2026-11-03&currency=USD');const packet=ok(r);assert.equal(packet.counts.orders,2);assert.equal(packet.counts.inquiries,2);assert.equal(packet.revenue_by_currency.length,1);assert.equal(packet.revenue_by_currency[0].amount_minor_exact,'40004');assert.equal(packet.reconciliation.payments_by_currency[0].net_minor_exact,'50005');assert.equal(packet.metric_definition.payments_added_to_order_value,false);}finally{h.close();}
});
await test('actual emitted demo does not erase currency-less website enquiries when filtering commerce money',async()=>{
 const {createDemoWorkspace}=await import('data:text/javascript;base64,'+Buffer.from(DEMO_CLIENT).toString('base64'));
 const demo=createDemoWorkspace({now:()=>Date.parse('2026-11-04T04:00:00Z'),language:()=> 'en'});
 const base=(await demo.api('operations/analytics?from=2026-10-01&to=2026-11-04')).data;
 const filtered=(await demo.api('operations/analytics?from=2026-10-01&to=2026-11-04&currency=USD')).data;
 assert.ok(base.counts.inquiries>0);assert.equal(filtered.counts.inquiries,base.counts.inquiries);assert.ok(filtered.revenue_by_currency.every(row=>row.currency==='USD'));
});
await test('preview validates real rows without retaining raw CSV, history, observations or audit writes',async()=>{
 const h=harness();try{const source=await createSource(h);const csv=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:'100',unit:'count',series:'self',device:'desktop',industry:'Industrial inspection'}]);const before=h.sqlite.prepare('SELECT COUNT(*) n FROM crm_audit').get().n;
 const preview=await previewObservations(h.db,{source_id:source.id,csv},owner);assert.equal(preview.valid,true);assert.equal(preview.valid_rows,1);assert.equal(preview.sha256,sha256(csv));assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_imports').get().n,0);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,0);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM crm_audit').get().n,before);
 }finally{h.close();}
});
await test('commit stores 30-digit exact values and replay is idempotent across business data and audit',async()=>{
 const h=harness();try{const source=await createSource(h);const value='900719925474099312345678901234';assert.equal(value.length,30);const csv=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:value,unit:'count'}]),input={source_id:source.id,csv,sha256:sha256(csv)};
 const first=await commitObservations(h.db,input,owner);const row=h.sqlite.prepare('SELECT value_exact,version FROM ops_analytics_observations').get();assert.equal(row.value_exact,value);assert.equal(row.version,1);const audit=h.sqlite.prepare("SELECT COUNT(*) n FROM crm_audit WHERE entity_type='analytics_observation'").get().n;
 const repeated=await commitObservations(h.db,input,owner);assert.equal(repeated.id,first.id);assert.equal(repeated.already_imported,true);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_imports').get().n,1);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,1);assert.equal(h.sqlite.prepare("SELECT COUNT(*) n FROM crm_audit WHERE entity_type='analytics_observation'").get().n,audit);
 const changed=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:'11',unit:'count'}]);await commitObservations(h.db,{source_id:source.id,csv:changed,sha256:sha256(changed)},owner);const latest=h.sqlite.prepare('SELECT value_exact,version FROM ops_analytics_observations').get();assert.equal(latest.value_exact,'11');assert.equal(latest.version,2);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,1);
 }finally{h.close();}
});
await test('identity includes source and dimensions; a new CSV must upsert observations instead of adding metrics twice',async()=>{
 const h=harness();try{const a=await createSource(h),b=await createSource(h);const rows=[{date:'2026-11-01',metric:'clicks',value_exact:'10',unit:'count',country:'US'},{date:'2026-11-01',metric:'clicks',value_exact:'20',unit:'count',country:'DE'}],csv=metricCsv(rows);
 await commitObservations(h.db,{source_id:a.id,csv,sha256:sha256(csv)},owner);const reordered=metricCsv(rows.slice().reverse());await commitObservations(h.db,{source_id:a.id,csv:reordered,sha256:sha256(reordered)},owner);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,2);await commitObservations(h.db,{source_id:b.id,csv,sha256:sha256(csv)},owner);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,4);assert.equal(h.sqlite.prepare('SELECT COUNT(DISTINCT scope_hash) n FROM ops_analytics_observations').get().n,2);
 }finally{h.close();}
});
await test('invalid numeric, date, unit, ratio and duplicate rows make the entire import fail atomically',async()=>{
 const h=harness();try{const source=await createSource(h);const good={date:'2026-11-01',metric:'clicks',value_exact:'10',unit:'count'};
 for(const bad of [{...good,value_exact:'1e3'},{...good,value_exact:'-1'},{...good,value_exact:'1.5'},{...good,value_exact:'1'.repeat(31)},{...good,date:'2026-02-30'},{...good,unit:'minor',currency:'USD'},{date:good.date,metric:'ctr',unit:'ratio',numerator:'1',denominator:'0'},{date:good.date,metric:'ctr',unit:'ratio',numerator:'3',denominator:'2'},{...good,metric:'not_a_metric'}]){
  const csv=metricCsv([good,bad]),input={source_id:source.id,csv,sha256:sha256(csv)};const preview=await previewObservations(h.db,input,owner);assert.equal(preview.valid,false,JSON.stringify(bad));await assert.rejects(commitObservations(h.db,input,owner));assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,0);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_imports').get().n,0);
 }
 const duplicate=metricCsv([good,good]);assert.equal((await previewObservations(h.db,{source_id:source.id,csv:duplicate},owner)).valid,false);
 }finally{h.close();}
});
await test('aggregate import rejects personal columns and obvious identifiers or spreadsheet formulas in dimensions',async()=>{
 const h=harness();try{const source=await createSource(h),base={date:'2026-11-01',metric:'impressions',value_exact:'1',unit:'count'};
 for(const extra of ['email','name','phone','visitor_id','session_id','ip_address','api_key']){const csv=metricCsv([{...base,[extra]:'synthetic-private'}],[...COLUMNS,extra]);await assert.rejects(previewObservations(h.db,{source_id:source.id,csv},owner));}
 for(const product of ['buyer@private.test','=HYPERLINK("https://evil.test")','+SUM(1,2)','192.0.2.1','+65 6000 1234','https://private.test/path','password: value']){const csv=metricCsv([{...base,product}]);const result=await previewObservations(h.db,{source_id:source.id,csv},owner);assert.equal(result.valid,false,product);}
 assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,0);
 }finally{h.close();}
});
await test('changed CSV hash, disabled and non-generic sources cannot write observations',async()=>{
 const h=harness();try{const source=await createSource(h),csv=metricCsv([{date:'2026-11-01',metric:'clicks',value_exact:'2',unit:'count'}]);await assert.rejects(commitObservations(h.db,{source_id:source.id,csv,sha256:'0'.repeat(64)},owner));h.sqlite.prepare('UPDATE ops_data_sources SET enabled=0 WHERE id=?').run(source.id);await assert.rejects(commitObservations(h.db,{source_id:source.id,csv,sha256:sha256(csv)},owner));const shopify=await createSource(h,'shopify_csv');await assert.rejects(previewObservations(h.db,{source_id:shopify.id,csv},owner));await assert.rejects(previewObservations(h.db,{source_id:'native-website',csv},owner));assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,0);
 }finally{h.close();}
});
await test('source pause between validation and transaction leaves no import, observations or import audit',async()=>{
 const h=harness();try{const source=await createSource(h),csv=metricCsv([{date:'2026-11-01',metric:'clicks',value_exact:'2',unit:'count'}]);h.beforeNextBatch(()=>h.sqlite.prepare('UPDATE ops_data_sources SET enabled=0 WHERE id=?').run(source.id));await assert.rejects(commitObservations(h.db,{source_id:source.id,csv,sha256:sha256(csv)},owner));assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_imports').get().n,0);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,0);assert.equal(h.sqlite.prepare("SELECT COUNT(*) n FROM crm_audit WHERE entity_type='analytics_observation'").get().n,0);
 }finally{h.close();}
});
await test('database audit failure rolls back the entire persisted metric import',async()=>{
 const h=harness();try{const source=await createSource(h),csv=metricCsv([{date:'2026-11-01',metric:'clicks',value_exact:'2',unit:'count'}]);h.sqlite.exec("CREATE TRIGGER reject_adviser_audit BEFORE INSERT ON crm_audit WHEN NEW.entity_type='analytics_observation' BEGIN SELECT RAISE(ABORT,'SYNTHETIC_AUDIT_FAILURE'); END");await assert.rejects(commitObservations(h.db,{source_id:source.id,csv,sha256:sha256(csv)},owner));assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_imports').get().n,0);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,0);
 }finally{h.close();}
});
await test('real stored ratios use weighted numerators and UV is never a sum of daily distinct counts',async()=>{
 const h=harness();try{const source=await createSource(h),csv=metricCsv([{date:'2026-11-01',metric:'ctr',unit:'ratio',numerator:'1',denominator:'2'},{date:'2026-11-02',metric:'ctr',unit:'ratio',numerator:'1',denominator:'8'},{date:'2026-11-01',metric:'visitors',unit:'count',value_exact:'11'},{date:'2026-11-02',metric:'visitors',unit:'count',value_exact:'12'}]);await commitObservations(h.db,{source_id:source.id,csv,sha256:sha256(csv)},owner);
 const rows=h.sqlite.prepare('SELECT * FROM ops_analytics_observations').all(),ratio=aggregateObservations(rows.filter(row=>row.metric==='ctr'),ADVISER_METRICS.find(row=>row.key==='ctr'),'2026-11-01','2026-11-02');assert.equal(ratio.numerator_exact,'2');assert.equal(ratio.denominator_exact,'10');assert.match(ratio.value_exact,/^0\.20*$/);
 const uv=aggregateObservations(rows.filter(row=>row.metric==='visitors'),ADVISER_METRICS.find(row=>row.key==='visitors'),'2026-11-01','2026-11-02');assert.equal(uv.value_exact,null);assert.equal(uv.status,'non_additive');
 const exact=metricCsv([{date:'2026-11-01',date_to:'2026-11-02',metric:'visitors',unit:'count',value_exact:'17'}]);await commitObservations(h.db,{source_id:source.id,csv:exact,sha256:sha256(exact)},owner);const uvExact=aggregateObservations(h.sqlite.prepare("SELECT * FROM ops_analytics_observations WHERE metric='visitors'").all(),ADVISER_METRICS.find(row=>row.key==='visitors'),'2026-11-01','2026-11-02');assert.equal(uvExact.value_exact,'17');
 }finally{h.close();}
});
await test('all sixteen views return their actual named domain and definitions instead of one aliased KPI packet',async()=>{
 const h=harness();try{commerceFixture(h);await observationsFixture(h);const signatures=new Set();for(const view of VIEWS){const packet=await adviser(h,{view});assert.equal(packet.view,view);assert.equal(packet.filters.timeZone,'Asia/Singapore');assert.ok(Array.isArray(packet.metrics));assert.ok(Array.isArray(packet.charts));assert.ok(Array.isArray(packet.table.columns));assert.ok(Array.isArray(packet.definitions));if(!['guide','dictionary'].includes(view))signatures.add(packet.metrics.map(row=>row.key).join(','));}
 assert.ok(signatures.size>=11,'Business subviews must not all alias the same four metrics.');const catalog=ok(await h.api('adviser/catalog'));assert.deepEqual(catalog.views.map(row=>row.key),VIEWS);assert.equal(catalog.metrics.length,27);assert.equal(catalog.privacy.aggregate_only,true);assert.equal(catalog.privacy.visitor_tracking,false);assert.equal(catalog.privacy.publishing,false);for(const key of ['fulfillment_hours','tasks_open','repeat_order_customers','ad_ctr'])assert.ok(catalog.derived_metrics.some(row=>row.key===key));assert.equal(catalog.derived_metrics.find(row=>row.key==='fulfillment_hours').unit,'hours');
 }finally{h.close();}
});
await test('Data Map preserves the selected metric order and is a dashboard, not a geographic alias',async()=>{
 const h=harness();try{commerceFixture(h);await observationsFixture(h);const packet=await adviser(h,{view:'map',source_id:'source-a',metrics:'ctr,visitors,impressions'});assert.deepEqual(packet.metrics.map(row=>row.key),['ctr','visitors','impressions']);assert.match(measured(packet,'ctr').value_exact,/^0\.20*$/);assert.equal(measured(packet,'visitors').value_exact,'17');assert.equal(measured(packet,'impressions').value_exact,'10');const unknown=await h.api('adviser?view=map&metrics=constructor');assert.ok(unknown.status>=400&&unknown.status<500);
 }finally{h.close();}
});
await test('native enquiries survive a commerce currency filter and exclusion policy is explicitly scoped',async()=>{
 const h=harness();try{commerceFixture(h);const packet=await adviser(h,{currency:'USD'});assert.equal(measured(packet,'orders').value_exact,'2');assert.equal(measured(packet,'inquiries').value_exact,'2');assert.equal(measured(packet,'paid_order_value','USD').value_exact,'40004');assert.equal(packet.coverage.domains.native.currency_filter,'ignored_no_currency_on_enquiries');const include=await adviser(h,{currency:'USD',exclude_tests:'false'});assert.equal(measured(include,'inquiries').value_exact,'3');assert.equal(include.coverage.domains.native.exclusions,'disabled');assert.ok(packet.coverage.domains.commerce.exclusions.includes('not_applied'));
 }finally{h.close();}
});
await test('native, commerce and event dimensions never silently collapse to a false global total',async()=>{
 const h=harness();try{commerceFixture(h);const selected=await adviser(h,{country:'DE',currency:'USD'});assert.equal(measured(selected,'orders').value_exact,'1');assert.equal(measured(selected,'inquiries').value_exact,'1');assert.equal(measured(selected,'paid_order_value','USD').value_exact,'30003');const missing=await adviser(h,{device:'mobile'});assert.equal(measured(missing,'orders').value_exact,null);assert.equal(measured(missing,'inquiries').value_exact,null);assert.ok(missing.coverage.missing.length>=2);const sourceOnly=await adviser(h,{source_id:'source-a'});assert.equal(measured(sourceOnly,'inquiries').value_exact,null);assert.equal(measured(sourceOnly,'orders').value_exact,'3');
 }finally{h.close();}
});
await test('year-scale presets read complete retained daily observations including both boundary dates',async()=>{
 const h=harness();
 try{
  commerceFixture(h);
  const from='2025-12-05',dateAt=n=>new Date(Date.parse(from+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);
  const keys=['impressions','clicks','sessions','page_views','search_impressions'],series=['self','peer_average','peer_leader'];
  // Seed 5,400 numeric observations through the normal import path in bounded batches.
  for(const key of keys)for(const peer of series){
   const rows=Array.from({length:360},(_,i)=>({date:dateAt(i),metric:key,value_exact:String(i+1),series:peer,unit:'count'}));
   const csv=metricCsv(rows);
   await commitObservations(h.db,{source_id:'source-a',csv,sha256:sha256(csv)},owner);
  }
  for(const length of [7,30,180,360]){
   const filters={view:'map',source_id:'source-a',metrics:keys.join(','),from:dateAt(360-length),to:dateAt(359)};
   const packet=await adviser(h,filters);
   assert.equal(packet.coverage.domains.observations.rows,length*keys.length*series.length);
   const points=packet.charts.find(row=>row.id==='impressions-observations').series[0].points;
   assert.equal(points.length,length);assert.equal(points[0].x,filters.from);assert.equal(points.at(-1).x,filters.to);
   assert.equal(points.reduce((sum,row)=>sum+BigInt(row.value_exact),0n).toString(),measured(packet,'impressions').value_exact);
   const csv=await h.api('adviser/export.csv?'+query({...filters,metric:'impressions'}));
   assert.equal(csv.status,200);assert.equal(csv.value.trim().split(/\r?\n/).length-1,length);
  }
 }finally{h.close();}
});
await test('money drills, page counts and export rows reconstruct the exact selected metric scope',async()=>{
 const h=harness();try{commerceFixture(h);const filters={view:'trade',from:'2026-11-01',to:'2026-11-03',source_id:'source-a',currency:'USD',metric:'paid_order_value'};const summary=await adviser(h,filters),first=ok(await h.api('adviser/drill?'+query({...filters,page:1,limit:1}))),second=ok(await h.api('adviser/drill?'+query({...filters,page:2,limit:1})));assert.equal(first.meta.total,2);assert.equal(first.rows.length,1);assert.equal(second.rows.length,1);assert.notEqual(first.rows[0].id,second.rows[0].id);const exact=[...first.rows,...second.rows].reduce((n,row)=>n+BigInt(row.total_minor_exact),0n);assert.equal(exact.toString(),measured(summary,'paid_order_value','USD').value_exact);const oneCountry=ok(await h.api('adviser/drill?'+query({...filters,country:'DE'})));assert.equal(oneCountry.meta.total,1);assert.equal(oneCountry.rows[0].external_id,'A2');const exported=await h.api('adviser/export.csv?'+query({...filters,country:'DE'}));assert.equal(exported.status,200);assert.ok(exported.value.includes('A2'));assert.ok(!exported.value.includes('A1'));assert.ok(!exported.value.includes('B1'));assert.equal(exported.response.headers.get('cache-control'),'no-store, private');
 }finally{h.close();}
});
await test('point bucket drill stays within its original period and preserves exact business-day boundaries',async()=>{
 const h=harness();try{commerceFixture(h);const base={view:'trade',from:'2026-11-01',to:'2026-11-03',source_id:'source-a',currency:'USD',metric:'orders'};const point=ok(await h.api('adviser/drill?'+query({...base,bucket_from:'2026-11-02',bucket_to:'2026-11-02'})));assert.equal(point.meta.total,1);assert.equal(point.rows[0].external_id,'A2');const outside=await h.api('adviser/drill?'+query({...base,bucket_from:'2026-10-31',bucket_to:'2026-11-02'}));assert.ok(outside.status>=400&&outside.status<500);
 }finally{h.close();}
});
await test('product filters select the requested line product rather than every other line on matching orders',async()=>{
 const h=harness();try{commerceFixture(h);const packet=await adviser(h,{view:'products',source_id:'source-a',product:'CAM-B'});assert.ok(packet.table.rows.length>0);assert.deepEqual([...new Set(packet.table.rows.map(row=>row.product))],['CAM-B']);assert.equal(packet.table.rows[0].quantity_exact,'2');
 }finally{h.close();}
});
await test('fulfillment has real timestamp-based hours and never claims delivery or on-time shipping',async()=>{
 const h=harness();try{commerceFixture(h);const packet=await adviser(h,{view:'delivery',source_id:'source-a',currency:'USD'});assert.equal(measured(packet,'fulfilled_orders').value_exact,'1');assert.equal(measured(packet,'fulfillment_open').value_exact,'1');assert.equal(measured(packet,'fulfillment_hours').unit,'hours');assert.equal(Number(measured(packet,'fulfillment_hours').value_exact),24);const rows=ok(await h.api('adviser/drill?'+query({view:'delivery',metric:'fulfillment_hours',source_id:'source-a',from:'2026-11-01',to:'2026-11-03'})));assert.equal(rows.rows.length,1);assert.equal(rows.rows[0].external_id,'A2');assert.ok(!packet.metrics.some(row=>/on.?time|delivered/.test(row.key)));
 }finally{h.close();}
});
await test('aggregate peers match source, period and every selected dimension; another cohort cannot create a comparison',async()=>{
 const h=harness();try{commerceFixture(h);await observationsFixture(h);const match=await adviser(h,{view:'traffic',source_id:'source-a',compare:'peer_average'});assert.equal(measured(match,'impressions').value_exact,'10');assert.equal(measured(match,'impressions').comparison.value_exact,'16');assert.equal(match.capabilities.peer_comparison.enabled,true);
 const mismatched=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:'999',unit:'count',series:'peer_leader',device:'mobile',industry:'Other market'}]);await commitObservations(h.db,{source_id:'source-a',csv:mismatched,sha256:sha256(mismatched)},owner);const blocked=await adviser(h,{view:'traffic',source_id:'source-a',compare:'peer_leader'});assert.equal(measured(blocked,'impressions').comparison.value_exact,null);assert.ok(!blocked.capabilities.peer_comparison.series.includes('peer_leader'));
 const foreign=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:'1000',unit:'count'}]);await commitObservations(h.db,{source_id:'source-b',csv:foreign,sha256:sha256(foreign)},owner);const noSource=await adviser(h,{view:'traffic'});assert.equal(measured(noSource,'impressions').value_exact,null);assert.equal(measured(noSource,'impressions').reason_code,'source_required');
 }finally{h.close();}
});
await test('peer comparison cannot treat one reported day as an identical multi-day comparison window',async()=>{
 const h=harness();try{commerceFixture(h);const csv=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:'10',unit:'count'},{date:'2026-11-02',metric:'impressions',value_exact:'20',unit:'count'},{date:'2026-11-01',metric:'impressions',value_exact:'40',unit:'count',series:'peer_average'}]);await commitObservations(h.db,{source_id:'source-a',csv,sha256:sha256(csv)},owner);const packet=await adviser(h,{view:'traffic',source_id:'source-a',from:'2026-11-01',to:'2026-11-02',compare:'peer_average'});assert.equal(packet.capabilities.peer_comparison.enabled,false);assert.equal(measured(packet,'impressions').comparison.value_exact,null);
 }finally{h.close();}
});
await test('weighted observation drill exposes every numerator and denominator used in the value',async()=>{
 const h=harness();try{commerceFixture(h);await observationsFixture(h);const packet=await adviser(h,{view:'traffic',source_id:'source-a'}),drill=ok(await h.api('adviser/drill?'+query({view:'traffic',source_id:'source-a',metric:'ctr',from:'2026-11-01',to:'2026-11-03'})));assert.equal(drill.meta.total,2);assert.equal(drill.rows.reduce((n,row)=>n+BigInt(row.numerator),0n).toString(),measured(packet,'ctr').numerator_exact);assert.equal(drill.rows.reduce((n,row)=>n+BigInt(row.denominator),0n).toString(),measured(packet,'ctr').denominator_exact);const ad=await adviser(h,{view:'advertising',source_id:'source-a',channel:'campaign-alpha',currency:'USD'});assert.match(measured(ad,'ad_ctr').value_exact,/^0\.1250*$/);const adDrill=ok(await h.api('adviser/drill?'+query({view:'advertising',source_id:'source-a',channel:'campaign-alpha',currency:'USD',metric:'ad_ctr',from:'2026-11-01',to:'2026-11-03'})));assert.deepEqual([...new Set(adDrill.rows.map(row=>row.metric))].sort(),['ad_clicks','ad_impressions']);
 }finally{h.close();}
});
await test('unknown queries, dates, metrics and dimensions fail closed rather than silently showing an overview',async()=>{
 const h=harness();try{for(const values of [{view:'not-a-view'},{view:'overview',unknown:'ignored'},{view:'map',metrics:'orders,orders'},{view:'map',metrics:'constructor'},{view:'overview',from:'2026-02-30'},{view:'overview',from:'2026-11-03',to:'2026-11-01'},{view:'overview',compare:'prototype'},{view:'traffic',device:'phone'},{view:'traffic',group_by:'week'},{view:'traffic',q:'ignored-search'},{view:'traffic',series:'constructor'},{view:'traffic',keyword:'buyer@private.test'}]){const r=await h.api('adviser?'+query(values));assert.ok(r.status>=400&&r.status<500,JSON.stringify({values,status:r.status,value:r.value}));}}
 finally{h.close();}
});
await test('adviser role and origin checks protect import and export while read views remain authenticated',async()=>{
 const h=harness();try{assert.equal((await h.api('adviser/catalog',{actor:null})).status,401);for(const actor of [viewer,sales]){assert.equal((await h.api('adviser/preview',{method:'POST',body:{source_id:'native-website',csv:'x'},actor})).status,403);assert.equal((await h.api('adviser/export.csv?view=trade&metric=orders',{actor})).status,403);}assert.equal((await h.api('adviser/commit',{method:'POST',body:{},origin:'https://evil.synthetic.test'})).status,403);assert.equal((await h.api('adviser/catalog',{actor:viewer})).status,200);assert.equal((await h.api('adviser/template.csv',{actor:manager})).status,200);
 }finally{h.close();}
});
await test('business-day filters respect a 23-hour DST day instead of assuming UTC or 24 hours',async()=>{
 const h=harness({timezone:'America/New_York'});try{commerceFixture(h);const times=['2026-03-08T04:59:59.000Z','2026-03-08T05:00:00.000Z','2026-03-09T03:59:59.000Z','2026-03-09T04:00:00.000Z'];times.forEach((source_created_at,index)=>h.insert('ops_commerce_orders',{id:'DST-'+index,source_id:'source-a',external_id:'DST-'+index,order_number:'DST-'+index,status:'paid',fulfillment_status:'unfulfilled',currency:'USD',total_minor:1,source_created_at,created_at:source_created_at,updated_at:source_created_at}));const packet=await adviser(h,{view:'trade',source_id:'source-a',currency:'USD',from:'2026-03-08',to:'2026-03-08'});assert.equal(measured(packet,'orders').value_exact,'2');const drill=ok(await h.api('adviser/drill?'+query({view:'trade',metric:'orders',source_id:'source-a',from:'2026-03-08',to:'2026-03-08'})));assert.deepEqual(drill.rows.map(row=>row.external_id).sort(),['DST-1','DST-2']);
 }finally{h.close();}
});
await test('large canonical totals remain exact above the JavaScript safe-integer boundary',async()=>{
 const h=harness();try{commerceFixture(h);h.sqlite.prepare('DELETE FROM ops_commerce_order_items').run();h.sqlite.prepare('DELETE FROM ops_commerce_payments').run();h.sqlite.prepare('DELETE FROM ops_commerce_orders').run();const stmt=h.sqlite.prepare("INSERT INTO ops_commerce_orders(id,source_id,external_id,status,currency,total_minor,source_created_at,created_at,updated_at) VALUES(?,'source-a',?,'paid','USD',?,'2026-11-01T00:00:00.000Z','2026-11-01T00:00:00.000Z','2026-11-01T00:00:00.000Z')");h.sqlite.exec('BEGIN');for(let index=0;index<9010;index++)stmt.run('LARGE-'+index,'LARGE-'+index,1000000000000);stmt.run('ODD','ODD',1);h.sqlite.exec('COMMIT');const packet=await adviser(h,{view:'trade',source_id:'source-a',currency:'USD'});assert.equal(measured(packet,'paid_order_value','USD').value_exact,'9010000000000001');assert.equal(measured(packet,'orders').value_exact,'9011');
 }finally{h.close();}
});
await test('anonymous shop event totals are not truncated to the top-products presentation limit',async()=>{
 const h=harness();try{commerceFixture(h);const stmt=h.sqlite.prepare("INSERT INTO events(event_id,event_type,entity_type,entity_id,source,payload_json,created_at) VALUES(?,'product.viewed','shop_event',?,'gyutron-shop','{}','2026-11-01T00:00:00.000Z')");h.sqlite.exec('BEGIN');for(let index=0;index<321;index++)stmt.run('SIGNAL-'+index,'SYNTHETIC-SKU-'+index);h.sqlite.exec('COMMIT');const packet=await adviser(h,{view:'shop',source_id:'native-website'});assert.equal(measured(packet,'product_views').value_exact,'321');assert.equal(packet.coverage.domains.shop_events.visitor_identity,false);const drill=ok(await h.api('adviser/drill?'+query({view:'shop',source_id:'native-website',metric:'product_views',from:'2026-11-01',to:'2026-11-03',page:1,limit:100})));assert.equal(drill.meta.total,321);assert.equal(drill.rows.length,100);
 }finally{h.close();}
});
await test('public storefront signals reach the product report only after storage and keep buyer identity out of anonymous events',async()=>{
 const h=harness({timezone:'UTC'}),url=ORIGIN+'/api/shop-event',product='GY-TEST-CAMERA';
 const write=(event,env=h.env)=>handleShopEvent(new Request(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({event,product_handle:product,locale:'en'})}),env);
 try{
  const preflight=await handleShopEvent(new Request(url,{method:'OPTIONS'}),h.env);
  assert.equal(preflight.status,204);assert.equal(await preflight.text(),'');
  assert.equal(preflight.headers.get('access-control-allow-origin'),'*');
  for(const event of ['product.viewed','product.viewed','cart.added','quote.requested'])assert.equal((await (await write(event)).json()).recorded,true);
  const stored=h.sqlite.prepare('SELECT payload_json,created_at FROM events WHERE entity_id=? ORDER BY created_at').all(product);
  assert.equal(stored.length,4);
  for(const item of stored)assert.deepEqual(JSON.parse(item.payload_json),{product_handle:product,locale:'en'});
  const report=await adviser(h,{view:'shop',from:stored[0].created_at.slice(0,10),to:stored.at(-1).created_at.slice(0,10)});
  const values=Object.fromEntries(report.metrics.map(metric=>[metric.key,metric.value_exact]));
  assert.equal(values.product_views,'2');assert.equal(values.cart_additions,'1');assert.equal(values.quote_requests,'1');
  assert.equal((await (await write('product.viewed',{})).json()).recorded,false);
  h.sqlite.exec("CREATE TRIGGER test_event_storage_error BEFORE INSERT ON events BEGIN SELECT RAISE(ABORT,'storage fixture'); END");
  assert.equal((await (await write('product.viewed')).json()).recorded,false);
  assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM events WHERE entity_id=?').get(product).n,4);
 }finally{h.close();}
});
await test('Smart recommendations rank actual product evidence without AI exposure claims or publishing',async()=>{
 const h=harness();try{commerceFixture(h);for(const [prefix,event_type,count]of [['VIEW','product.viewed',3],['CART','cart.added',1],['QUOTE','quote.requested',1]])for(let index=0;index<count;index++)h.insert('events',{event_id:prefix+index,event_type,entity_type:'shop_event',entity_id:'CAM-A',source:'gyutron-shop',payload_json:'{}',created_at:'2026-11-01T00:00:00.000Z'});const packet=await adviser(h,{view:'ai'});const candidate=packet.recommendations.find(row=>row.product==='CAM-A');assert.ok(candidate);assert.equal(candidate.score_exact,'12');assert.equal(candidate.evidence.find(row=>row.metric==='product_views').value_exact,'3');assert.equal(candidate.evidence.find(row=>row.metric==='purchased_units').value_exact,'1');assert.equal(candidate.publish_available,false);assert.equal(packet.capabilities.publishing,false);assert.equal(packet.capabilities.review_only,true);assert.ok(!packet.metrics.some(row=>row.key==='ai_impressions'||row.key==='ai_clicks'));
 }finally{h.close();}
});
await test('team aggregates and drills preserve self-only visibility for non-manager principals',async()=>{
 const h=harness();try{const at='2026-11-01T00:00:00.000Z';for(const [id,owner_id,status]of [['MY-TASK',viewer.id,'open'],['THEIR-TASK','other-private','open'],['DONE-TASK','other-private','done']])h.insert('crm_tasks',{public_id:id,title:id,owner_id,status,created_at:at,updated_at:at});for(const [id,actor_id]of [['MY-ACTIVITY',viewer.id],['THEIR-ACTIVITY','other-private']])h.insert('crm_activities',{public_id:id,subject:id,type:'note',actor_id,actor_name:actor_id,occurred_at:at,created_at:at});const own=await adviser(h,{view:'team'},viewer);assert.equal(measured(own,'tasks_open').value_exact,'1');assert.equal(measured(own,'tasks_done').value_exact,'0');assert.equal(measured(own,'activities').value_exact,'1');assert.equal(measured(own,'team_active').value_exact,null);assert.ok(!JSON.stringify(own).includes('other-private'));const all=await adviser(h,{view:'team'},owner);assert.equal(measured(all,'tasks_open').value_exact,'2');assert.equal(measured(all,'tasks_done').value_exact,'1');const drill=ok(await h.api('adviser/drill?'+query({view:'team',metric:'activities',from:'2026-11-01',to:'2026-11-03'}),{actor:viewer}));assert.equal(drill.meta.total,1);assert.equal(drill.rows[0].actor_id,viewer.id);
 }finally{h.close();}
});
await test('Current backups include both metric tables and retain exact values through isolated restoration',async()=>{
 const h=harness();try{commerceFixture(h);const csv=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:'900719925474099312345678901234',unit:'count'}]);await commitObservations(h.db,{source_id:'source-a',csv,sha256:sha256(csv)},owner);assert.equal(BACKUP_SCHEMA_VERSION,7);for(const table of ['ops_analytics_imports','ops_analytics_observations'])assert.ok(BACKUP_TABLES.includes(table));const snapshot=await createBackupSnapshot(h.db);assert.equal(snapshot.manifest.schema_version,7);assert.equal(snapshot.tables.ops_analytics_imports.length,1);assert.equal(snapshot.tables.ops_analytics_observations.length,1);assert.equal(snapshot.tables.admin_sessions,undefined);const restored=new DatabaseSync(':memory:');try{restored.exec('BEGIN IMMEDIATE');restored.exec(await backupToSql(snapshot));restored.exec('COMMIT');assert.equal(restored.prepare('SELECT value_exact FROM ops_analytics_observations').get().value_exact,'900719925474099312345678901234');assert.equal(restored.prepare('PRAGMA integrity_check').get().integrity_check,'ok');assert.equal(restored.prepare('PRAGMA foreign_key_check').all().length,0);}finally{restored.close();}
 const legacy=structuredClone(snapshot),newTables=['ops_analytics_imports','ops_analytics_observations','catalog_drafts','crm_customer_pins','crm_customer_groups','crm_customer_group_members'];legacy.manifest.schema_version=4;legacy.manifest.application_schema_baseline='operations-workspace-0010';for(const table of newTables){delete legacy.tables[table];delete legacy.manifest.counts[table];}legacy.manifest.table_names=legacy.manifest.table_names.filter(table=>!newTables.includes(table));legacy.schema=legacy.schema.filter(row=>!newTables.includes(row.tbl_name));legacy.sequences=legacy.sequences.filter(row=>!newTables.includes(row.name));legacy.manifest.schema_sha256=sha256(JSON.stringify(legacy.schema));const prior=new DatabaseSync(':memory:');try{prior.exec('BEGIN IMMEDIATE');prior.exec(await backupToSql(legacy));prior.exec('COMMIT');assert.equal(prior.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE type='table' AND name='ops_analytics_observations'").get().n,0);assert.equal(prior.prepare('SELECT COUNT(*) n FROM ops_commerce_orders').get().n,4);assert.equal(prior.prepare('PRAGMA integrity_check').get().integrity_check,'ok');}finally{prior.close();}
 }finally{h.close();}
});

await test('actual preview, commit and import history endpoints persist only after validation and make repeated commits idempotent',async()=>{
 const h=harness();try{const source=await createSource(h);const csv=metricCsv([{date:'2026-11-01',metric:'sessions',value_exact:'42',unit:'count'}]);const result=await commitMetrics(h,source,csv);assert.equal(result.preview.data.valid,true);assert.equal(result.preview.data.valid_rows,1);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_observations').get().n,1);const again=ok(await h.api('adviser/commit',{method:'POST',body:{source_id:source.id,csv,sha256:result.preview.data.sha256}}));assert.equal(again.already_imported,true);const history=ok(await h.api('adviser/imports?limit=10'));assert.equal(history.length,1);assert.equal(history[0].source_id,source.id);assert.equal(Number(history[0].row_count),1);assert.equal(JSON.stringify(history).includes(csv),false);assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM ops_analytics_imports').get().n,1);
 }finally{h.close();}
});
await test('stored observation sums preserve carry beyond thirty digits and weighted denominators stay authoritative',async()=>{
 const h=harness();try{commerceFixture(h);const largest='999999999999999999999999999999',csv=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:largest,unit:'count'},{date:'2026-11-02',metric:'impressions',value_exact:largest,unit:'count'},{date:'2026-11-01',metric:'ctr',numerator:'1',denominator:largest,unit:'ratio'},{date:'2026-11-02',metric:'ctr',numerator:'1',denominator:largest,unit:'ratio'}]);await commitObservations(h.db,{source_id:'source-a',csv,sha256:sha256(csv)},owner);const packet=await adviser(h,{view:'traffic',source_id:'source-a'});assert.equal(measured(packet,'impressions').value_exact,'1999999999999999999999999999998');assert.equal(measured(packet,'ctr').numerator_exact,'2');assert.equal(measured(packet,'ctr').denominator_exact,'1999999999999999999999999999998');assert.equal(measured(packet,'ctr').value_exact,'0.000000000000');
 }finally{h.close();}
});
await test('team member selection scopes totals and drill while unsupported source filters cannot show a global team number',async()=>{
 const h=harness();try{const at='2026-11-01T00:00:00.000Z';for(const [id,actor_id]of [['OWN',viewer.id],['OTHER','other-member']])h.insert('crm_activities',{public_id:id,subject:id,type:'note',actor_id,actor_name:actor_id,occurred_at:at,created_at:at});const selected=await adviser(h,{view:'team',owner_id:'other-member'},owner);assert.equal(measured(selected,'activities').value_exact,'1');const memberPoint=selected.charts.find(row=>row.id==='team-activities').series[0].points[0];assert.equal(memberPoint.drill.owner_id,'other-member');const drill=ok(await h.api('adviser/drill?'+query({view:'team',metric:'activities',owner_id:'other-member',from:'2026-11-01',to:'2026-11-03'})));assert.equal(drill.rows.length,1);assert.equal(drill.rows[0].actor_id,'other-member');assert.equal((await h.api('adviser?'+query({view:'team',owner_id:'other-member'}),{actor:viewer})).status,403);const unavailable=await adviser(h,{view:'team',currency:'USD'});assert.equal(measured(unavailable,'activities').value_exact,null);assert.equal(measured(unavailable,'tasks_open').value_exact,null);
 }finally{h.close();}
});
await test('profile source and product filters select matching customer records instead of unrelated imported profiles',async()=>{
 const h=harness();try{commerceFixture(h);const at='2026-11-01T00:00:00.000Z';for(const[source_id,external_id,country]of [['source-a','BUYER-A','DE'],['source-a','BUYER-B','US'],['source-b','BUYER-C','JP']])h.insert('ops_commerce_customers',{id:source_id+external_id,source_id,external_id,name:'Synthetic business',email:'',country,source_created_at:at,created_at:at,updated_at:at});const selected=await adviser(h,{view:'profiles',source_id:'source-a',product:'CAM-B',currency:'USD'});assert.equal(measured(selected,'customer_records').value_exact,'1');assert.equal(measured(selected,'profile_missing_email').value_exact,'1');const drill=ok(await h.api('adviser/drill?'+query({view:'profiles',metric:'customer_records',source_id:'source-a',product:'CAM-B',currency:'USD',from:'2026-11-01',to:'2026-11-03'})));assert.equal(drill.rows.length,1);assert.equal(drill.rows[0].external_id,'BUYER-A');
 }finally{h.close();}
});
await test('derived advertising CTR rejects clicks and impressions from different reported date coverage',async()=>{
 const h=harness();try{commerceFixture(h);const csv=metricCsv([{date:'2026-11-01',metric:'ad_clicks',value_exact:'10',unit:'count',channel:'campaign-a'},{date:'2026-11-02',metric:'ad_impressions',value_exact:'100',unit:'count',channel:'campaign-a'}]);await commitObservations(h.db,{source_id:'source-a',csv,sha256:sha256(csv)},owner);const packet=await adviser(h,{view:'advertising',source_id:'source-a',channel:'campaign-a',from:'2026-11-01',to:'2026-11-02'});assert.equal(measured(packet,'ad_ctr').value_exact,null);assert.equal(measured(packet,'ad_ctr').reason_code,'ad_scope_missing');
 }finally{h.close();}
});
await test('contact-address drill matches distinct normalized count without exporting address text and payment drill reconstructs signed balance',async()=>{
 const h=harness();try{commerceFixture(h);h.sqlite.prepare("UPDATE leads SET email='same@synthetic.test' WHERE public_id='INQ-A'").run();h.sqlite.prepare("UPDATE leads SET email=' SAME@synthetic.test ' WHERE public_id='INQ-B'").run();const contacts=await adviser(h,{view:'visitors'});assert.equal(measured(contacts,'contact_addresses').value_exact,'1');const addresses=ok(await h.api('adviser/drill?'+query({view:'visitors',metric:'contact_addresses',from:'2026-11-01',to:'2026-11-03'})));assert.equal(addresses.meta.total,1);assert.equal(addresses.rows[0].submissions,2);assert.equal(JSON.stringify(addresses).includes('same@synthetic'),false);const money=await adviser(h,{view:'trade',source_id:'source-a',currency:'USD'}),payments=ok(await h.api('adviser/drill?'+query({view:'trade',metric:'payment_net',source_id:'source-a',currency:'USD',from:'2026-11-01',to:'2026-11-03'})));assert.equal(payments.rows.reduce((sum,row)=>sum+BigInt(row.signed_amount_minor_exact),0n).toString(),measured(money,'payment_net','USD').value_exact);assert.ok(payments.rows.some(row=>row.signed_amount_minor_exact==='-10001'));
 }finally{h.close();}
});
await test('full-period aggregate observations take precedence consistently in KPI, chart, drill and export',async()=>{
 const h=harness();try{commerceFixture(h);const csv=metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:'2',unit:'count'},{date:'2026-11-02',metric:'impressions',value_exact:'8',unit:'count'},{date:'2026-11-01',date_to:'2026-11-03',metric:'impressions',value_exact:'100',unit:'count'}]);await commitObservations(h.db,{source_id:'source-a',csv,sha256:sha256(csv)},owner);const packet=await adviser(h,{view:'traffic',source_id:'source-a'});assert.equal(measured(packet,'impressions').value_exact,'100');const chart=packet.charts.find(row=>row.id==='impressions-observations');assert.equal(chart.series[0].points.length,1);assert.equal(chart.series[0].points[0].value_exact,'100');assert.equal(chart.series[0].points[0].drill.bucket_to,'2026-11-03');const drill=ok(await h.api('adviser/drill?'+query(Object.fromEntries(Object.entries(chart.series[0].points[0].drill).filter(([key])=>key!=='timeZone')))));assert.equal(drill.rows.length,1);assert.equal(drill.rows[0].date_to,'2026-11-03');assert.equal(drill.rows[0].value_exact,'100');const csvResult=await h.api('adviser/export.csv?'+query(Object.fromEntries(Object.entries(chart.series[0].points[0].drill).filter(([key])=>key!=='timeZone'))));assert.equal(csvResult.status,200);assert.equal(csvResult.value.trim().split(/\r?\n/).length,2);
 }finally{h.close();}
});
await test('a valid imported peer comparison supplies an actual second chart series; mismatched cohorts never create a curve',async()=>{
 const h=harness();try{commerceFixture(h);await observationsFixture(h);const matched=await adviser(h,{view:'traffic',source_id:'source-a',compare:'peer_average'}),chart=matched.charts.find(row=>row.id==='impressions-observations');assert.ok(chart);const peer=chart.series.find(row=>row.key==='peer_average');assert.ok(peer,'The KPI peer comparison exists, but its actual chart has no peer series.');assert.equal(peer.points.reduce((sum,row)=>sum+BigInt(row.value_exact),0n).toString(),'16');assert.equal(peer.points[0].drill.series,'peer_average');const scope=Object.fromEntries(Object.entries(peer.points[0].drill).filter(([key])=>key!=='timeZone'));const realPeer=ok(await h.api('adviser/drill?'+query(scope)));assert.ok(realPeer.columns.some(column=>column.key==='series'));assert.ok(realPeer.rows.every(row=>row.series==='peer_average'));assert.equal(realPeer.rows.reduce((sum,row)=>sum+BigInt(row.value_exact),0n).toString(),peer.points[0].value_exact);const downloaded=await h.api('adviser/export.csv?'+query(scope));assert.equal(downloaded.status,200);assert.ok(downloaded.value.split(/\r?\n/)[0].includes('series'));assert.ok(downloaded.value.includes('peer_average'));const mismatched=await adviser(h,{view:'traffic',source_id:'source-a',compare:'peer_leader'});assert.equal(mismatched.charts.some(row=>row.series.some(series=>series.key==='peer_leader')),false);
 }finally{h.close();}
});
await test('Unknown market ranks drill into only missing country records instead of an empty or global list',async()=>{
 const h=harness();try{commerceFixture(h);const at='2026-11-01T00:00:00.000Z';h.insert('leads',{public_id:'INQ-MISSING-COUNTRY',name:'Synthetic account',company:'Synthetic account',email:'',country:'',status:'new',created_at:at,updated_at:at});h.insert('ops_commerce_orders',{id:'ORDER-MISSING-COUNTRY',source_id:'source-a',external_id:'MISSING-COUNTRY',status:'paid',fulfillment_status:'unfulfilled',currency:'USD',total_minor:1,country:'',source_created_at:at,created_at:at,updated_at:at});const packet=await adviser(h,{view:'market'});for(const id of ['order-markets','enquiry-markets']){const chart=packet.charts.find(row=>row.id===id);assert.ok(chart);const point=chart.series[0].points.find(row=>row.drill?.country==='__missing__');assert.ok(point);assert.equal(point.value_exact,'1');const scope=Object.fromEntries(Object.entries(point.drill).filter(([key])=>key!=='timeZone'));const drill=ok(await h.api('adviser/drill?'+query(scope)));assert.equal(drill.meta.total,1);assert.ok(drill.rows.every(row=>row.country===null||row.country===''));}
 }finally{h.close();}
});
await test('profile country and email charts, table, scoped export and every slice reconcile to the same customer records',async()=>{
 const h=harness();try{commerceFixture(h);const at='2026-11-01T00:00:00.000Z';for(const[id,external_id,country,email]of [['PROFILE-DE','BUYER-A','DE','known@synthetic.test'],['PROFILE-US','BUYER-B','US',''],['PROFILE-MISSING','OTHER','','']])h.insert('ops_commerce_customers',{id,source_id:'source-a',external_id,name:'Synthetic business',country,email,source_created_at:at,created_at:at,updated_at:at});
 const check=async(packet,total)=>{assert.equal(measured(packet,'customer_records').value_exact,String(total));const country=packet.charts.find(chart=>chart.id==='customer-country-distribution'),email=packet.charts.find(chart=>chart.id==='customer-data-completeness');assert.ok(country);assert.ok(email);for(const chart of [country,email]){assert.equal(chart.series[0].points.reduce((sum,point)=>sum+BigInt(point.value_exact),0n),BigInt(total));for(const point of chart.series[0].points){if(!point.drill){assert.equal(point.value_exact,'0','Only a zero unavailable slice may omit drill.');continue;}const scope=Object.fromEntries(Object.entries(point.drill).filter(([key])=>key!=='timeZone'));const detail=ok(await h.api('adviser/drill?'+query(scope)));assert.equal(String(detail.meta.total),point.value_exact,JSON.stringify({scope,point:point.x}));if(point.drill.profile_email==='present')assert.ok(detail.rows.every(row=>row.external_id==='BUYER-A'));if(point.drill.profile_email==='missing')assert.ok(detail.rows.every(row=>['BUYER-B','OTHER'].includes(row.external_id)));if(point.drill.country==='__missing__')assert.ok(detail.rows.every(row=>row.country===null||row.country===''));}}
 assert.equal(packet.table.rows.reduce((sum,row)=>sum+row.customer_records,0),total);for(const row of packet.table.rows)assert.equal(row.profile_email_recorded+row.profile_missing_email,row.customer_records);return{country,email};};
 const all=await adviser(h,{view:'profiles',source_id:'source-a'}),charts=await check(all,3);assert.equal(measured(all,'profile_missing_email').value_exact,'2');assert.ok(charts.country.series[0].points.some(point=>point.drill.country==='__missing__'));assert.equal(charts.email.series[0].points.find(point=>point.drill.profile_email==='present').value_exact,'1');assert.equal(charts.email.series[0].points.find(point=>point.drill.profile_email==='missing').value_exact,'2');
 const metric=measured(all,'customer_records'),scope=Object.fromEntries(Object.entries(metric.drill).filter(([key])=>key!=='timeZone'));const exported=await h.api('adviser/export.csv?'+query(scope));assert.equal(exported.status,200);assert.equal(exported.value.trim().split(/\r?\n/).length,4);assert.ok(exported.value.includes('BUYER-A'));assert.ok(exported.value.includes('BUYER-B'));assert.ok(exported.value.includes('OTHER'));
 const filtered=await adviser(h,{view:'profiles',source_id:'source-a',product:'CAM-B',currency:'USD'});await check(filtered,1);assert.equal(measured(filtered,'profile_missing_email').value_exact,'0');const missing=await adviser(h,{view:'profiles',source_id:'source-a',profile_email:'missing'});await check(missing,2);assert.equal(measured(missing,'repeat_order_customers').value_exact,'0');assert.equal(measured(missing,'contact_addresses').value_exact,null);assert.equal((await h.api('adviser?'+query({view:'profiles',profile_email:'arbitrary'}))).status,422);
 }finally{h.close();}
});
await test('all forty catalogue metrics expose real bilingual definitions without changing canonical formulas or packet shape',async()=>{
 const h=harness();try{const catalog=ok(await h.api('adviser/catalog')),all=[...catalog.metrics,...catalog.derived_metrics];assert.equal(all.length,40);assert.equal(new Set(all.map(metric=>metric.key)).size,40);for(const metric of all){assert.ok(typeof metric.definition?.en==='string'&&/[A-Za-z]/.test(metric.definition.en),'Missing English definition '+metric.key);assert.ok(typeof metric.definition?.zh==='string'&&/[\u3400-\u9fff]/.test(metric.definition.zh),'Missing Chinese definition '+metric.key);assert.notEqual(metric.definition.en,metric.definition.zh,metric.key);assert.ok(metric.unit);assert.ok(metric.aggregation);}
 for(const[key,formula]of Object.entries({ctr:'Sum numerator / sum denominator, not the average of percentages.',visitors:'Only a provider observation covering the exact selected period; daily UV must not be summed.',paid_order_value:'Imported paid-order total counted once, before refunds; never accounting net revenue.'}))assert.equal(all.find(metric=>metric.key===key).formula,formula);
 const unsupported=await adviser(h,{view:'traffic',locale:'en'});assert.equal(unsupported.view,'traffic');assert.ok(Array.isArray(unsupported.metrics));assert.ok(Array.isArray(unsupported.charts));assert.ok(unsupported.metrics.every(metric=>metric.value_exact===null));assert.ok(unsupported.table&&unsupported.filters);
 }finally{h.close();}
});
function trafficChannelRows(){return[
 {date:'2026-11-01',metric:'impressions',value_exact:'10',unit:'count',channel:'organic'},
 {date:'2026-11-03',metric:'impressions',value_exact:'20',unit:'count',channel:'organic'},
 {date:'2026-11-01',metric:'clicks',value_exact:'0',unit:'count',channel:'organic'},
 {date:'2026-11-01',metric:'ctr',numerator:'1',denominator:'2',unit:'ratio',channel:'organic'},
 {date:'2026-11-03',metric:'ctr',numerator:'1',denominator:'8',unit:'ratio',channel:'organic'},
 {date:'2026-11-01',date_to:'2026-11-03',metric:'sessions',value_exact:'12',unit:'count',channel:'organic'},
 {date:'2026-11-01',metric:'sessions',value_exact:'2',unit:'count',channel:'organic'},
 {date:'2026-11-02',metric:'sessions',value_exact:'3',unit:'count',channel:'organic'},
 {date:'2026-11-02',metric:'impressions',value_exact:'40',unit:'count',channel:'paid'},
 {date:'2026-11-02',metric:'ctr',numerator:'0',denominator:'20',unit:'ratio',channel:'paid'},
 {date:'2026-11-01',metric:'sessions',value_exact:'0',unit:'count',channel:'paid'},
 {date:'2026-11-01',date_to:'2026-11-03',metric:'page_views',value_exact:'80',unit:'count',channel:'paid'},
 {date:'2026-11-01',metric:'impressions',value_exact:'900',unit:'count',channel:'organic',country:'DE'},
 {date:'2026-11-01',metric:'impressions',value_exact:'800',unit:'count',channel:'organic',device:'mobile'},
 {date:'2026-11-01',metric:'impressions',value_exact:'700',unit:'count',channel:'organic',series:'peer_average'}
];}
await test('each imported Traffic channel chart uses its own metric, exact source and dimension scope, retaining zero without inventing missing points',async()=>{
 const h=harness();try{const a=await createSource(h),b=await createSource(h);await commitMetrics(h,a,metricCsv(trafficChannelRows()));await commitMetrics(h,b,metricCsv([{date:'2026-11-01',metric:'impressions',value_exact:'9999',unit:'count',channel:'organic'}]));const packet=await adviser(h,{view:'traffic',source_id:a.id,currency:'USD'}),points=key=>{const chart=packet.charts.find(chart=>chart.id===key+'-channel');assert.ok(chart,'Missing actual metric-specific channel chart '+key);return chart.series[0].points;};
 const expected={impressions:{organic:'30',paid:'40'},clicks:{organic:'0'},sessions:{organic:'12',paid:'0'},page_views:{paid:'80'}};for(const[key,channels]of Object.entries(expected)){const selected=points(key);assert.deepEqual(Object.fromEntries(selected.map(point=>[point.x,point.value_exact])),channels);for(const point of selected){assert.equal(point.drill.metric,key);assert.equal(point.drill.channel,point.x);assert.equal(point.drill.source_id,a.id);assert.equal(point.drill.currency,'USD');const drill=ok(await h.api('adviser/drill?'+query(Object.fromEntries(Object.entries(point.drill).filter(([key])=>key!=='timeZone')))));assert.ok(drill.rows.length>0);assert.ok(drill.rows.every(row=>row.source_id===a.id&&row.channel===point.x&&row.metric===key&&row.series==='self'&&row.country===''&&row.device===''));assert.equal(drill.rows.reduce((sum,row)=>sum+BigInt(row.value_exact),0n).toString(),point.value_exact);}}
 const ratios=points('ctr');assert.match(ratios.find(point=>point.x==='organic').value_exact,/^0\.20*$/);assert.match(ratios.find(point=>point.x==='paid').value_exact,/^0\.0*$/);const ratioDrill=ok(await h.api('adviser/drill?'+query({view:'traffic',metric:'ctr',source_id:a.id,channel:'organic',from:'2026-11-01',to:'2026-11-03'})));assert.equal(ratioDrill.rows.reduce((sum,row)=>sum+BigInt(row.numerator),0n),2n);assert.equal(ratioDrill.rows.reduce((sum,row)=>sum+BigInt(row.denominator),0n),10n);
 assert.equal(measured(packet,'impressions').value_exact,null,'Channel observations cannot be silently summed into an unreported overall cohort.');assert.equal(packet.table.rows.length,0,'A CSV source cannot masquerade as native UTM submissions.');const missing=await adviser(h,{view:'traffic',source_id:a.id,channel:'paid'});assert.equal(measured(missing,'clicks').value_exact,null);const zero=await adviser(h,{view:'traffic',source_id:a.id,channel:'organic'});assert.equal(measured(zero,'clicks').value_exact,'0');
 const ambiguous=await adviser(h,{view:'traffic'});assert.ok(ambiguous.metrics.every(row=>row.value_exact===null&&row.reason_code==='source_required'));assert.equal(ambiguous.charts.some(chart=>chart.id.endsWith('-channel')),false);await commitMetrics(h,a,metricCsv([{date:'2026-01-01',metric:'impressions',value_exact:'11',unit:'count',channel:'resolved-only'}]));const resolved=await adviser(h,{view:'traffic',metrics:'impressions',from:'2026-01-01',to:'2026-01-01'}),only=resolved.charts.find(chart=>chart.id==='impressions-channel').series[0].points[0];assert.equal(only.drill.source_id,a.id);assert.equal(only.drill.channel,'resolved-only');assert.equal(only.value_exact,'11');const exact=ok(await h.api('adviser/drill?'+query(Object.fromEntries(Object.entries(only.drill).filter(([key])=>key!=='timeZone')))));assert.equal(exact.rows.length,1);assert.equal(exact.rows[0].source_id,a.id);assert.equal(exact.rows[0].value_exact,'11');
 }finally{h.close();}
});
await test('Traffic native UTM compound groups stay separate from imported metric channels and full-period observations are not spread into daily values',async()=>{
 const h=harness();try{const source=await createSource(h);await commitMetrics(h,source,metricCsv(trafficChannelRows()));const cohorts=[['organic','email','welcome','/home','en'],['organic','email','other','/home','en'],['organic','referral','welcome','/product','ja'],['paid','cpc','ad','/landing','zh']];for(const[index,[utm_source,utm_medium,utm_campaign,source_page,locale]]of cohorts.entries())h.insert('leads',{public_id:'NATIVE-TRAFFIC-'+index,name:'Synthetic contact',company:'Synthetic cohort',email:'',country:'US',utm_source,utm_medium,utm_campaign,source_page,locale,created_at:'2026-11-01T02:00:00.000Z',updated_at:'2026-11-01T02:00:00.000Z'});
 const native=await adviser(h,{view:'traffic',source_id:'native-website'});assert.deepEqual(native.table.columns.map(column=>column.key),['channel','utm_medium','utm_campaign','source_page','locale','count']);assert.equal(native.table.meta.total,4);assert.equal(native.table.rows.reduce((sum,row)=>sum+row.count,0),4);assert.equal(native.table.rows.filter(row=>row.channel==='organic').length,3);assert.ok(native.metrics.every(metric=>metric.value_exact===null));assert.equal(native.charts.some(chart=>chart.id.endsWith('-channel')),false);
 const selected=await adviser(h,{view:'traffic',source_id:source.id,channel:'organic'}),trend=selected.charts.find(chart=>chart.id==='sessions-observations');assert.ok(trend);assert.equal(trend.series[0].points.length,1);const point=trend.series[0].points[0];assert.equal(point.value_exact,'12');assert.equal(point.drill.source_id,source.id);assert.equal(point.drill.channel,'organic');assert.equal(point.drill.bucket_from,'2026-11-01');assert.equal(point.drill.bucket_to,'2026-11-03');const raw=ok(await h.api('adviser/drill?'+query(Object.fromEntries(Object.entries(point.drill).filter(([key])=>key!=='timeZone')))));assert.equal(raw.rows.length,1);assert.equal(raw.rows[0].date_to,'2026-11-03');assert.equal(raw.rows[0].value_exact,'12');
 const all=await adviser(h,{view:'traffic'});assert.equal(all.table.meta.total,4);assert.ok(all.table.rows.every(row=>Object.hasOwn(row,'utm_medium')&&!Object.hasOwn(row,'value_exact')));assert.equal(all.table.rows.reduce((sum,row)=>sum+row.count,0),4);
 }finally{h.close();}
});
await test('All orders queues use the imported source, independent payment and fulfillment fields and stable pagination',async()=>{
 const h=harness();
 try{
  commerceFixture(h);
  const list=async params=>ok(await h.api('records?'+query({entity:'orders',order_queue:'1',...params})));
  const ids=rows=>rows.map(row=>row.id);
  assert.equal((await list({})).length,4);
  assert.deepEqual(ids(await list({country:'jp'})),['ORDER-B1']);
  const countryScope=await h.api('records?entity=orders&order_queue=1&country=de&source_id=source-a&limit=1');
  assert.deepEqual(ids(ok(countryScope)),['ORDER-A2']);
  assert.deepEqual(countryScope.value.meta.country_options,['DE','US']);
  assert.equal(countryScope.value.meta.total,1);
  assert.equal((await list({q:'SYN-A2'}))[0].product_label,'Synthetic CAM-B');
  assert.deepEqual(ids(await list({status:'pending'})),['ORDER-A3']);
  assert.deepEqual(ids(await list({metric:'paid'})),['ORDER-A2','ORDER-B1','ORDER-A1']);
  assert.deepEqual(ids(await list({queue_fulfillment:'open'})),['ORDER-A1']);
  assert.deepEqual(ids(await list({queue_fulfillment:'fulfilled',currency:'JPY'})),['ORDER-B1']);
  assert.deepEqual(ids(await list({fulfillment_status:'unfulfilled',source_id:'source-a'})),['ORDER-A3','ORDER-A1']);
  assert.deepEqual(ids(await list({q:'syn-a',limit:'1',page:'2'})),['ORDER-A2']);
  assert.deepEqual(ids(await list({from:'2026-11-02'})),['ORDER-A3','ORDER-A2']);
  assert.deepEqual(ids(await list({to:'2026-11-01'})),['ORDER-B1','ORDER-A1']);
  assert.deepEqual(ids(await list({from:'2020-01-01',to:'2020-01-02'})),[]);
  assert.equal((await h.api('records?order_queue=1&fulfillment_status=unknown')).status,422);
  const order=ok(await h.api('records/orders/ORDER-A2'));
  assert.equal(order.total_minor_exact,'30003');assert.equal(order.currency,'USD');
  assert.equal(order.items.length,2);assert.equal(order.items[0].unit_price_minor_exact,'10001');
  assert.equal(order.payments.length,2);assert.equal(order.payments.find(r=>r.status==='refunded').amount_minor_exact,'10001');
 }finally{h.close();}
});
await test('Fulfillment queue stages and search use exact imported state, source and dates',async()=>{
 const h=harness(),queue=Function(ORDER_QUEUE_CLIENT+';return createOrderQueue')()({text:en=>en});
 try{
  commerceFixture(h);
  h.sqlite.prepare("UPDATE ops_commerce_orders SET fulfillment_status='partial',fulfilled_at=NULL WHERE id='ORDER-A2'").run();
  const p=new URLSearchParams({view:'delivery',from:'2026-11-01',to:'2026-11-03'});
  const ids=async(stage,scope={})=>{
   const packet=ok(await h.api('records?'+queue.query(queue.scope(p,{stage,...scope}))));
   return packet.map(r=>r.id);
  };
  assert.deepEqual(await ids('awaiting'),['ORDER-A1']);
  assert.deepEqual(await ids('partial'),['ORDER-A2']);
  assert.deepEqual(await ids('fulfilled'),['ORDER-B1']);
  assert.deepEqual(await ids('all'),['ORDER-A3','ORDER-A2','ORDER-B1','ORDER-A1']);
  assert.deepEqual(await ids('partial',{source_id:'source-a',q:'syn-A2',country:'de'}),['ORDER-A2']);
  assert.deepEqual(await ids('partial',{source_id:'source-b'}),[]);
  assert.deepEqual(await ids('partial',{to:'2026-11-01'}),[]);
  assert.equal(ok(await h.api('records/orders/ORDER-A2')).items.length,2);
  assert.equal(queue.scope(p,{stage:'partial',order_id:'ORDER-A2'}).get('queue'),'fulfillment');
 }finally{h.close();}
});
const {compareAdviserTrends}=await import('data:text/javascript;base64,'+Buffer.from(ADVISER_TREND_COMPARISON).toString('base64'));
const trendDrillQuery=({timeZone,...scope})=>query(scope);
await test('Daily multi-indicator curves reconcile to exact SQLite records, selected dates and native currencies',async()=>{
 const h=harness();
 try{
  commerceFixture(h);
  for(const view of ['trade','overview','delivery','map']){
   const packet=await adviser(h,{view}),lines=packet.charts.filter(chart=>chart.kind==='line');
   const primaryKey=view==='delivery'?'fulfilled_orders':'orders',primary=lines.find(chart=>chart.series[0].points[0]?.drill?.metric===primaryKey);
   const combined=compareAdviserTrends(primary,lines,packet.metrics,view);
   assert.ok(combined.series.length>=2,view);
   for(const series of combined.series)for(const point of series.points){
    assert.equal(point.drill.metric,series.metricKey);
    const rows=ok(await h.api('adviser/drill?'+trendDrillQuery(point.drill)));
    assert.equal(String(rows.meta.total),point.value_exact,view+' '+series.metricKey+' '+point.x);
   }
   if(view==='map')assert.deepEqual(combined.series.map(s=>s.metricKey),['orders','paid_orders','inquiries']);
   if(view==='trade'){
    const usd=lines.find(chart=>chart.id==='order-value-USD'),money=compareAdviserTrends(usd,lines,packet.metrics,view);
    assert.deepEqual(money.series.map(item=>item.metricKey),['paid_order_value','payment_net']);
    assert.equal(money.series[1].points[0].value_exact,'50005');
    for(const series of money.series)for(const point of series.points)assert.equal(point.drill.currency,'USD');
    const standalone=lines.find(chart=>chart.id==='aov-USD');
    assert.strictEqual(compareAdviserTrends(standalone,lines,packet.metrics,view),standalone);
   }
  }
  const when='2026-11-01T12:00:00.000Z';
  for(const [id,member] of [['mine',viewer.id],['theirs','other-account']])h.insert('crm_tasks',{public_id:id,title:id,owner_id:member,status:'open',created_at:when,updated_at:when});
  const team=await adviser(h,{view:'team'},viewer),tasks=team.charts.find(chart=>chart.id==='open-tasks-over-time');
  const grouped=compareAdviserTrends(tasks,team.charts,team.metrics,'team');
  assert.deepEqual(grouped.series.map(s=>s.metricKey),['tasks_open','tasks_done','activities']);
  assert.equal(grouped.series[0].points[0].value_exact,'1');
  assert.equal(ok(await h.api('adviser/drill?'+trendDrillQuery(grouped.series[0].points[0].drill),{actor:viewer})).rows[0].public_id,'mine');
 }finally{h.close();}
});
await test('Comparison keeps reported zeros, missing days, matched intervals, peer identity and source boundaries',()=>{
 const date=n=>'2026-11-'+String(n).padStart(2,'0');
 const line=(metric,days,source='mine',currency=null)=>({id:metric,kind:'line',unit:currency?'minor':'count',currency,title:{en:metric,zh:metric},series:[{key:'self',points:days.map(([from,to,value_exact])=>({x:date(from),value_exact,drill:{metric,source_id:source,bucket_from:date(from),bucket_to:date(to)}}))}]});
 const base=line('impressions',[[1,1,'80'],[3,3,'40']]),clicks=line('clicks',[[1,1,'0'],[2,2,'9']]);
 const invalid=[line('clicks',[[1,3,'12']]),line('clicks',[[1,1,'9']],'other'),line('clicks',[[1,1,'12']],'mine','USD'),line('clicks',[[5,5,'4']])];
 for(const chart of invalid)assert.strictEqual(compareAdviserTrends(base,[base,chart],[],'traffic'),base);
 const grouped=compareAdviserTrends(base,[...invalid,clicks],[],'traffic');
 assert.deepEqual(grouped.series.map(s=>s.points.map(p=>p.value_exact)),[['80',null,'40'],['0','9',null]]);
 assert.equal(grouped.series[1].points[0].drill.metric,'clicks');
 assert.equal(grouped.series[1].points[2].drill,undefined);
 assert.equal(grouped.series[1].colorSlot,compareAdviserTrends(clicks,[base],[],'traffic').series[0].colorSlot);
 const peer={...base,series:[...base.series,{key:'peer_average',points:[{x:date(1),value_exact:'99'}]}]};
 assert.strictEqual(compareAdviserTrends(peer,[clicks],[],'traffic'),peer);
});
// Never allow an accidentally empty suite to appear green.
if(!results.length)failures.push({name:'adviser suite readiness',error:'Independent adviser API/DTO cases have not been attached yet.'});
globalThis.fetch=priorFetch;
console.log(JSON.stringify({suite:'admin-adviser-independent-sql',passed,failed:failures.length,sqlite:true,network_attempts:networkAttempts,browser_used:false,production_accessed:false,results,failures},null,2));
if(failures.length||networkAttempts.length)process.exitCode=1;
