// Browser source is emitted verbatim, including when the Worker bundle is minified.
export const ORDER_QUEUE_CLIENT = String.raw`
function createOrderQueue({text, esc, icon, money, date, href, dateShortcuts,fieldLabel,statusName,countryLabel=value=>esc(value||'—'),countryChoices=(values,selected)=>[...new Set([...values,...(selected?[selected]:[])])].map(value=>[value,value])}) {
  const filters = ['q', 'source_id', 'currency', 'country', 'from', 'to', 'fulfillment_status'];
  const stages = [
    ['all','All orders','全部订单'],
    ['pending','Awaiting payment','待付款'],
    ['paid','Payment received','已收款'],
    ['open','To fulfill','待履约'],
    ['fulfilled','Fulfilled','已履约'],
  ];
  const deliveryStages = [
    ['all','All fulfillment records','全部履约记录'],
    ['awaiting','Awaiting fulfillment','待履约'],
    ['partial','Partially fulfilled','部分履约'],
    ['fulfilled','Fulfilled','已履约'],
  ];
  const statusLabels = {
    pending:['Awaiting payment','待付款'], paid:['Paid','已付款'], fulfilled:['Fulfilled','已履约'],
    cancelled:['Cancelled','已取消'], refunded:['Refunded','已退款'], partially_refunded:['Partially refunded','部分退款'],
    partial:['Partially fulfilled','部分履约'], unfulfilled:['Unfulfilled','未履约'], failed:['Failed','失败'],
  };
  const currencies = ['USD','EUR','CNY','JPY','GBP','SGD','AUD','CAD','CHF','HKD','KRW'];
  const word = key => Object.hasOwn(statusLabels,key) ? text(...statusLabels[key]) : statusName(key);
  const delivery = p => p.get('view') === 'delivery';
  const stageOptions = p => delivery(p) ? deliveryStages : stages;
  const stage = p => stageOptions(p).some(([key]) => key === p.get('stage')) ? p.get('stage') : 'all';
  const title = p => delivery(p) ? text('Fulfillment queue','履约工作队列') : text('All orders','全部订单');
  function scope(p, changes={}) {
    const n = new URLSearchParams(delivery(p) ? {view:'delivery',queue:'fulfillment'} : {view:'trade',queue:'orders'});
    for (const k of [...filters,'stage','page','order_id']) if(p.get(k)) n.set(k,p.get(k));
    for (const [k,v] of Object.entries(changes)) if(v) n.set(k,String(v)); else n.delete(k);
    return n;
  }
  const pageOf = p => Math.min(100000,Math.max(1,Math.floor(Number(p.get('page')))||1));
  function query(p) {
    const q = new URLSearchParams({entity:'orders',order_queue:'1',limit:'15',page:String(pageOf(p))});
    for(const k of filters) if(p.get(k)) q.set(k,p.get(k));
    const active = stage(p);
    if(active==='awaiting'){q.set('queue_fulfillment','open');q.set('fulfillment_status','unfulfilled');}
    if(active==='partial') q.set('fulfillment_status','partial');
    if(active==='paid') q.set('metric','paid');
    if(active==='pending') q.set('status','pending');
    if(active==='open'||active==='fulfilled') q.set('queue_fulfillment',active);
    return q;
  }
  function submit(form,p) {
    const input = new FormData(form), next=scope(p,{page:null,order_id:null});
    for(const k of filters) {
      const val=String(input.get(k)||'').trim();
      if(val) next.set(k,val); else next.delete(k);
    }
    return next;
  }
  const link = (p,changes,label,cls='') => '<a class="'+cls+'" href="'+esc(href(scope(p,changes)))+'">'+label+'</a>';
  const sourceName = (row,sources) => sources.find(s=>String(s.id||s.public_id)===String(row.source_id))?.name || row.source_name || row.source_id || '—';
  function tag(key) {
    const tone=['paid','fulfilled'].includes(key)?'green':['pending','partial'].includes(key)?'amber':['refunded','partially_refunded','cancelled','failed'].includes(key)?'red':'gray';
    return '<span class="order-status order-status-'+tone+'">'+esc(word(key))+'</span>';
  }
  function currency(row,field) {
    const amount=row[field+'_exact']??row[field];
    if(amount===null||amount===undefined||!row.currency) return '—';
    const formatted=money(amount,row.currency);
    return esc(formatted)+(formatted.includes(row.currency)?'':' <small>'+esc(row.currency)+'</small>');
  }
  function toolbar(p,sources,countries) {
    const active=stage(p);
    const tabs='<nav class="order-stages" aria-label="'+esc(title(p))+'">'+stageOptions(p).map(([id,en,zh])=>'<a href="'+esc(href(scope(p,{stage:id==='all'?null:id,page:null,order_id:null,fulfillment_status:null})))+'" '+(active===id?'aria-current="page"':'')+'>'+esc(text(en,zh))+'</a>').join('')+'</nav>';
    const input=(name,type,label,extra='')=>'<label><span>'+esc(label)+'</span><input name="'+name+'" type="'+type+'" value="'+esc(p.get(name)||'')+'" '+extra+'></label>';
    const select=(key,title,any,opts)=>'<label><span>'+esc(title)+'</span><select name="'+key+'"><option value="">'+esc(any)+'</option>'+opts.map(([val,txt])=>'<option value="'+esc(String(val))+'" '+(p.get(key)===String(val)?'selected':'')+'>'+esc(txt)+'</option>').join('')+'</select></label>';
    const reset=filters.some(k=>p.has(k))?link(p,Object.fromEntries([...filters,'page'].map(k=>[k,null])),esc(text('Reset filters','重置筛选')),'order-reset'):'';
    return tabs+'<form class="order-filters" data-analytics-form="orders">'+
      input('q','search',text('Order number or buyer email','订单号或买家邮箱'),'maxlength="200"')+
      select('source_id',text('Source','来源'),text('All sources','全部来源'),sources.map(s=>[s.id||s.public_id,s.name]))+
      select('country',text('Country / region','国家或地区'),text('All countries and regions','所有国家和地区'),countryChoices(countries,p.get('country')))+
      '<details class="order-more" '+(['from','to','currency','fulfillment_status'].some(k=>p.has(k))?'open':'')+'><summary>'+esc(text('More filters','更多筛选'))+'</summary><div class="order-advanced">'+
      select('currency',text('Currency','币种'),text('All currencies','全部币种'),currencies.map(c=>[c,c]))+
      (!delivery(p)||active==='all'?select('fulfillment_status',text('Fulfillment','履约状态'),text('Any status','全部状态'),['unfulfilled','partial','fulfilled'].map(k=>[k,word(k)])):'')+
      dateShortcuts(p)+input('from','date',text('From','开始日期'))+input('to','date',text('To','结束日期'))+'</div></details>'+
      '<div class="order-filter-actions"><button class="button button-primary" type="submit">'+icon('search')+esc(text('Search','搜索'))+'</button>'+reset+'</div></form>';
  }
  function table(headers, rows) {
    return '<table class="order-table"><thead><tr>'+headers.map(t=>'<th scope="col">'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(cells=>'<tr>'+cells.map((c,i)=>'<td data-col="'+esc(headers[i])+'">'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  }
  const shell=(p,body)=>'<section class="order-queue" data-order-screen="'+(p.has('order_id')?'detail':'list')+'">'+body+'</section>';
  function list(p,sources,response) {
    const n=pageOf(p), total=Number(response.meta?.total||0), size=Number(response.meta?.limit||15), last=Math.max(1,Math.ceil(total/size));
    const rows=response.data||[];
    const commonHeaders=[text('Order','订单'),text('Buyer','买家'),text('Product','商品')];
    const list=table([...commonHeaders,text('Country / region','国家或地区'),...(delivery(p)?[]:[text('Order total','订单金额')]),text('Order status','订单状态'),text('Fulfillment','履约状态'),text('Placed','下单时间')],rows.map(r=>[
      link(p,{order_id:r.id},esc(r.order_number||r.external_id||r.id),'order-record')+'<small>'+esc(sourceName(r,sources))+'</small>',
      esc(r.customer_email||r.customer_external_id||'—'),esc(r.product_label||'—'),countryLabel(r.country),...(delivery(p)?[]:[currency(r,'total_minor')]),tag(r.status),tag(r.fulfillment_status),esc(date(r.source_created_at,true)),
    ]));
    const nav='<nav class="order-pagination" aria-label="'+esc(text('Order pages','订单分页'))+'">'+
      (n>1?link(p,{page:Math.min(last,n-1)},'‹ '+esc(text('Previous','上一页'))):'')+
      '<span>'+esc(text('Page','页码'))+' '+n+' / '+last+'</span>'+
      (n<last?link(p,{page:n+1},esc(text('Next','下一页'))+' ›'):'')+'</nav>';
    return shell(p,toolbar(p,sources,response.meta?.country_options||[])+'<header class="order-results"><strong>'+esc(delivery(p)?text('Fulfillment records','履约记录'):text('Orders','订单'))+'</strong><span>'+esc(text(total+' results','共 '+total+' 笔'))+'</span></header>'+
      (rows.length?list:'<div class="order-empty">'+icon('inbox')+'<strong>'+esc(text('No matching orders','暂无匹配订单'))+'</strong></div>')+nav);
  }
  function detail(p,sources,r) {
    const block=(title,content)=>'<section class="order-detail-section"><h3>'+esc(title)+'</h3>'+content+'</section>';
    const summary=[[text('Order total','订单金额'),currency(r,'total_minor')],[text('Order status','订单状态'),tag(r.status)],[text('Fulfillment','履约状态'),tag(r.fulfillment_status)],[text('Buyer','买家'),esc(r.customer_email||r.customer_external_id||'—')],[text('Source','来源'),esc(sourceName(r,sources))],[text('Placed','下单时间'),esc(date(r.source_created_at,true))]];
    summary.push([text('Country / region','国家或地区'),countryLabel(r.country)]);
    if(delivery(p)&&r.fulfilled_at)summary.push([text('Fulfilled at','履约完成时间'),esc(date(r.fulfilled_at,true))]);
    const items=r.items||[], payments=r.payments||[];
    return shell(p,link(p,{order_id:null},'‹ '+esc(delivery(p)?text('Back to fulfillment queue','返回履约队列'):text('Back to orders','返回订单列表')),'order-back')+'<h2>'+esc(r.order_number||r.external_id||r.id)+'</h2><dl class="order-summary">'+summary.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'+
      block(text('Line items','订单商品'),items.length?table([text('Product','商品'),text('SKU','货号'),text('Quantity','数量'),text('Unit price','单价'),text('Line total','小计')],items.map(i=>[esc(i.title||i.external_id),esc(i.sku||'—'),esc(String(i.quantity)),currency(i,'unit_price_minor'),currency(i,'line_total_minor')])):'<p>'+esc(text('No line items recorded.','暂无商品明细。'))+'</p>')+
      block(text('Payments','付款记录'),payments.length?table([text('Reference','付款编号'),text('Method','付款方式'),text('Status','状态'),text('Amount','金额'),text('Date','日期')],payments.map(pay=>[esc(pay.external_id),esc(pay.method==='bank_transfer'?fieldLabel(pay.method):pay.method||'—'),tag(pay.status),currency(pay,'amount_minor'),esc(date(pay.paid_at||pay.source_created_at,true))])):'<p>'+esc(text('No payments recorded.','暂无付款记录。'))+'</p>'));
  }
  return {scope,query,submit,list,detail,title};
}
`;
