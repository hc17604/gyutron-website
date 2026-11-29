import { workspaceJson, assertWorkspaceOrigin, readWorkspaceJsonBody } from './admin-api.mjs';
import { WorkspaceError, permissionsFor, requirePermission } from '../platform/crm/schema.mjs';
import { auditStatement } from '../platform/crm/repository.mjs';
import { rateLimit } from '../platform/security/ratelimit.mjs';

import { isDraftMediaList } from '../platform/catalog-media.mjs';
import { CATALOG_TRADE } from '../platform/catalog-trade.mjs';

const prefix = '/admin/api/catalog-drafts';
const columns = 'id,title,model,category,description,sales_unit,min_order_qty,lead_time_days,media_ids,status,version,created_by,updated_by,created_at,updated_at';
const lengths = { title: 200, model: 100, category: 100, description: 4000 };
const states = ['draft','in_review','approved'];
const transitions = { submit: ['draft','in_review'], return: ['in_review','draft'], approve: ['in_review','approved'] };
const fail = (status,code,message,fields) => { throw new WorkspaceError(status,code,message,fields); };

function publicDraft(row){return {...row,media_ids:JSON.parse(row.media_ids)};}
function validKeys(input, allowed) {
  for (const key of Object.keys(input)) if (!allowed.includes(key)) fail(422,'INVALID_FIELD','This field cannot be changed.',{[key]:'Unsupported field.'});
}
function draftFields(input, create, current={}) {
  validKeys(input, [...Object.keys(lengths), 'media_ids', 'sales_unit', ...Object.keys(CATALOG_TRADE.bounds), ...(create ? [] : ['version'])]);
  const fields = {};
  for (const [key,max] of Object.entries(lengths)) {
    if (!Object.hasOwn(input,key) && !create) continue;
    const value = Object.hasOwn(input,key) ? input[key] : '';
    if (typeof value !== 'string' || value.trim().length > max || (['title','model'].includes(key) && !value.trim())) {
      fail(422,'VALIDATION_ERROR','Check the product details.',{[key]:'Enter a valid text value.'});
    }
    fields[key] = value.trim();
  }
  for(const key of ['sales_unit', ...Object.keys(CATALOG_TRADE.bounds)]){
    if(!Object.hasOwn(input,key)) continue;
    const value=input[key], bounds=CATALOG_TRADE.bounds[key];
    if(value!==null){
      const valid=bounds?Number.isSafeInteger(value)&&value>=bounds[0]&&value<=bounds[1]:typeof value==='string'&&Object.hasOwn(CATALOG_TRADE.units,value);
      if(!valid) fail(422,'VALIDATION_ERROR','Check the trade terms.',{[key]:bounds?'Enter a whole number from '+bounds.join(' to ')+'.':'Choose a supported sales unit.'});
    }
    // Null terms on creation carry the original four-field fingerprint for legacy request retries.
    if(value!==null||!create) fields[key]=value;
  }
  if(Object.hasOwn(input,'media_ids')){
    if(!isDraftMediaList(input.media_ids))fail(422,'VALIDATION_ERROR','Choose up to six different images from the product library.',{media_ids:'Invalid product images.'});
    if(!create||input.media_ids.length)fields.media_ids=input.media_ids;
  }
  const merged={...current,...fields};
  if(merged.min_order_qty!=null&&!merged.sales_unit) fail(422,'VALIDATION_ERROR','Choose a sales unit for the minimum order quantity.',{sales_unit:'Select a unit.'});
  if (!Object.keys(fields).length) fail(422,'EMPTY_UPDATE','Change at least one product field.');
  return fields;
}
function pageNumber(params,key,fallback,max) {
  if (!params.has(key)) return fallback;
  const value=params.get(key);
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value)>max) fail(422,'INVALID_PAGINATION','Choose a valid page and page size.');
  return Number(value);
}
async function fingerprint(value){
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(value)));
  return Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
}
async function list(db,params) {
  const status=params.get('status')||'',query=(params.get('q')||'').trim();
  if (status && !states.includes(status)) fail(422,'INVALID_FILTER','Choose a valid draft status.');
  if (query.length>200) fail(422,'INVALID_FILTER','Use at most 200 characters for search.');
  const page=pageNumber(params,'page',1,100000),limit=pageNumber(params,'limit',25,100);
  const conditions=[], values=[];
  if(status){conditions.push('status=?');values.push(status);}
  if(query){
    conditions.push('(instr(lower(title),lower(?))>0 OR instr(lower(model),lower(?))>0 OR instr(lower(category),lower(?))>0)');
    values.push(query,query,query);
  }
  const where=conditions.length?' WHERE '+conditions.join(' AND '):'';
  const [count,records]=await db.batch([
    db.prepare('SELECT count(*) AS total FROM catalog_drafts'+where).bind(...values),
    db.prepare('SELECT '+columns+' FROM catalog_drafts'+where+' ORDER BY updated_at DESC,id LIMIT ? OFFSET ?').bind(...values,limit,(page-1)*limit)
  ]);
  const total=count.results[0].total;
  return {data:records.results.map(publicDraft),meta:{total,page,limit,pages:Math.ceil(total/limit)}};
}
export async function handleCatalogDrafts(request,env,principal,url=new URL(request.url)) {
  try {
    requirePermission(principal);
    assertWorkspaceOrigin(request);
    const {write,archive:review}=permissionsFor(principal),capabilities={write,review};
    const segments=url.pathname.replace(/\/+$/,'').slice(prefix.length).split('/').slice(1);
    const [id,action]=segments, method=request.method;
    if(segments.length>2 || (segments.length>0 && !id) || (action && !Object.hasOwn(transitions,action))) fail(404,'NOT_FOUND','Unknown draft route.');
    const creating=!id && method==='POST', editing=id && !action && method==='PATCH', moving=action && method==='POST', reading=method==='GET' && !action;
    if (!creating && !editing && !moving && !reading) fail(405,'METHOD_NOT_ALLOWED','Unsupported draft action.');
    if (!reading) requirePermission(principal, action==='approve'||action==='return'?'archive':'write');
    const allowed=reading&&!id?['status','q','page','limit']:[];
    for (const key of url.searchParams.keys()) if (!allowed.includes(key)||url.searchParams.getAll(key).length!==1) fail(422,'INVALID_FILTER','Unsupported draft query.');
    const throttle=await rateLimit(env,'catalog-drafts:'+(reading?'read:':'write:')+principal.id,{limit:reading?240:90,windowSeconds:60});
    if(!throttle.ok)return workspaceJson({error:{code:'RATE_LIMITED',message:'Try again shortly.'}},429,{'retry-after':String(throttle.retryAfter||60)});
    const db=env.DB;
    if (reading&&!id) return workspaceJson({...await list(db,url.searchParams),capabilities});
    const key=request.headers.get('idempotency-key');
    if(key!==null&&(!creating||!/^[A-Za-z0-9_-]{8,128}$/.test(key)))fail(422,'INVALID_IDEMPOTENCY_KEY','Use a valid creation request key.');
    const recordId=creating?'DRAFT-'+(key?await fingerprint([principal.id,key]):crypto.randomUUID()):id;
    const get=()=>db.prepare('SELECT '+columns+' FROM catalog_drafts WHERE id=?').bind(recordId);
    let old;
    if(!creating){
      old=await get().first();
      if(!old)fail(404,'NOT_FOUND','This draft was not found.');
      if(reading)return workspaceJson({data:publicDraft(old),capabilities});
    }
    const input=await readWorkspaceJsonBody(request),now=new Date().toISOString();
    let change,fields,requestHash;
    if(creating){
      fields=draftFields(input,true);
      requestHash=key?await fingerprint(fields):'';
      change=db.prepare('INSERT INTO catalog_drafts (id,title,model,category,description,sales_unit,min_order_qty,lead_time_days,media_ids,request_hash,created_by,updated_by,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(recordId,fields.title,fields.model,fields.category,fields.description,fields.sales_unit??null,fields.min_order_qty??null,fields.lead_time_days??null,JSON.stringify(fields.media_ids||[]),requestHash,principal.id,principal.id,now,now);
    }else{
      if(moving)validKeys(input,['version']);
      if(!Number.isSafeInteger(input.version)||input.version<1)fail(422,'INVALID_VERSION','Provide the current record version.');
      if(old.version!==input.version)fail(409,'VERSION_CONFLICT','This draft changed. Reload it before saving.');
      const [required,next]=moving?transitions[action]:['draft','draft'];
      if(old.status!==required)fail(409,'INVALID_STATE','This action is unavailable in the current review state.');
      fields=moving?{status:next}:draftFields(input,false,old);
      const assignments=Object.keys(fields).map(key=>key+'=?').join(',');
      change=db.prepare('UPDATE catalog_drafts SET '+assignments+',updated_by=?,updated_at=?,version=version+1 WHERE id=? AND status=? AND version=?').bind(...Object.entries(fields).map(([name,value])=>name==='media_ids'?JSON.stringify(value):value),principal.id,now,recordId,required,input.version);
    }
    const verb=creating?'created':editing?'updated':action;
    const [changed,,current]=await db.batch([
      change,
      auditStatement(db,principal,verb,'catalog_drafts',recordId,'Product draft '+verb,{previous_version:old?.version||null,fields:Object.keys(fields),status:fields.status||'draft'},{conditional:true}),
      creating&&key?db.prepare('SELECT '+columns+',request_hash FROM catalog_drafts WHERE id=?').bind(recordId):get()
    ]);
    const row=current.results[0];
    if(creating&&key&&row){
      const originalHash=row.request_hash;delete row.request_hash;
      if(originalHash!==requestHash)fail(409,'IDEMPOTENCY_CONFLICT','This request key was already used for another draft.');
      return workspaceJson({data:publicDraft(row),capabilities},changed.meta.changes===1?201:200);
    }
    if(changed.meta.changes!==1)fail(409,'VERSION_CONFLICT','This draft changed. Reload it before saving.');
    return workspaceJson({data:publicDraft(current.results[0]),capabilities},creating?201:200);
  }catch(error){
    if(error instanceof WorkspaceError)return workspaceJson({error:{code:error.code,message:error.message,...(error.fields?{fields:error.fields}:{})}},error.status);
    console.error('catalog draft request failed',error?.name||'Error');
    return workspaceJson({error:{code:'SERVICE_UNAVAILABLE',message:'The draft workspace is unavailable.'}},503);
  }
}
