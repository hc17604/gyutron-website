import { ACTIVITY_TYPES, CUSTOMER_STAGES, WorkspaceError, requirePermission } from './schema.mjs';
import { workspaceDate, workspaceDayStart } from './time.mjs';

export const CUSTOMER_COMPUTED_COLUMNS = [
  'last_followup_type', 'last_followup_summary', 'last_followup_at', 'last_updated_at',
  'last_sale_at', 'churn', 'customer_groups',
];
export const CUSTOMER_EXTRA_FILTERS = [
  'pinned', 'pool', 'churn', 'followup_type', 'group_id', 'last_updated_from', 'last_updated_to', 'no_sale_days',
];

const SQL_NOW = "strftime('%Y-%m-%dT%H:%M:%fZ','now')";
export const CUSTOMER_FOLLOWUP_JOIN = ` LEFT JOIN crm_activities followup ON followup.id = (
  SELECT a.id FROM crm_activities a WHERE a.customer_id = r.public_id AND a.occurred_at <= ${SQL_NOW}
  ORDER BY a.occurred_at DESC, a.id DESC LIMIT 1
)`;
const ORDER_LINK = `(o.customer_external_id = r.public_id OR (
  r.email != '' AND lower(o.customer_email) = lower(r.email)
  AND NOT EXISTS (SELECT 1 FROM crm_customers link WHERE link.public_id = o.customer_external_id)
  AND (SELECT COUNT(*) FROM crm_customers link WHERE link.email != '' AND lower(link.email) = lower(r.email)) = 1
))`;
const SALE_EVENTS = `SELECT audit.created_at AS sale_at
  FROM crm_opportunities opportunity JOIN crm_audit audit ON audit.entity_id = opportunity.public_id
  WHERE opportunity.customer_id = r.public_id AND audit.entity_type = 'opportunities' AND audit.action = 'updated'
    AND CASE WHEN json_valid(audit.metadata_json) THEN json_extract(audit.metadata_json, '$.after.stage') = 'won'
      AND json_extract(audit.metadata_json, '$.before.stage') IS NOT 'won' ELSE 0 END
  UNION ALL
  SELECT opportunity.created_at FROM crm_opportunities opportunity
  WHERE opportunity.customer_id = r.public_id AND opportunity.stage = 'won' AND opportunity.version = 1
  UNION ALL
  SELECT o.paid_at FROM ops_commerce_orders o
  WHERE o.paid_at IS NOT NULL AND o.status IN ('paid','fulfilled','partially_refunded') AND ${ORDER_LINK}`;
const LAST_SALE = `(SELECT MAX(sale_at) FROM (${SALE_EVENTS}) WHERE sale_at <= ${SQL_NOW})`;
const LAST_UPDATE = `MAX(r.updated_at,
  COALESCE((SELECT MAX(a.created_at) FROM crm_activities a WHERE a.customer_id = r.public_id), ''),
  COALESCE((SELECT MAX(t.updated_at) FROM crm_tasks t WHERE t.customer_id = r.public_id AND t.archived_at IS NULL), ''),
  COALESCE((SELECT MAX(p.updated_at) FROM crm_opportunities p WHERE p.customer_id = r.public_id AND p.archived_at IS NULL), ''),
  COALESCE((SELECT MAX(o.updated_at) FROM ops_commerce_orders o WHERE ${ORDER_LINK}), '')
)`;
const LAST_CLAIM = `COALESCE(r.pool_claimed_at, (
  SELECT MAX(a.created_at) FROM crm_audit a
  WHERE a.entity_type = 'customers' AND a.entity_id = r.public_id AND a.action = 'pool_claimed'
), '')`;
const CHURN = `(r.archived_at IS NULL AND r.in_pool = 0 AND r.status = 'active'
  AND MAX(COALESCE(followup.occurred_at, r.created_at), ${LAST_CLAIM}) <= strftime('%Y-%m-%dT%H:%M:%fZ','now','-30 days'))`;
export const CUSTOMER_COLUMNS_SQL = `, COALESCE(followup.type, '') AS last_followup_type,
  COALESCE(followup.subject, '') AS last_followup_summary, followup.occurred_at AS last_followup_at,
  ${LAST_UPDATE} AS last_updated_at, ${LAST_SALE} AS last_sale_at, ${CHURN} AS churn,
  COALESCE((SELECT group_concat(name, ', ') FROM (
    SELECT g.name FROM crm_customer_group_members m JOIN crm_customer_groups g ON g.id = m.group_id
    WHERE m.customer_id = r.public_id ORDER BY g.name COLLATE NOCASE, g.id
  )), '') AS customer_groups`;

function shiftDay(day, days) {
  return new Date(Date.parse(day+'T00:00:00Z')+days*86400000).toISOString().slice(0,10);
}
export function appendDateFilters(column, prefix, options, where, binds) {
  for (const [suffix, operator] of [['from', '>='], ['to', '<']]) {
    const value = options[prefix+'_'+suffix];
    if (!value) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value+'T00:00:00Z')) || new Date(value+'T00:00:00Z').toISOString().slice(0,10)!==value) {
      throw new WorkspaceError(422,'INVALID_DATE','Select a valid date range.');
    }
    where.push(`${column} ${operator} ?`);
    binds.push(workspaceDayStart(suffix==='to'?shiftDay(value,1):value, options._timeZone));
  }
}
export function appendCustomerFilters(options, where, binds) {
  if (String(options.pool)==='true') where.push('r.in_pool = 1');
  else if (!['true','all'].includes(options.archived)) where.push('r.in_pool = 0');
  if (String(options.churn)==='true') where.push(CHURN);
  if (options.followup_type) {
    if (options.followup_type==='none') where.push('followup.id IS NULL');
    else {
      if (!ACTIVITY_TYPES.includes(options.followup_type)) throw new WorkspaceError(422,'INVALID_FILTER','Select a supported follow-up type.');
      where.push('followup.type = ?'); binds.push(options.followup_type);
    }
  }
  if (options.group_id) {
    if (String(options.group_id).length > 150) throw new WorkspaceError(422,'INVALID_FILTER','Select a valid customer group.');
    where.push('EXISTS (SELECT 1 FROM crm_customer_group_members m WHERE m.customer_id = r.public_id AND m.group_id = ?)');
    binds.push(String(options.group_id));
  }
  if (options.no_sale_days) {
    const days = String(options.no_sale_days);
    if (days==='never') where.push(`${LAST_SALE} IS NULL`);
    else {
      if (!['30','60','90','180','365'].includes(days)) throw new WorkspaceError(422,'INVALID_FILTER','Select a supported period without a sale.');
      where.push(`${LAST_SALE} < ?`); binds.push(new Date(Date.now()-Number(days)*86400000).toISOString());
    }
  }
  appendDateFilters(LAST_UPDATE, 'last_updated', options, where, binds);
}

function monthStart(day, offset, timeZone) {
  const month = new Date(Date.parse(day.slice(0,7)+'-01T00:00:00Z'));
  month.setUTCMonth(month.getUTCMonth()+offset);
  return workspaceDayStart(month.toISOString().slice(0,10),timeZone);
}
function comparison(current, previous) {
  const a=Number(current||0), b=Number(previous||0);
  return {current:a, previous:b, direction:a>b?'up':a<b?'down':'flat'};
}
export async function customerOverview(db, principal, {timeZone, date = new Date()} = {}) {
  requirePermission(principal);
  const day=workspaceDate(timeZone,date), start=monthStart(day,0,timeZone), prior=monthStart(day,-1,timeZone), end=date.toISOString();
  const [metrics, followups, stages] = await db.batch([
    db.prepare(`WITH periods AS (SELECT ? AS prior, ? AS start, ? AS end)
      SELECT SUM(r.created_at>=p.start AND r.created_at<=p.end) AS new_current,
        SUM(r.created_at>=p.prior AND r.created_at<p.start) AS new_previous,
        SUM(EXISTS (SELECT 1 FROM (${SALE_EVENTS}) WHERE sale_at>=p.start AND sale_at<=p.end)) AS won_current,
        SUM(EXISTS (SELECT 1 FROM (${SALE_EVENTS}) WHERE sale_at>=p.prior AND sale_at<p.start)) AS won_previous,
        SUM(${CHURN}) AS churn, SUM(r.in_pool) AS pool
      FROM crm_customers r CROSS JOIN periods p ${CUSTOMER_FOLLOWUP_JOIN}
      WHERE r.archived_at IS NULL`).bind(prior,start,end),
    db.prepare(`SELECT SUM(a.occurred_at>=? AND a.occurred_at<=?) AS current,
      SUM(a.occurred_at>=? AND a.occurred_at<?) AS previous
      FROM crm_activities a JOIN crm_customers r ON r.public_id = a.customer_id
      WHERE r.archived_at IS NULL AND a.occurred_at>=? AND a.occurred_at<=?`).bind(start,end,prior,start,prior,end),
    db.prepare(`SELECT customer_stage, COUNT(*) AS total FROM crm_customers
      WHERE archived_at IS NULL AND in_pool = 0 GROUP BY customer_stage`),
  ]);
  const m=metrics.results[0]||{}, f=followups.results[0]||{};
  const stage_counts=Object.fromEntries(CUSTOMER_STAGES.map(stage=>[stage,0]));
  for (const row of stages.results) stage_counts[row.customer_stage]=Number(row.total);
  return {
    new_customers:comparison(m.new_current,m.new_previous),
    followups:comparison(f.current,f.previous),
    won_customers:comparison(m.won_current,m.won_previous),
    stage_counts, churn_count:Number(m.churn||0), pool_count:Number(m.pool||0),
  };
}
