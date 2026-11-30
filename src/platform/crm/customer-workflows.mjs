import { auditStatement, getWorkspaceRecord } from './repository.mjs';
import { WorkspaceError, requirePermission } from './schema.mjs';

const GROUP_QUERY = `SELECT g.id, g.name, g.version,
  (SELECT COUNT(*) FROM crm_customer_group_members m JOIN crm_customers c ON c.public_id = m.customer_id
   WHERE m.group_id = g.id AND c.archived_at IS NULL AND c.in_pool = 0) AS customer_count
  FROM crm_customer_groups g`;
const fail = (status, code, message) => { throw new WorkspaceError(status, code, message); };
const changed = (result) => Number(result?.meta?.changes) === 1;
const versionConflict = () => fail(409,'VERSION_CONFLICT','This record changed in another session. Reload it before saving again.');

function requireVersion(value) {
  if (!Number.isSafeInteger(value) || value < 1) fail(422,'VERSION_REQUIRED','Reload this record before saving.');
}
function groupName(input) {
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  if (!name || name.length > 120) fail(422,'VALIDATION_ERROR','Enter a group name of up to 120 characters.');
  return name;
}
async function getGroup(db, id) {
  const group=await db.prepare(GROUP_QUERY+' WHERE g.id=?').bind(id).first();
  if (!group) fail(404,'NOT_FOUND','This customer group could not be found.');
  return group;
}
export async function listCustomerGroups(db, principal) {
  requirePermission(principal);
  const groups=await db.prepare(GROUP_QUERY+' ORDER BY g.name COLLATE NOCASE, g.id').all();
  return groups.results || [];
}
export async function createCustomerGroup(db, input, principal) {
  requirePermission(principal,'write');
  const name=groupName(input), id='CGR-'+crypto.randomUUID(), stamp=new Date().toISOString();
  const [result]=await db.batch([
    db.prepare(`INSERT INTO crm_customer_groups (id,name,created_at,updated_at) VALUES (?,?,?,?)
      ON CONFLICT(name) DO NOTHING`).bind(id,name,stamp,stamp),
    auditStatement(db,principal,'created','customer_groups',id,'Created customer group',{name},{conditional:true}),
  ]);
  if (!changed(result)) fail(409,'GROUP_NAME_TAKEN','A customer group with this name already exists.');
  return getGroup(db,id);
}
export async function updateCustomerGroup(db, id, input, principal, {remove=false} = {}) {
  requirePermission(principal,'write');
  requireVersion(input.version);
  const existing=await getGroup(db,id);
  if (existing.version !== input.version) versionConflict();
  const name=remove?existing.name:groupName(input);
  const statement=remove
    ? db.prepare('DELETE FROM crm_customer_groups WHERE id=? AND version=?').bind(id,input.version)
    : db.prepare(`UPDATE crm_customer_groups SET name=?,version=version+1,updated_at=? WHERE id=? AND version=?
      AND NOT EXISTS (SELECT 1 FROM crm_customer_groups WHERE name=? AND id<>?)`)
      .bind(name,new Date().toISOString(),id,input.version,name,id);
  const [result]=await db.batch([statement,
    auditStatement(db,principal,remove?'deleted':'renamed','customer_groups',id,remove?'Deleted customer group':'Renamed customer group',
      {previous_name:existing.name,name},{conditional:true})]);
  if (!changed(result)) {
    if (!remove && await db.prepare('SELECT id FROM crm_customer_groups WHERE name=? AND id<>?').bind(name,id).first()) {
      fail(409,'GROUP_NAME_TAKEN','A customer group with this name already exists.');
    }
    versionConflict();
  }
  return remove?{id,deleted:true}:getGroup(db,id);
}

function validateRecords(input, actions) {
  const {action,records}=input;
  if (!actions.includes(action) || !Array.isArray(records) || !records.length
      || records.some(row=>!row || typeof row.id!=='string' || !row.id || row.id.length>150)
      || new Set(records.map(row=>row.id)).size!==records.length) {
    fail(422,'INVALID_BULK','Select distinct customers and a supported action.');
  }
  if (records.length>5) fail(422,'BULK_STEP_LIMIT','Submit at most five versioned records in one step.');
  for (const row of records) requireVersion(row.version);
  return records;
}
async function recordResults(records, mutate) {
  const results=[];
  for (const row of records) {
    try { results.push({id:row.id,ok:true,data:await mutate(row)}); }
    catch (error) {
      if (error instanceof WorkspaceError) {
        results.push({id:row.id,ok:false,error:{code:error.code,message:error.message}});
      } else {
        console.error('customer action outcome unconfirmed',error?.name||'Error');
        results.push({id:row.id,ok:false,error:{code:'OUTCOME_UNCONFIRMED',message:'Reload to confirm this record before retrying.'}});
      }
    }
  }
  return results;
}
async function checkCustomer(db, principal, row) {
  const customer=await getWorkspaceRecord(db,'customers',row.id,principal);
  if (customer.archived_at) fail(409,'ARCHIVED_RECORD','Restore this record before editing it.');
  if (customer.version!==row.version) versionConflict();
  return customer;
}
export async function writeCustomerGroupMembers(db, groupId, input, principal) {
  requirePermission(principal,'write');
  const records=validateRecords(input,['add','remove']);
  await getGroup(db,groupId);
  const adding=input.action==='add';
  return recordResults(records,async row=>{
    const membership = 'SELECT 1 FROM crm_customer_group_members WHERE group_id=? AND customer_id=?';
    const mutation = adding
      ? db.prepare('INSERT INTO crm_customer_group_members (group_id,customer_id) SELECT ?,? WHERE changes()=1').bind(groupId,row.id)
      : db.prepare('DELETE FROM crm_customer_group_members WHERE group_id=? AND customer_id=? AND changes()=1').bind(groupId,row.id);
    const [result]=await db.batch([
      db.prepare(`UPDATE crm_customers SET version=version+1,updated_at=? WHERE public_id=? AND version=?
        AND archived_at IS NULL AND EXISTS (SELECT 1 FROM crm_customer_groups WHERE id=?)
        AND ${adding?'NOT ':''}EXISTS (${membership})`).bind(new Date().toISOString(),row.id,row.version,groupId,groupId,row.id),
      mutation,
      auditStatement(db,principal,adding?'group_joined':'group_left','customers',row.id,
        adding?'Added customer to group':'Removed customer from group',{group_id:groupId},{conditional:true}),
    ]);
    if (changed(result)) return getWorkspaceRecord(db,'customers',row.id,principal);
    const customer=await checkCustomer(db,principal,row);
    await getGroup(db,groupId);
    // Repeating an already-applied choice should keep the record and its version intact.
    const member=Boolean(await db.prepare(membership).bind(groupId,row.id).first());
    if (member===adding) return customer;
    versionConflict();
  });
}
export async function changeCustomerPool(db, input, principal) {
  requirePermission(principal,'write');
  const records=validateRecords(input,['return','claim']), claim=input.action==='claim';
  const onlyOwned=!claim&&principal.role==='sales';
  return recordResults(records,async row=>{
    const time=new Date().toISOString();
    const [result]=await db.batch([
      db.prepare(`UPDATE crm_customers
        SET in_pool=?,pool_entered_at=?,pool_claimed_at=COALESCE(?,pool_claimed_at),owner_id=COALESCE(?,owner_id),updated_at=?,version=version+1
        WHERE public_id=? AND version=? AND archived_at IS NULL AND in_pool=?
        ${onlyOwned?'AND owner_id=?':''}
        ${claim&&principal.id!=='owner'?'AND EXISTS (SELECT 1 FROM admin_users WHERE id=? AND active=1)':''}`)
        .bind(claim?0:1,claim?null:time,claim?time:null,claim?principal.id:null,time,row.id,row.version,claim?1:0,
          ...(onlyOwned || claim&&principal.id!=='owner'?[principal.id]:[])),
      auditStatement(db,principal,claim?'pool_claimed':'pool_returned','customers',row.id,
        claim?'Claimed customer from the pool':'Returned customer to the pool',{previous_version:row.version},{conditional:true}),
    ]);
    if (changed(result)) return getWorkspaceRecord(db,'customers',row.id,principal);
    const customer=await checkCustomer(db,principal,row);
    if (onlyOwned&&customer.owner_id!==principal.id) fail(403,'FORBIDDEN','Only the assigned owner or a manager can return this customer.');
    if (Boolean(customer.in_pool)!==claim) fail(409,'POOL_STATE_CONFLICT','The customer is no longer in the expected pool state.');
    versionConflict();
  });
}
