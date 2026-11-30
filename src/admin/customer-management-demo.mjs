/** Local customer-management fixtures and behavior for the Test mode adapter. */
export const CUSTOMER_MANAGEMENT_DEMO = String.raw`
function createCustomerManagementDemo({getDb,now,instant,ago,businessDay,validBusinessDay,base,id,fail,found,version,result,audit,text}){
 const stages=['unset','inquiry','sample_order','won','repeat'];
 const bands=['unset','under_10k','10k_50k','50k_100k','100k_plus'];
 const types=['note','call','email','meeting'];
 const defaults={customer_stage:'unset',purchase_intent:0,annual_purchase_band:'unset',purchase_category:'',customer_source:'',in_pool:0,pool_entered_at:null};
 const paidStatuses=['paid','fulfilled','partially_refunded'];
 const day=86400000;
 const dateOrder=(a,b)=>String(b||'').localeCompare(String(a||''));
 function seed(){
  const db=getDb(),groupNames=[['Distribution partners','分销合作伙伴'],['Pilot accounts','试点客户'],['Strategic accounts','重点客户'],['Application reviews','应用评估']];
  db.customerGroups=groupNames.map(([en,zh],index)=>({...base('DEMO-GROUP-'+(index+1),28),label:[en,zh],name:text(en,zh)}));
  db.customerGroupMembers=new Map(db.customerGroups.map(group=>[group.id,new Set()]));
  db.customerPoolClaims=new Map();
  for(const [index,row] of db.customers.entries()){
   const inPool=index>=43;
   Object.assign(row,defaults,{
    customer_stage:stages[index%stages.length],
    purchase_intent:index%4,
    annual_purchase_band:bands[(index+2)%bands.length],
    purchase_category:['Machine vision','Traceability','Industrial measurement','Optics'][index%4],
    customer_source:['Website','Trade fair','Distributor referral','Direct outreach'][Math.floor(index/3)%4],
    in_pool:Number(inPool),pool_entered_at:inPool?ago(index%9):null,
   });
   if([38,39,41].includes(index))row.archived_at=ago(5+index%3);
   const group=db.customerGroups[index%groupNames.length];
   db.customerGroupMembers.get(group.id).add(row.public_id);
   if(index%6===0)db.customerGroupMembers.get(db.customerGroups[(index+1)%groupNames.length].id).add(row.public_id);
  }
 }
 function writes(input){
  for(const field of ['in_pool','pool_entered_at','pool_claimed_at'])if(Object.hasOwn(input,field))fail(422,'VALIDATION_ERROR','Use the public pool operation.','请使用公海操作。');
  for(const [field,values] of [['customer_stage',stages],['annual_purchase_band',bands],['purchase_intent',[0,1,2,3]]]){
   if(Object.hasOwn(input,field)&&!values.includes(input[field]))fail(422,'VALIDATION_ERROR','Select a supported customer value.','请选择支持的客户选项。',{[field]:text('Invalid choice.','选项无效。')});
  }
  for(const field of ['purchase_category','customer_source'])if(Object.hasOwn(input,field)){
   if(input[field]===null)input[field]='';
   if(typeof input[field]!=='string'||input[field].trim().length>150)fail(422,'VALIDATION_ERROR','Enter up to 150 characters.','请输入不超过 150 个字符。');
   input[field]=input[field].trim();
  }
 }
 function matchingOrders(row){
  const db=getDb();
  const email=String(row.email||'').toLowerCase();
  const uniqueEmail=email&&db.customers.filter(customer=>String(customer.email||'').toLowerCase()===email).length===1;
  return db.orders.filter(order=>order.customer_external_id===row.public_id||
   (uniqueEmail&&String(order.customer_email||'').toLowerCase()===email&&!db.customers.some(customer=>customer.public_id===order.customer_external_id)));
 }
 function sales(row,orders=matchingOrders(row)){
  const opportunities=getDb().opportunities.filter(item=>item.customer_id===row.public_id&&item.stage==='won'&&item.version===1);
  return [...opportunities.map(item=>item.created_at),...orders.filter(order=>paidStatuses.includes(order.status)&&order.paid_at).map(order=>order.paid_at)]
   .filter(date=>Date.parse(date)<=Number(now()));
 }
 function enrich(row){
  const db=getDb(),id=row.public_id;
  const activities=db.activities.filter(a=>a.customer_id===id);
  const latest=activities.filter(a=>Date.parse(a.occurred_at)<=Number(now())).sort((a,b)=>dateOrder(a.occurred_at,b.occurred_at)||dateOrder(a.id,b.id))[0];
  const orders=matchingOrders(row);
  const salesDates=sales(row,orders);
  const relatedDates=[...db.tasks,...db.opportunities].filter(r=>r.customer_id===id&&!r.archived_at).map(r=>r.updated_at);
  const followupStart=Date.parse(latest?.occurred_at||row.created_at);
  const claimStart=Date.parse(db.customerPoolClaims.get(id));
  const churnStart=Math.max(followupStart,Number.isFinite(claimStart)?claimStart:followupStart);
  const churn=row.status==='active'&&!row.in_pool&&!row.archived_at&&churnStart<=Number(now())-30*day;
  return {...defaults,...row,
   last_followup_type:latest?.type||'',last_followup_summary:latest?.subject||'',last_followup_at:latest?.occurred_at||null,
   last_updated_at:[row.updated_at,...activities.map(a=>a.created_at),...relatedDates,...orders.map(order=>order.updated_at)].filter(Boolean).sort(dateOrder)[0]||null,
   last_sale_at:salesDates.sort(dateOrder)[0]||null,
   churn:Number(churn),
  };
 }
 function scope(records,q){
  const db=getDb();
  for(const key of ['last_updated_from','last_updated_to'])if(q[key]&&!validBusinessDay(q[key]))fail(422,'INVALID_DATE','Choose a valid date.','请选择有效日期。');
  if(q.last_updated_from&&q.last_updated_to&&q.last_updated_from>q.last_updated_to)fail(422,'INVALID_RANGE','Choose dates in order.','请选择顺序正确的日期。');
  if(q.no_sale_days&&!['never','30','60','90','180','365'].includes(q.no_sale_days))fail(422,'INVALID_FILTER','Choose a valid time without a sale.','请选择有效的未成交时长。');
  const members=q.group_id?db.customerGroupMembers.get(q.group_id):null;
  return records.map(enrich).filter(row=>{
   if(q.pool==='true'?!row.in_pool:row.in_pool&&q.archived!=='true'&&q.archived!=='all')return false;
   if(q.churn==='true'&&!row.churn||q.group_id&&!members?.has(row.public_id))return false;
   if(q.followup_type&&(q.followup_type==='none'?!!row.last_followup_type:q.followup_type!==row.last_followup_type))return false;
   const updated=row.last_updated_at?businessDay(row.last_updated_at):'';
   if(q.last_updated_from&&updated<q.last_updated_from||q.last_updated_to&&(!updated||updated>q.last_updated_to))return false;
   if(q.no_sale_days==='never')return !row.last_sale_at;
   if(q.no_sale_days&&(!row.last_sale_at||Date.parse(row.last_sale_at)>=Number(now())-Number(q.no_sale_days)*day))return false;
   return true;
  });
 }
 function overview(){
  const db=getDb(),customers=db.customers.filter(row=>!row.archived_at);
  const active=customers.filter(row=>!row.in_pool), enriched=active.map(enrich);
  const current=businessDay().slice(0,7),previousDate=new Date(current+'-01T00:00:00Z');
  previousDate.setUTCMonth(previousDate.getUTCMonth()-1);
  const previous=previousDate.toISOString().slice(0,7);
  const inMonth=(date,month)=>date&&businessDay(date).startsWith(month);
  const count=fn=>{const a=fn(current),b=fn(previous);return{current:a,previous:b,direction:a>b?'up':a<b?'down':'flat'};};
  const ids=new Set(customers.map(row=>row.public_id));
  return result({
   new_customers:count(month=>customers.filter(row=>inMonth(row.created_at,month)).length),
   followups:count(month=>db.activities.filter(row=>ids.has(row.customer_id)&&!row.archived_at&&inMonth(row.occurred_at,month)).length),
   won_customers:count(month=>customers.filter(row=>sales(row).some(date=>inMonth(date,month))).length),
   stage_counts:Object.fromEntries(stages.map(stage=>[stage,active.filter(row=>row.customer_stage===stage).length])),
   churn_count:enriched.filter(row=>row.churn).length,pool_count:customers.length-active.length,
  });
 }
 function groupRow(group){
  const db=getDb(),members=db.customerGroupMembers.get(group.id);
  const counts=db.customers.filter(row=>!row.archived_at&&!row.in_pool&&members?.has(row.public_id)).length;
  return {...group,name:group.label?text(...group.label):group.name,customer_count:counts};
 }
 function batch(input,action,items,fn){
  if(!items.includes(action)||!Array.isArray(input.records)||input.records.length<1||input.records.length>5)fail(422,'INVALID_BULK','Select between 1 and 5 customers per operation.','每步请选择 1 至 5 个客户。');
  return result(input.records.map(record=>{
   try{
    const row=found(getDb().customers,record.id);version(row,record);
    if(row.archived_at)fail(409,'ARCHIVED_RECORD','Restore the archived customer before editing.','请先恢复已归档的客户。');
    const data=fn(row);
    return{id:row.public_id,ok:true,data};
   }catch(error){return{id:record?.id,ok:false,error:{code:error.code,message:error.message}};}
  }));
 }
 function pool(input){
  const action=input.action;
  return batch(input,action,['return','claim'],row=>{
   if(Boolean(row.in_pool)===(action==='return'))fail(409,'POOL_CONFLICT','This customer’s public pool status changed. Reload before retrying.','此客户的公海状态已变更，请刷新后重试。');
   row.in_pool=Number(action==='return');
   const time=instant();
   row.pool_entered_at=row.in_pool?time:null;
   if(!row.in_pool){
    row.owner_id='owner';
    getDb().customerPoolClaims.set(row.public_id,time);
   }
   row.version++;
   row.updated_at=time;
   audit(action==='return'?'customer.pool_returned':'customer.pool_claimed','customers',row);
   return enrich(row);
  });
 }
 function groupNames(row){
  const db=getDb();
  return db.customerGroups.filter(group=>db.customerGroupMembers.get(group.id)?.has(row.public_id)).map(group=>groupRow(group).name).join(', ');
 }
 function groups(method,key,extra,input){
  const db=getDb(),group=key?found(db.customerGroups,key):null;
  if(!group&&method==='GET')return result(db.customerGroups.map(groupRow));
  if(group&&extra==='members'&&method==='POST'){
   return batch(input,input.action,['add','remove'],row=>{
    const members=db.customerGroupMembers.get(group.id);
    const alreadyMember=members.has(row.public_id);
    const shouldBeMember=input.action==='add';
    if(alreadyMember!==shouldBeMember){
     if(shouldBeMember)members.add(row.public_id);else members.delete(row.public_id);
     row.version++;row.updated_at=instant();
    }
    return enrich(row);
   });
  }
  if(group&&method==='DELETE'){
   version(group,input);db.customerGroups=db.customerGroups.filter(item=>item!==group);
   db.customerGroupMembers.delete(group.id);
   return result({id:group.id,deleted:true});
  }
  if(group?method==='PATCH':method==='POST'){
   const name=String(input.name??'').trim();
   if(!name||name.length>120)fail(422,'VALIDATION_ERROR','Enter a group name up to 120 characters.','请输入不超过 120 个字符的分组名称。');
   if(db.customerGroups.some(item=>item!==group&&groupRow(item).name.toLowerCase()===name.toLowerCase()))fail(409,'DUPLICATE_GROUP','A group with this name is already in use.','此分组名称已存在。');
   if(group){version(group,input);Object.assign(group,{name,label:null,version:group.version+1,updated_at:instant()});return result(groupRow(group));}
   const created={...base(id('GROUP')),name};
   db.customerGroups.push(created);db.customerGroupMembers.set(created.id,new Set());
   return result(groupRow(created));
  }
  fail(404,'DEMO_ROUTE_NOT_FOUND','This group operation is unavailable.','演示模式不支持此分组操作。');
 }
 return {seed,writes,scope,enrich,overview,pool,groups,groupNames,defaults};
}
`;
