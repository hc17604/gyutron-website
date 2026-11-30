/** Authenticated dedicated-instance operating platform. Parent owns session/CSRF. */
import {workspaceJson,workspaceCsv,assertWorkspaceOrigin} from './admin-api.mjs';
import {WorkspaceError,requirePermission,permissionsFor} from '../platform/crm/schema.mjs';
import {workspaceTimeZone} from '../platform/crm/time.mjs';
import {rateLimit} from '../platform/security/ratelimit.mjs';
import {audit,changed,CURRENCIES,err,known,manager,nowIso,one,pagination,parseJson,rows,source,text,uuid,version} from '../platform/operations/common.mjs';
import {IMPORT_SCHEMAS,previewImport,commitImport,discardImport,getImport,listImports} from '../platform/operations/imports.mjs';
import {getOperationRecord,listOperationRecords,readOperationsAnalytics} from '../platform/operations/analytics.mjs';
import {generateReport,getReport,listReports} from '../platform/operations/reports.mjs';
import {RULE_TEMPLATES,listRules,updateRule,ruleVersions,ensureRules} from '../platform/operations/rules.mjs';
import {enqueueRun,getRun,listAutomations,listRunFindings,listRuns,nativeSync,processRun,publicAutomation,retryRun,saveAutomation} from '../platform/operations/scheduler.mjs';
import {OPERATIONS_RETENTION} from '../platform/operations/maintenance.mjs';
import {adviserCatalog,readAdviser,drillAdviser} from '../platform/operations/adviser.mjs';
import {previewObservations,commitObservations,observationImports,observationTemplate} from '../platform/operations/observations.mjs';
const MAX_BYTES=2*1024*1024;
async function bodyOf(request){if((request.headers.get('content-type')||'').split(';')[0].trim().toLowerCase()!=='application/json')throw err('UNSUPPORTED_MEDIA_TYPE','Send application/json.',415);if(Number(request.headers.get('content-length')||0)>MAX_BYTES)throw err('PAYLOAD_TOO_LARGE','Operating requests must be at most 2 MiB.',413);const reader=request.body?.getReader();if(!reader)throw err('INVALID_JSON','A JSON object is required.',400);let size=0;const parts=[];try{while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX_BYTES){await reader.cancel();throw err('PAYLOAD_TOO_LARGE','Operating requests must be at most 2 MiB.',413);}parts.push(value);}}finally{reader.releaseLock();}const bytes=new Uint8Array(size);let offset=0;for(const p of parts){bytes.set(p,offset);offset+=p.byteLength;}try{const parsed=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error();return parsed;}catch{throw err('INVALID_JSON','Use a valid JSON object.',400);}}
function method(allow){return workspaceJson({error:{code:'METHOD_NOT_ALLOWED',message:'This method is not supported.'}},405,{allow});}
function publicSource(r){return {...r,enabled:Boolean(r.enabled)};}
async function listSources(db){return (await rows(db,`SELECT s.*,(SELECT status FROM ops_sync_runs WHERE source_id=s.id ORDER BY created_at DESC LIMIT 1) sync_status,(SELECT COUNT(*) FROM ops_commerce_orders WHERE source_id=s.id) orders_count,(SELECT COUNT(*) FROM ops_commerce_customers WHERE source_id=s.id) customers_count FROM ops_data_sources s ORDER BY kind='native_website' DESC,created_at`)).map(publicSource);}
async function createSource(db,input,p){manager(p);known(input,['name','kind']);const name=text(input.name,200,true),kind=input.kind;if(!['csv_generic','shopify_csv'].includes(kind))throw err('INVALID_SOURCE','Choose generic CSV or Shopify CSV.');if((await one(db,'SELECT COUNT(*) n FROM ops_data_sources')).n>=50)throw err('SOURCE_LIMIT','This instance supports at most 50 data sources.');const id=uuid('SRC'),at=nowIso();await db.batch([db.prepare('INSERT INTO ops_data_sources(id,name,kind,created_at,updated_at) VALUES(?,?,?,?,?)').bind(id,name,kind,at,at),audit(db,p,'created','data_source',id,'Created commerce CSV data source',{kind})]);return publicSource(await source(db,id));}
async function patchSource(db,id,input,p){manager(p);known(input,['version','name','enabled']);const existing=await source(db,id);version(input,existing);if(input.enabled!==undefined&&typeof input.enabled!=='boolean')throw err('VALIDATION_ERROR','Enabled must be true or false.');const name=input.name===undefined?existing.name:text(input.name,200,true),enabled=input.enabled===undefined?existing.enabled:Number(input.enabled),at=nowIso();const result=await db.batch([db.prepare('UPDATE ops_data_sources SET name=?,enabled=?,version=version+1,updated_at=? WHERE id=? AND version=?').bind(name,enabled,at,id,existing.version),db.prepare('INSERT INTO crm_audit(public_id,actor_id,actor_name,actor_role,action,entity_type,entity_id,summary,metadata_json,created_at) SELECT ?,?,?,?,?,?,?,?,?,? WHERE changes()=1').bind(uuid('AUD'),p.id,p.name||p.id,p.role,'updated','data_source',id,'Updated data source',JSON.stringify({enabled:Boolean(enabled)}),at)]);changed(result[0]);return publicSource(await source(db,id));}
export async function handleOperationsApi(request,env,principal,path=new URL(request.url),options={}){
 const url=path instanceof URL?path:new URL(request.url);let pathname=typeof path==='string'?path:url.pathname;if(!pathname.startsWith('/admin/api/operations')&&!pathname.startsWith('operations/'))return null;
 const relative=pathname.replace(/^\/admin\/api\/operations\/?/,'').replace(/^operations\/?/,''),query={...Object.fromEntries(url.searchParams),...options.query};const db=env.DB,methodName=request.method;
 try{
  const parts=relative.split('/').filter(Boolean).map(decodeURIComponent);
  requirePermission(principal);assertWorkspaceOrigin(request);if(!db)throw err('DATABASE_UNAVAILABLE','Operating storage is unavailable.',503);const throttle=await rateLimit(env,`operations:${methodName==='GET'?'read':'write'}:${principal.id}`,{limit:methodName==='GET'?240:120,windowSeconds:60});if(!throttle.ok)return workspaceJson({error:{code:'RATE_LIMITED',message:'Too many requests. Wait before retrying.'}},429);
  if(parts[0]==='adviser'){
   const route=parts[1]||'',timeZone=workspaceTimeZone(env);if(parts.length>2)throw err('NOT_FOUND','This adviser route does not exist.',404);
   if(!route){if(methodName!=='GET')return method('GET');return workspaceJson({data:await readAdviser(db,query,principal,{timeZone})});}
   if(route==='catalog'){if(methodName!=='GET')return method('GET');return workspaceJson({data:adviserCatalog()});}
   if(route==='drill'){if(methodName!=='GET')return method('GET');return workspaceJson({data:await drillAdviser(db,query,principal,{timeZone})});}
   if(route==='export.csv'){if(methodName!=='GET')return method('GET');manager(principal);const result=await drillAdviser(db,query,principal,{timeZone,exportAll:true});return new Response(workspaceCsv(result.rows,result.columns.map(column=>column.key),{language:query.language}),{headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="adviser-records.csv"','cache-control':'no-store, private'}});}
   if(route==='template.csv'){if(methodName!=='GET')return method('GET');return new Response(observationTemplate(),{headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="aggregate-metrics-template.csv"','cache-control':'no-store, private'}});}
   if(route==='preview'||route==='commit'){if(methodName!=='POST')return method('POST');manager(principal);const input=await bodyOf(request);return workspaceJson({data:route==='preview'?await previewObservations(db,input,principal):await commitObservations(db,input,principal)});}
   if(route==='imports'){if(methodName!=='GET')return method('GET');manager(principal);return workspaceJson(await observationImports(db,query));}
   throw err('NOT_FOUND','This adviser route does not exist.',404);
  }
  if(parts[0]==='meta'&&parts.length===1){if(methodName!=='GET')return method('GET');return workspaceJson({data:{entities:Object.keys(IMPORT_SCHEMAS),importSchemas:IMPORT_SCHEMAS,ruleTemplates:RULE_TEMPLATES,currencies:CURRENCIES,permissions:{...permissionsFor(principal),manage:['owner','manager'].includes(principal.role)},limits:{csvRows:500,csvBytes:1024*1024,commitRowsPerStep:100,ruleCandidatesPerStep:100},retention:OPERATIONS_RETENTION,native_source_id:'native-website'}});}
  if(parts[0]==='sources'){
   if(parts.length===1){if(methodName==='GET'){const data=await listSources(db);return workspaceJson({data,meta:{page:1,limit:50,total:data.length}});}if(methodName==='POST')return workspaceJson({data:await createSource(db,await bodyOf(request),principal)},201);return method('GET, POST');}
   if(parts.length===2){if(methodName==='GET')return workspaceJson({data:publicSource(await source(db,parts[1]))});if(methodName==='PATCH')return workspaceJson({data:await patchSource(db,parts[1],await bodyOf(request),principal)});return method('GET, PATCH');}
   if(parts.length===3&&parts[2]==='sync'){if(methodName!=='POST')return method('POST');manager(principal);known(await bodyOf(request),[]);return workspaceJson({data:await nativeSync(db,parts[1],principal)});}
  }
  if(parts[0]==='sync-runs'&&parts.length===1){if(methodName!=='GET')return method('GET');const {page,limit,offset}=pagination(query),where=query.source_id?' WHERE source_id=?':'',args=query.source_id?[query.source_id]:[];return workspaceJson({data:(await rows(db,'SELECT * FROM ops_sync_runs'+where+' ORDER BY created_at DESC LIMIT ? OFFSET ?',[...args,limit,offset])).map(r=>({...r,counts:parseJson(r.counts_json),counts_json:undefined})),meta:{page,limit,total:(await one(db,'SELECT COUNT(*) n FROM ops_sync_runs'+where,args)).n}});}
  if(parts[0]==='imports'){
   if(parts.length===1){if(methodName!=='GET')return method('GET');return workspaceJson(await listImports(db,query));}
   if(parts.length===2&&parts[1]==='preview'){if(methodName!=='POST')return method('POST');return workspaceJson({data:await previewImport(db,await bodyOf(request),principal)},201);}
   if(parts.length===2){if(methodName!=='GET')return method('GET');return workspaceJson({data:await getImport(db,parts[1])});}
   if(parts.length===3&&parts[2]==='commit'){if(methodName!=='POST')return method('POST');return workspaceJson({data:await commitImport(db,parts[1],await bodyOf(request),principal)});}
   if(parts.length===3&&parts[2]==='discard'){if(methodName!=='POST')return method('POST');return workspaceJson({data:await discardImport(db,parts[1],await bodyOf(request),principal)});}
   if(parts.length===3&&parts[2]==='errors.csv'){if(methodName!=='GET')return method('GET');manager(principal);const detail=await getImport(db,parts[1]);if(detail.result_retention.rows_expired)throw err('IMPORT_RESULTS_EXPIRED','Detailed row results expire after 30 days. The batch summary and canonical commerce records are retained.',410);return new Response(workspaceCsv(detail.rows.filter(r=>r.status==='failed'||r.status==='duplicate').map(r=>({...r,input:JSON.stringify(r.data)})),['row_number','external_id','status','error','input'],{language:query.language}),{headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="import-errors.csv"','cache-control':'no-store, private'}});}
  }
  if(['analytics','dashboard'].includes(parts[0])&&parts.length===1){if(methodName!=='GET')return method('GET');return workspaceJson({data:await readOperationsAnalytics(db,query,{timeZone:workspaceTimeZone(env)})});}
  if(parts[0]==='records'){if(methodName!=='GET')return method('GET');if(parts.length===1)return workspaceJson(await listOperationRecords(db,query.entity||'orders',query,{timeZone:workspaceTimeZone(env)}));if(parts.length===3)return workspaceJson({data:await getOperationRecord(db,parts[1],parts[2])});}
  if(parts[0]==='reports'){
   if(parts.length===1){if(methodName==='GET')return workspaceJson(await listReports(db,query));if(methodName==='POST'){requirePermission(principal,'write');return workspaceJson({data:await generateReport(db,await bodyOf(request),principal,{timeZone:workspaceTimeZone(env)})},201);}return method('GET, POST');}
   if(parts.length===2){if(methodName!=='GET')return method('GET');return workspaceJson({data:await getReport(db,parts[1])});}
  }
  if(parts[0]==='rules'){
   if(parts.length===1){if(methodName!=='GET')return method('GET');const data=await listRules(db);return workspaceJson({data,meta:{page:1,limit:100,total:data.length}});}
   if(parts.length===2){if(methodName==='PATCH')return workspaceJson({data:await updateRule(db,parts[1],await bodyOf(request),principal)});if(methodName==='GET'){const rule=(await listRules(db)).find(r=>r.id===parts[1]);if(!rule)throw err('NOT_FOUND','Rule not found.',404);return workspaceJson({data:rule});}return method('GET, PATCH');}
   if(parts.length===3&&parts[2]==='versions'){if(methodName!=='GET')return method('GET');return workspaceJson({data:await ruleVersions(db,parts[1])});}
   if(parts.length===3&&parts[2]==='run'){if(methodName!=='POST')return method('POST');const input=await bodyOf(request);known(input,['source_id']);const run=await enqueueRun(db,{ruleId:parts[1],source_id:input.source_id||'',trigger:'rule',timeZone:workspaceTimeZone(env)},principal);return workspaceJson({data:await processRun(env,run.id)},201);}
  }
  if(parts[0]==='automations'){
   if(parts.length===1){if(methodName==='GET')return workspaceJson(await listAutomations(db,query));if(methodName==='POST'){await ensureRules(db);return workspaceJson({data:await saveAutomation(db,await bodyOf(request),principal,undefined,{timeZone:workspaceTimeZone(env)})},201);}return method('GET, POST');}
   if(parts.length===2){if(methodName==='PATCH')return workspaceJson({data:await saveAutomation(db,await bodyOf(request),principal,parts[1],{timeZone:workspaceTimeZone(env)})});if(methodName==='GET'){const a=await one(db,'SELECT * FROM ops_automations WHERE id=?',[parts[1]]);if(!a)throw err('NOT_FOUND','Automation not found.',404);return workspaceJson({data:publicAutomation(a)});}return method('GET, PATCH');}
   if(parts.length===3&&parts[2]==='run'){if(methodName!=='POST')return method('POST');const input=await bodyOf(request);known(input,['request_id']);if(input.request_id)text(input.request_id,100,true);const automation=await one(db,'SELECT * FROM ops_automations WHERE id=?',[parts[1]]);if(!automation)throw err('NOT_FOUND','Automation not found.',404);const run=await enqueueRun(db,{automation,trigger:'manual',timeZone:workspaceTimeZone(env),...(input.request_id?{dedupeKey:`manual:${automation.id}:${input.request_id}`}:{})},principal);return workspaceJson({data:await processRun(env,run.id)},201);}
  }
  if(parts[0]==='runs'){
   if(parts.length===1){if(methodName!=='GET')return method('GET');return workspaceJson(await listRuns(db,query));}
   if(parts.length===2){if(methodName!=='GET')return method('GET');return workspaceJson({data:await getRun(db,parts[1])});}
   if(parts.length===3&&parts[2]==='findings'){if(methodName!=='GET')return method('GET');return workspaceJson(await listRunFindings(db,parts[1],query));}
   if(parts.length===3&&['process','retry'].includes(parts[2])){if(methodName!=='POST')return method('POST');manager(principal);known(await bodyOf(request),[]);if(parts[2]==='retry')await retryRun(db,parts[1],principal);return workspaceJson({data:await processRun(env,parts[1])});}
  }
  return null;
 }catch(error){if(error instanceof WorkspaceError)return workspaceJson({error:{code:error.code,message:error.message,...(error.fields?{fields:error.fields}:{})}},error.status);if(error instanceof URIError)return workspaceJson({error:{code:'INVALID_PATH',message:'Invalid operating record address.'}},400);console.error('operations request failed',error?.name||'Error');return workspaceJson({error:{code:'SERVICE_UNAVAILABLE',message:'This operating request failed. Reload before retrying.'}},503);}
}
