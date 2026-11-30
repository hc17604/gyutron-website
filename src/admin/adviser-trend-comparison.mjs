/** Runs in the admin browser module. The same comparison is used by the chart and its history. */
export const ADVISER_TREND_COMPARISON = String.raw`
const trendFamilies = {
 dashboard: ['orders', 'paid_orders', 'inquiries'],
 orders: ['orders', 'paid_orders', 'payments'],
 delivery: ['fulfilled_orders', 'fulfillment_open', 'orders'],
 enquiries: ['inquiries', 'open_inquiries', 'overdue_inquiries'],
 demand: ['inquiries', 'orders', 'quote_requests'],
 product: ['product_views', 'cart_additions', 'quote_requests'],
 audience: ['visitors', 'sessions', 'page_views'],
 exposure: ['impressions', 'clicks'],
 search: ['search_impressions', 'search_clicks'],
 ads: ['ad_impressions', 'ad_clicks'],
 receipts: ['paid_order_value', 'payment_net'],
 team: ['tasks_open', 'tasks_done', 'activities']
};
const preferredTrendFamilies = {
 overview:['orders','enquiries','demand'], map:['dashboard','demand','exposure','audience','orders'], trade:['orders','receipts'],
 market:['demand'], delivery:['delivery'], shop:['product','audience','demand'], products:['product','demand'],
 ai:['product'], team:['team'], visitors:['audience'], traffic:['exposure','audience'], advertising:['ads'], keywords:['search']
};
const trendTitles={
 dashboard:['Orders and enquiries','订单与询盘'],orders:['Order activity','订单动态'],delivery:['Order fulfilment','订单履约'],
 enquiries:['Enquiry activity','询盘动态'],demand:['Demand and orders','询盘与成交'],product:['Product engagement','产品互动'],
 audience:['Site traffic','网站访问'],exposure:['Impressions and clicks','曝光与点击'],search:['Search traffic','搜索流量'],
 ads:['Ad impressions and clicks','广告曝光与点击'],receipts:['Order value and net payments','订单金额与收款净额'],team:['Team activity','团队动态']
};
function trendObservation(chart){
 if(chart?.kind!=='line')return null;
 const self=chart.series?.find(series=>series.key==='self');
 if(!self)return null;
 const buckets=new Map(),sourceIds=new Set();
 let metric='';
 for(const point of self.points||[]){
  const range=String(point.x||'').match(/^(\d{4}-\d{2}-\d{2})(?:\s*[–—]\s*(\d{4}-\d{2}-\d{2}))?$/);
  const from=point.drill?.bucket_from||range?.[1],to=point.drill?.bucket_to||range?.[2]||from;
  if(!from||!to||from>to||buckets.has(from))return null;
  if(point.drill?.metric){
   if(metric&&metric!==point.drill.metric)return null;
   metric=point.drill.metric;
  }
  if(point.drill?.source_id)sourceIds.add(point.drill.source_id);
  buckets.set(from,{from,to,point});
 }
 if(!metric||!Array.from(buckets.values()).some(({point})=>point.value_exact!=null))return null;
 return {chart,self,metric,buckets,sourceIds};
}
function compatibleTrendDates(axis,buckets){
 const multiDay=rows=>Array.from(rows.values()).some(bucket=>bucket.from!==bucket.to);
 if(multiDay(axis)!==multiDay(buckets))return false;
 const intervals=new Map(axis);
 let overlap=false;
 for(const [from,bucket] of buckets){
  const existing=intervals.get(from);
  if(existing&&existing.to!==bucket.to)return false;
  if(existing)overlap=true;
  intervals.set(from,bucket);
 }
 if(!overlap)return false;
 const sorted=Array.from(intervals.values()).sort((a,b)=>a.from.localeCompare(b.from));
 return sorted.every((bucket,i)=>!i||sorted[i-1].to<bucket.from);
}
export function compareAdviserTrends(primary,charts=[],metrics=[],view=''){
 if(primary?.kind!=='line'||primary.series?.some(series=>series.key!=='self'&&series.points?.some(point=>point.value_exact!=null)))return primary;
 const base=trendObservation(primary);
 if(!base||(['minor','money'].includes(primary.unit)&&!primary.currency))return primary;
 const candidates=charts.filter(chart=>chart!==primary&&chart.unit===primary.unit&&(chart.currency||'')===(primary.currency||'')).map(trendObservation).filter(Boolean);
 const families=[...new Set([...(preferredTrendFamilies[view]||[]),...Object.keys(trendFamilies)])];
 for(const name of families){
  const family=trendFamilies[name];
  if(!family.includes(base.metric))continue;
  const joined=[base],axis=new Map(base.buckets);
  for(const key of family){
   if(key===base.metric)continue;
   const match=candidates.find(item=>item.metric===key&&
    (!base.sourceIds.size||!item.sourceIds.size||[...base.sourceIds].every(source=>item.sourceIds.has(source))&&base.sourceIds.size===item.sourceIds.size)&&compatibleTrendDates(axis,item.buckets));
   if(!match)continue;
   joined.push(match);
   for(const [from,bucket] of match.buckets)if(!axis.has(from))axis.set(from,bucket);
  }
  if(joined.length===1)continue;
  const periods=Array.from(axis.values()).sort((a,b)=>a.from.localeCompare(b.from));
  const [en,zh]=name==='dashboard'&&!joined.some(item=>item.metric==='inquiries')?trendTitles.orders:trendTitles[name];
  return {...primary,title:{en,zh},series:joined.map((item,index)=>({
   ...item.self,key:index?'metric:'+item.metric:'self',metricKey:item.metric,colorSlot:family.indexOf(item.metric),
   label:metrics.find(metric=>metric.key===item.metric&&(!item.chart.currency||metric.currency===item.chart.currency))?.label||item.chart.title,
   points:periods.map(({from,to})=>{
    const x=from===to?from:from+' – '+to,point=item.buckets.get(from)?.point;
    return point?{...point,x,bucket_from:from,bucket_to:to}:{x,bucket_from:from,bucket_to:to,value_exact:null};
   })
  }))};
 }
 return primary;
}
`;
