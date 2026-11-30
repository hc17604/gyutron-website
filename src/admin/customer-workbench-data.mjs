export const CUSTOMER_COLUMNS = Object.freeze([
  ['name','customer'], ['contact_name','contactName'], ['status','status'], ['country','country'],
  ['owner_id','owner'], ['created_at','createdAt'], ['customer_stage','customerStage'],
  ['last_followup_type','customerFollowup'], ['last_updated_at','customerLastUpdated'],
  ['purchase_intent','customerIntent'], ['annual_purchase_band','customerAnnualPurchase'],
  ['purchase_category','customerPurchaseCategory'], ['customer_source','customerSource'],
]);

export const DEFAULT_CUSTOMER_COLUMNS = Object.freeze([
  'name','owner_id','customer_stage','last_followup_type','last_updated_at','purchase_intent',
]);

export const CUSTOMER_OPTIONS = Object.freeze({
  customer_stage: [
    ['unset','Not set','未设置'], ['inquiry','Inquiry','询盘'], ['sample_order','Sample order','样品单'],
    ['won','Won','已成交'], ['repeat','Repeat purchase','复购'],
  ],
  purchase_intent: [
    ['0','Not set','未设置'], ['1','Low','低'], ['2','Medium','中'], ['3','High','高'],
  ],
  annual_purchase_band: [
    ['unset','Not set','未设置'], ['under_10k','Under USD 10,000','低于 1 万美元'],
    ['10k_50k','USD 10,000 to under 50,000','1 万至不足 5 万美元'],
    ['50k_100k','USD 50,000 to under 100,000','5 万至不足 10 万美元'],
    ['100k_plus','USD 100,000 or more','10 万美元及以上'],
  ],
});

export const CUSTOMER_COPY = Object.freeze({
  customerStage: ['Customer stage','客户阶段'], customerFollowup: ['Follow-up status','跟进状态'],
  customerLastUpdated: ['Last updated','最近更新时间'], customerIntent: ['Purchase intent','采购意向'],
  customerAnnualPurchase: ['Annual purchase band','年采购额分档'],
  customerPurchaseCategory: ['Purchase category','采购品类'], customerSource: ['Customer source','客户来源'],
  customerGroup: ['Customer group','客户分组'], customerPool: ['Customer pool','公海客户'],
  customerOverview: ['Customer overview','客户总览'], customerList: ['Customer list','客户列表'],
  customerGroups: ['Customer groups','客户分组'], customerArchived: ['Archived customers','已归档客户'],
  customerSearch: ['Company, website, or contact','公司、网站或联系人'],
  customerReturn: ['Return to pool','退回公海'], customerClaim: ['Claim','领取'],
  customerPreviousOwner: ['Previous owner','原负责人'],
  customerPoolEntered: ['Entered pool','进入公海时间'],
  customerChurn: ['Churn warning','流失预警'],
  customerChurnRule: [
    'Active customers enter the warning after 30 full days from their last follow-up, or from creation if there is no follow-up. If the customer was claimed from the pool, use the claim date when it is later.',
    '合作中的客户，自最近一次跟进起满 30 天进入预警。从未跟进的客户从创建时算起。若客户从公海领取，则从领取时间和上述起点中较晚的时间算起。',
  ],
  customerNoFollowup: ['No follow-up','暂无跟进'], customerNoSale: ['Time without a sale','未成交时长'],
  customerUpdatedThrough: ['Updated through','更新结束日期'],
  customerRowsPerPage: ['Rows per page','每页条数'], customerNoPool: ['No customers in the pool.','公海暂无客户。'],
  customerNoArchived: ['No archived customers.','暂无已归档客户。'],
});

export const CUSTOMER_FILTERS = Object.freeze([
  'q','status','pinned','churn','country','industry','owner_id','created_from','created_to','updated_from',
  'customer_stage','purchase_intent','followup_type','annual_purchase_band','purchase_category',
  'customer_source','last_updated_from','last_updated_to','no_sale_days','group_id',
]);

// Keep identifiers in API records and machine exports. Downloads made for the UI
// use display columns, including when a customer is related to a different record.
export const CUSTOMER_CSV_REFERENCE_COLUMNS = Object.freeze({
  customers:['id','public_id'], opportunities:['customer_id'], tasks:['customer_id'],
  activities:['customer_id'], quotes:['customer_id'],
});
