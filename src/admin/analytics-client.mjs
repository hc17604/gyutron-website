/** Independent, abortable Data Adviser workspace. Browser runtime is emitted as plain module source. */
import {ADVISER_TREND_COMPARISON} from './adviser-trend-comparison.mjs';
import {ORDER_QUEUE_CLIENT} from './order-queue.mjs';
export const ANALYTICS_CLIENT = String.raw`
import {ANALYTICS_GROUPS,ANALYTICS_NAVIGATION_VIEWS,ANALYTICS_VIEWS,analyticsView} from '/admin/assets/analytics-views.js';
import {createAnalyticsCharts} from '/admin/assets/analytics-charts.js';
import {createWorkbench} from '/admin/assets/workbench.js';

${ORDER_QUEUE_CLIENT}
${ADVISER_TREND_COMPARISON}

export function createAnalyticsController(deps){
 const {state,page,api,esc,heading,navigate,money,date,toast,confirmAction}=deps;
 let overviewHost=null;
 const activeWorkspace=()=>overviewHost?state.tab==='overview'&&page.contains(overviewHost):state.tab==='analytics';
 const ui=createWorkbench(deps),{icon,field,statusLabel:statusName}=ui;
 const text=(en,zh)=>state.lang==='zh'?zh:en;
 const label=value=>typeof value==='object'&&value?value[state.lang]||value.en||value.zh||'':String(value??'');
 const locale=()=>state.lang==='zh'?'zh-CN':'en-GB';
 const reviewKey='gyutron.analytics.product-review.v1.'+String(state.principal?.id||'owner');
 let reviewStorageAvailable=true;const reviews=new Map();if(!state.testMode){try{const stored=JSON.parse(localStorage.getItem(reviewKey)||'{}');for(const [key,value] of Object.entries(stored))if(['reviewed','hidden'].includes(value)&&key.length<=300)reviews.set(key,value);}catch{reviewStorageAvailable=false;}}
 const safeKeys=['view','from','to','source_id','currency','country','product','keyword','channel','device','industry','compare','metrics','mode','period','locale','event_type','exclude_tests','group_by','owner_id','chart','profile_email','chart_view','shop_view','shop_peers'];
 const drillKeys=['view','metric','from','to','source_id','currency','country','product','keyword','channel','device','industry','compare','bucket_from','bucket_to','series','entity','status','fulfillment_status','q','page','limit','locale','event_type','exclude_tests','group_by','owner_id','profile_email'];
 let chartFocusIntent=null,chartFocusRestoration=null,chartViewIntent=null,chartViewRestoration=null,loadedParams=null,loadedContext='',metricClearUndo=null,metricChosenOrder=null;
 let trafficChannelRecords=[],trafficChannelColumns=[],trafficTrend=null,trafficSequence=0,trafficCharts=null,dateSelection=null;
 let generation=0,recordRequest=0,controller=null,externalSignal=null,externalAbort=null,params=new URLSearchParams(),packet=null,catalog=[],sources=[],busy=false,dirty=false,destroyed=false,importDraft={csv:'',source_id:'',preview:null},recordRows=[];
 const charts=createAnalyticsCharts({loadRuntime:deps.loadChartsRuntime,lang:()=>state.lang,money,date,onDrill:drill,onError:error=>{if(!controller?.signal.aborted&&activeWorkspace())toast(text('The chart could not be displayed. Exact values remain available in the data table.','图表暂时无法显示，可在数据表中查看精确值。'));}});
 const current=seq=>!destroyed&&seq===generation&&activeWorkspace()&&!controller?.signal.aborted;
 const valueAttr=value=>esc(String(value??''));
 const view=()=>analyticsView(params.get('view')||'overview');
 const detailFirstViews=new Set(['team','visitors','market','products','keywords','traffic','profiles']);
 const action=(title,name,extra='',primary=false,disabled=false,glyph='')=>'<button type="button" class="button'+(primary?' button-primary':'')+'" data-analytics-action="'+name+'" '+extra+(disabled?' disabled':'')+'>'+(glyph?icon(glyph):'')+'<span>'+esc(title)+'</span></button>';
 const href=(next,overrides={})=>{const target=new URLSearchParams(next);for(const [key,value] of Object.entries(overrides)){if(value===null||value==='')target.delete(key);else target.set(key,String(value));}return deps.workspaceHash?.('analytics',target)||'#analytics'+(target.size?'?'+target:'');};
 const canImport=()=>['owner','manager'].includes(state.principal?.role);
 const canExport=()=>typeof deps.can==='function'?deps.can('export'):canImport();
 const orderQueue=createOrderQueue({text,esc,icon,money,date,href,dateShortcuts:ui.dateShortcuts,fieldLabel:ui.fieldLabel,statusName,countryLabel:deps.countryLabel,countryChoices:deps.countryChoices});
 const isOrderQueue=()=>view().key==='trade'&&params.get('queue')==='orders'||view().key==='delivery'&&params.get('queue')==='fulfillment';
 const request=(path,options={})=>api('operations/'+path,{...options,signal:options.signal||controller?.signal});
 function businessToday(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:state.timezone||'Asia/Singapore',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}catch{return new Date().toISOString().slice(0,10);}}
 function shiftDay(day,count){const instant=Date.parse(day+'T12:00:00Z');return Number.isFinite(instant)?new Date(instant+count*86400000).toISOString().slice(0,10):day;}
 function scopedParams(input=params){const out=new URLSearchParams();for(const key of safeKeys)if(input.get(key))out.set(key,input.get(key));if(!out.has('view'))out.set('view','overview');return out;}
 function viewParams(key){const next=scopedParams();next.set('view',key);for(const field of ['metrics','mode','chart','chart_view','shop_view','shop_peers','page','limit','drill','metric','import','entity','record','bucket_from','bucket_to','status','fulfillment_status'])next.delete(field);const allowed={shop:['device'],trade:['country'],delivery:['country'],team:[],visitors:['device','country','keyword'],market:['country','industry'],products:['product'],keywords:['keyword'],traffic:['channel','device'],profiles:['country','industry','device'],ai:['channel'],advertising:['channel','keyword'],map:['country','product','keyword','channel','device','industry']}[key]||[];for(const field of ['country','product','keyword','channel','device','industry'])if(!allowed.includes(field))next.delete(field);if(key!=='team')next.delete('owner_id');if(key!=='profiles')next.delete('profile_email');if(key==='team'){next.delete('source_id');next.delete('currency');}return next;}
 function query(input=params){const out=scopedParams(input);out.delete('mode');out.delete('period');out.delete('chart');out.delete('chart_view');out.delete('shop_view');out.delete('shop_peers');for(const key of ['page','limit'])if(input.get(key))out.set(key,input.get(key));return out;}
 function drillParams(input={}){const next=scopedParams();for(const key of drillKeys)if(input[key]!==undefined&&input[key]!==null&&input[key]!=='')next.set(key,String(input[key]));next.set('drill','1');next.delete('page');return next;}
 function number(value){try{return new Intl.NumberFormat(locale()).format(BigInt(String(value)));}catch{return String(value??'—');}}
 function decimal(value,max=2,multiplier=1n){
  const match=String(value??'').match(/^(-?)(\d+)(?:\.(\d+))?$/);if(!match)return '—';
  const fraction=match[3]||'',scale=10n**BigInt(fraction.length),precision=10n**BigInt(max);let raw=(BigInt(match[2])*scale+BigInt(fraction||'0'))*multiplier;
  raw=(raw*precision+scale/2n)/scale;const whole=raw/precision,tail=(raw%precision).toString().padStart(max,'0').replace(/0+$/,'');
  const separator=new Intl.NumberFormat(locale()).formatToParts(1.1).find(part=>part.type==='decimal')?.value||'.';return (match[1]&&raw?'-':'')+number(whole)+(tail?separator+tail:'');
 }
 function format(value,unit='count',currency){if(value===null||value===undefined||value==='')return '—';if(unit==='minor'||unit==='money')return currency?money(value,currency):text('Currency required','需指定币种');if(unit==='ratio')return decimal(value,2,100n)+'%';if(unit==='percent')return decimal(value,2)+'%';if(unit==='hours')return decimal(value,2)+text(' h',' 小时');if(unit==='seconds')return decimal(value,2)+text(' s',' 秒');if(/^-?\d+$/.test(String(value)))return number(value);return decimal(value,2);}
 function percentCoordinate(value){const match=String(value??'').match(/^(-?)(\d+)(?:\.(\d+))?$/);if(!match)return value;const fraction=match[3]||'',digits=BigInt(match[2]+fraction)*100n,scale=10n**BigInt(fraction.length);return match[1]+(digits/scale).toString()+(fraction.length?'.'+(digits%scale).toString().padStart(fraction.length,'0'):'');}
 function metricName(metric){return label(metric?.label)||metric?.key||'—';}
 function deviceName(value){const names={desktop:['Desktop','桌面端'],mobile:['Mobile','移动端'],tablet:['Tablet','平板']};return Object.hasOwn(names,value)?text(...names[value]):String(value??'—');}
 function channelName(value){
  const names={organic_search:['Organic search','自然搜索'],paid_search:['Paid search','付费搜索'],direct:['Direct','直接访问']};
  return Object.hasOwn(names,value)?text(...names[value]):String(value??'—');
 }
 function isChannelChart(chart){return chart?.dimension==='channel'||['enquiry-acquisition','channel-distribution'].includes(chart?.id)||/-channel(?:-[A-Z]{3})?$/.test(chart?.id||'');}
 function isDeviceChart(chart){return chart?.dimension==='device'||chart?.id==='device-distribution'||/-device(?:-[A-Z]{3})?$/.test(chart?.id||'');}
 function pointLabel(point,chart){
  const supplied=label(point.label);if(supplied)return supplied;
  const raw=String(point.x??point.key??'');
  if(chart?.id==='order-status')return raw.split(' / ').map(statusName).join(' / ');
  if(isDeviceChart(chart))return deviceName(raw);
  if(isChannelChart(chart))return channelName(raw);
  if(chart?.id==='customer-data-completeness'){const names={email_recorded:['Email recorded','已记录邮箱'],email_missing:['Email not recorded','未记录邮箱']};if(Object.hasOwn(names,raw))return text(...names[raw]);}
  return raw;
 }
 function chartTitle(chart){const title=label(chart.title);return state.lang==='zh'&&isDeviceChart(chart)?title.replace(/([·]\s*)device$/,'$1设备'):title;}
 function columnName(column){const title=label(column.label);return column.key==='device'||!title||title===column.key||title===column.key.replaceAll('_',' ')?ui.fieldLabel(column.key):title;}
 function reasonText(metric){const reasons={team_scope:['Workspace activity does not carry this trading or acquisition dimension.','工作区任务与活动未采集所选交易或来源维度。'],observation_scope:['Aggregate observations do not collect this record-level dimension.','聚合观测未采集所选记录级维度。'],source_required:['Choose one aggregate source, or import measured observations.','请选择单个汇总来源，或导入实际观测数据。'],currency_required:['Choose a currency for these monetary observations.','请为金额观测选择币种。'],ad_scope_missing:['Import clicks and impressions for the same campaign scope.','请导入同一广告范围内的点击与曝光。'],domain_scope:['This dimension is not collected on trading records.','交易记录未采集此维度。'],no_currency_records:['No paid monetary records exist in this scope.','当前范围没有已付款金额记录。'],event_dimension_missing:['Anonymous product events do not include this dimension.','匿名产品事件不含此维度。'],native_scope:['Enquiries do not cover the selected source or dimension.','询盘未覆盖所选来源或维度。'],timestamps_missing:['Payment and fulfilment timestamps are required.','需要付款与履约时间记录。'],commerce_scope:['Trading records do not cover this source or dimension.','交易记录未覆盖此来源或维度。'],profile_scope:['Customer records do not include this dimension.','客户记录不含此维度。'],role_scope:['Team totals require a manager role.','团队总量需要经理或管理员权限。'],not_collected:['No observations cover the selected scope.','所选范围暂无观测数据。'],requires_source:['Connect the required aggregate data source.','请连接所需的汇总数据来源。'],not_applicable:['This indicator is not applicable to the selected scope.','此指标不适用于所选范围。'],non_additive:['Use an observation covering the exact period; daily unique visitors cannot be summed.','需有完整覆盖所选周期的观测，不能累加每日独立访客。']};const value=reasons[metric?.reason_code||metric?.status];return value?text(...value):label(metric?.reason)||text('Not collected for this scope.','此范围尚未采集。');}
 function panel(title,body,actions='',description=''){return '<section class="analytics-panel"><div class="analytics-panel-header"><div><h2>'+esc(title)+'</h2>'+(description?'<p>'+esc(description)+'</p>':'')+'</div>'+(actions?'<div class="analytics-panel-actions">'+actions+'</div>':'')+'</div>'+body+'</section>';}
 function empty(title,description='',actions=''){return '<div class="analytics-empty">'+icon('analytics')+'<h3>'+esc(title)+'</h3><p>'+esc(description)+'</p>'+actions+'</div>';}
 function download(path,title,filename='',compactTitle=''){
  if(path.startsWith('adviser/export.csv?'))path+='&language='+encodeURIComponent(state.lang);
  const label=compactTitle?' aria-label="'+valueAttr(title)+'" title="'+valueAttr(title)+'"':'';
  const copy=compactTitle?'<span class="analytics-export-label">'+esc(title)+'</span><span class="analytics-export-short" aria-hidden="true">'+esc(compactTitle)+'</span>':esc(title);
  if(state.testMode)return '<button class="button" type="button" data-demo-action="export" data-demo-path="'+valueAttr('operations/'+path)+'"'+label+'>'+icon('download')+copy+'</button>';
  return '<a class="button" href="/admin/api/operations/'+valueAttr(path)+'"'+(filename?' download="'+valueAttr(filename)+'"':'')+label+'>'+icon('download')+copy+'</a>';
 }
 function navigation(){const active=view(),groups=ANALYTICS_GROUPS.map(group=>'<section class="analytics-nav-group" data-analytics-group="'+group.id+'"><h3>'+esc(label(group))+'</h3>'+ANALYTICS_NAVIGATION_VIEWS.filter(item=>item.group===group.id).map(item=>'<a data-analytics-nav-view="'+item.key+'" title="'+valueAttr(label(item))+'" href="'+valueAttr(href(viewParams(item.key)))+'"'+(item.key===active.key?' aria-current="page"':'')+'><span>'+esc(label(item))+'</span></a>').join('')+'</section>').join('');return '<aside class="analytics-navigation"><h2>'+esc(text('Data Adviser','数据参谋'))+'</h2><div class="analytics-mobile-navigation"><label for="analytics-view-select">'+esc(text('Analysis workspace','分析工作区'))+'</label><select id="analytics-view-select" data-analytics-view>'+ANALYTICS_GROUPS.map(group=>'<optgroup data-analytics-option-group="'+group.id+'" label="'+valueAttr(label(group))+'">'+ANALYTICS_NAVIGATION_VIEWS.filter(item=>item.group===group.id).map(item=>'<option value="'+item.key+'"'+(item.key===active.key?' selected':'')+'>'+esc(label(item))+'</option>').join('')+'</optgroup>').join('')+'<optgroup data-order-options label="'+valueAttr(text('Order management','订单管理'))+'"><option value="orders">'+esc(text('All orders','全部订单'))+'</option><option value="fulfillment">'+esc(text('Fulfillment queue','履约工作队列'))+'</option></optgroup></select></div><nav class="analytics-nav-groups" aria-label="'+valueAttr(text('Data Adviser sections','数据参谋栏目'))+'">'+groups+'</nav></aside>';}
 let navigationView=null,navigationObserver=null,observedNavigation=null,navigationHeight=0;
 function watchNavigation(scroll){if(scroll===observedNavigation&&navigationObserver)return;navigationObserver?.disconnect();navigationObserver=null;observedNavigation=scroll;navigationHeight=scroll?.clientHeight||0;if(scroll&&typeof globalThis.ResizeObserver==='function'){navigationObserver=new globalThis.ResizeObserver(()=>{if(scroll!==observedNavigation)return;const height=scroll.clientHeight;if(height>0&&height!==navigationHeight){navigationHeight=height;revealActiveNavigation();}});navigationObserver.observe(scroll);}}
 function revealActiveNavigation(){const scroll=page.querySelector('.analytics-nav-groups'),active=page.querySelector('[data-analytics-nav-view="'+view().key+'"]');if(!scroll||!active||!(scroll.clientHeight>0)||typeof active.getBoundingClientRect!=='function'||typeof scroll.getBoundingClientRect!=='function')return;const bounds=scroll.getBoundingClientRect(),item=active.getBoundingClientRect(),padding=8;let delta=0;if(item.top<bounds.top+padding)delta=item.top-bounds.top-padding;else if(item.bottom>bounds.bottom-padding)delta=item.bottom-bounds.bottom+padding;if(delta)scroll.scrollTop=Math.max(0,Math.min(Math.max(0,scroll.scrollHeight-scroll.clientHeight),scroll.scrollTop+delta));}
 function syncNavigation(){const nav=page.querySelector('.analytics-navigation');if(!nav)return;const active=view(),changed=navigationView!==active.key||nav.dataset.language!==state.lang,setText=(element,value)=>{if(element&&element.textContent!==value)element.textContent=value;};setText(nav.querySelector('h2'),text('Data Adviser','数据参谋'));setText(nav.querySelector('.analytics-mobile-navigation label'),text('Analysis workspace','分析工作区'));nav.querySelector('.analytics-nav-groups')?.setAttribute('aria-label',text('Data Adviser sections','数据参谋栏目'));for(const group of ANALYTICS_GROUPS){setText(nav.querySelector('[data-analytics-group="'+group.id+'"] h3'),label(group));nav.querySelector('[data-analytics-option-group="'+group.id+'"]')?.setAttribute('label',label(group));}for(const item of ANALYTICS_NAVIGATION_VIEWS){const link=nav.querySelector('[data-analytics-nav-view="'+item.key+'"]');if(link){link.setAttribute('href',href(viewParams(item.key)));link.setAttribute('title',label(item));if(item.key===active.key)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');setText(link.querySelector('span'),label(item));}setText(nav.querySelector('option[value="'+item.key+'"]'),label(item));}const select=nav.querySelector('[data-analytics-view]');if(select){select.value=isOrderQueue()?params.get('queue'):active.key==='map'?'overview':active.key;select.querySelector?.('[data-order-options]')?.setAttribute('label',text('Order management','订单管理'));setText(select.querySelector?.('option[value="orders"]'),text('All orders','全部订单'));setText(select.querySelector?.('option[value="fulfillment"]'),text('Fulfillment queue','履约工作队列'));}navigationView=active.key;nav.dataset.language=state.lang;watchNavigation(nav.querySelector('.analytics-nav-groups'));if(changed)revealActiveNavigation();}
 function chrome(body,actions=''){
  const active=view(),content=page.querySelector('.analytics-workspace .analytics-content');
  if(overviewHost){
   overviewHost.innerHTML='<div class="analytics-content" data-analytics-page-view="map" data-overview-analytics><header class="overview-adviser-heading"><h2 id="overview-adviser-title">'+icon('analytics')+esc(text('Performance','经营表现'))+'</h2><div class="heading-actions">'+definitionEntry()+pageActions()+'</div></header>'+body+'</div>';
   return;
  }
  const html=heading(isOrderQueue()?orderQueue.title(params):label(active),['guide','dictionary'].includes(active.key)?active.description[state.lang==='zh'?1:0]:'',actions)+body;
  if(content&&page.querySelector('.analytics-navigation')){
   content.dataset.analyticsPageView=active.key;
   content.innerHTML=html;
  }else{
   page.innerHTML='<div class="analytics-workspace">'+navigation()+'<div class="analytics-content" data-analytics-page-view="'+valueAttr(active.key)+'">'+html+'</div></div>';
  }
  syncNavigation();
 }

 function selectedChart(){
  let items=packet?.charts||[];
  if(view().key==='map'){
   const eligible=(packet?.metrics||[]).flatMap(metric=>items.filter(chart=>dashboardChartMatchesMetric(chart,metric)));
   items=[...new Set(eligible)];
  }
  const chosen=items.find(chart=>chart.id===params.get('chart'));
  if(chosen)return chosen;
  for(const metric of packet?.metrics||[]){
   const trend=items.find(chart=>chart.kind==='line'&&dashboardChartMatchesMetric(chart,metric));
   if(trend)return trend;
  }
  return items.find(chart=>chart.kind==='line')||items[0];
 }
 function chartView(){return params.get('chart_view')==='table'?'table':'chart';}
 function chartViewControls(){
  const shop=view().key==='shop',modes=[['chart',text('Graph','图形'),'analytics'],['table',text('History list','历史列表'),'file-text']];
  return '<div class="analytics-chart-view-controls" role="group" aria-label="'+valueAttr(text('Primary chart view','主图视图'))+'">'+modes.map(([key,title,symbol])=>{
   const label=shop?icon(symbol)+'<span>'+esc(title)+'</span>':esc(title),tip=shop?' title="'+valueAttr(title)+'"':'';
   return '<button type="button" class="button" data-analytics-action="chart-view" data-chart-view="'+key+'"'+tip+' aria-pressed="'+String(chartView()===key)+'">'+label+'</button>';
  }).join('')+'</div>';
 }
 function exportSelection(){const chart=selectedChart(),point=chart?.series?.flatMap(series=>series.points||[]).find(point=>point.drill?.metric),selected=(packet?.metrics||[]).find(metric=>metric.key===point?.drill?.metric&&(!chart.currency||metric.currency===chart.currency)&&metric.value_exact!==null)||(packet?.metrics||[]).find(metric=>metric.value_exact!==null&&metric.status==='available');if(!selected)return null;const scope=drillParams({...selected.drill,metric:selected.key,...(selected.currency?{currency:selected.currency}:{})});scope.delete('drill');scope.delete('chart');scope.delete('chart_view');scope.delete('shop_view');scope.delete('shop_peers');scope.delete('period');scope.delete('mode');scope.delete('bucket_from');scope.delete('bucket_to');return {metric:selected,scope};}
 function primaryChartPicker(){if(['map','ai','guide','dictionary'].includes(view().key))return '';const primary=selectedChart();return primary?'<label class="analytics-chart-picker analytics-heading-chart-picker"><span>'+esc(text('Chart indicator','图表指标'))+'</span><select data-analytics-chart aria-label="'+valueAttr(text('Chart indicator','图表指标'))+'">'+(packet.charts||[]).map(chart=>option(chart.id,chartTitle(chart),primary.id)).join('')+'</select></label>'+chartViewControls():'';}
 function pageActions(){
  const key=view().key;
  if(['guide','dictionary'].includes(key))return '';
  const selected=exportSelection();
  const chartActions=detailFirstViews.has(key)?(selectedChart()?action(text('View trends','查看趋势'),'view-trends','aria-controls="analytics-detail-trends-title"',false,false,'analytics'):''):['shop','map'].includes(key)?'':primaryChartPicker()+definitionEntry();
  const orderEntry=['trade','delivery'].includes(key)?'<a class="button" href="'+valueAttr(href(orderQueue.scope(params)))+'">'+icon(key==='delivery'?'tasks':'inbox')+esc(orderQueue.title(params))+'</a>':'';
  return orderEntry+chartActions+(key!=='map'&&canExport()&&selected?download('adviser/export.csv?'+selected.scope,text('Export ','导出')+metricName(selected.metric),'',text('Export','导出')):'')+(canImport()?action(text('Import metrics','导入指标'),'import','',false,false,'upload'):'');
 }
 function mapScopeNotice(){return '<div class="analytics-map-notice" role="note">'+icon('circle-help')+'<span>'+esc(text('Metrics use the applied date range and connected data sources.','指标按已应用的日期范围及已连接数据来源统计。'))+'</span>'+definitionEntry()+'</div>';}
 function option(value,title,selected){return '<option value="'+valueAttr(value)+'"'+(String(value)===String(selected)?' selected':'')+'>'+esc(title)+'</option>';}
 function appliedValue(name){const applied=packet?.filters||{};return Object.hasOwn(applied,name)?String(applied[name]??''):params.get(name)||'';}
 function appliedDates(){const to=appliedValue('to')||businessToday();return {from:appliedValue('from')||shiftDay(to,-29),to};}
 function shopCompareSelection(){return view().key==='shop'&&params.get('shop_peers')==='both'?'peer_both':appliedValue('compare')||'none';}
 function comparisonName(value){return ({none:text('No comparison','不对比'),previous_period:text('Previous period','上一周期'),peer_average:text('Peer average','同行均值'),peer_leader:text('Peer leader','同行领先值'),peer_both:text('Peer average & leaders','同行均值及领先值')})[value]||value;}
 function scopeSummary(){const dates=appliedDates(),source=appliedValue('source_id'),currency=appliedValue('currency'),compare=appliedValue('compare')||'none',names={country:['Country / market','国家 / 市场'],product:['Product / SKU','产品 / SKU'],keyword:['Keyword','关键词'],channel:['Channel','渠道'],device:['Device','设备'],industry:['Industry','行业'],profile_email:['Email completeness','邮箱完整度'],owner_id:['Owner','负责人'],locale:['Locale','语言范围'],event_type:['Event','事件'],exclude_tests:['Test records','测试记录']};const conditions=Object.entries(names).map(([key,name])=>{let value=appliedValue(key);if(!value)return '';if(key==='country'&&value==='__missing__')value=text('Not recorded','未记录');if(key==='device')value=deviceName(value);if(key==='channel')value=channelName(value);if(key==='profile_email')value=value==='present'?text('Email recorded','已记录邮箱'):text('Email missing','缺少邮箱');if(key==='owner_id')value=state.assignees?.find(item=>String(item.id)===value)?.name||value;if(key==='exclude_tests')value=['false','0'].includes(value)?text('Included','包含'):text('Excluded','排除');return '<span data-applied-filter="'+key+'"><span>'+esc(text(...name))+': </span><strong>'+esc(value)+'</strong></span>';}).filter(Boolean);return '<div class="analytics-applied-scope"><span class="analytics-scope-label">'+esc(text('Applied scope','已应用范围'))+'</span><span>'+esc(dates.from)+' — '+esc(dates.to)+'</span><span>'+esc(sources.find(item=>String(item.id||item.public_id)===source)?.name||source||text('All connected sources','全部已连接来源'))+'</span><span>'+esc(currency||text('Separate currencies','分币种'))+'</span>'+(compare!=='none'?'<span>'+esc(comparisonName(compare))+'</span>':'')+'<span>'+esc(packet?.filters?.timeZone||packet?.filters?.timezone||state.timezone||'Asia/Singapore')+'</span>'+conditions.join('')+'</div>';}
 function filterPanelMarker(){return '<span class="analytics-filter-draft" data-analytics-panel-draft hidden>'+esc(text('Not applied','未应用'))+'</span>';}
 function mapBoardMode(){return params.get('mode')==='table'?'table':'board';}
 function mapViewControls(){
  const mode=mapBoardMode();
  return '<div class="analytics-map-view-switch" role="group" aria-label="'+valueAttr(text('Dashboard view','看板视图'))+'">'+action(text('Kanban','看板'),'board','aria-pressed="'+(mode==='board')+'"',false,false,'columns-3')+action(text('Table','表格'),'table','aria-pressed="'+(mode==='table')+'"',false,false,'file-text')+'</div>';
 }
 function mapDownload(){
  const selected=exportSelection();
  const title=text('Data Download','数据下载');
  const named=selected?title+' · '+metricName(selected.metric)+(selected.metric.currency?' · '+selected.metric.currency:''):title;
  const button=canExport()&&selected?download('adviser/export.csv?'+selected.scope,title).replace('class="button"','class="button" title="'+valueAttr(named)+'" aria-label="'+valueAttr(named)+'"'):'';
  return '<span class="analytics-map-download" data-map-download>'+button+'</span>';
 }
 function mapToolbar(datePanel,controls,activePeriod){
  const hasPeer=Boolean(packet?.capabilities?.peer_comparison?.enabled),compare=appliedValue('compare')||'none';
  const source=appliedValue('source_id'),sourceName=sources.find(item=>String(item.id||item.public_id)===source)?.name||source||text('All data sources','全部数据来源');
  const peer=action(text('Peer Comparison','同行对比'),'map-peer','role="switch" aria-checked="'+compare.startsWith('peer_')+'"'+(hasPeer?'':' title="'+valueAttr(text('Peer data is unavailable in this scope','此范围暂无可用同行数据'))+'"'),false,!hasPeer&&!compare.startsWith('peer_')).replace('</button>','<span class="workspace-switch-glyph" aria-hidden="true"></span></button>');
  const scope='<details class="analytics-map-scope" data-analytics-filter-panel="scope"><summary><span>'+esc(sourceName)+'</span>'+icon('chevron-down')+'</summary><div class="analytics-map-scope-popover">'+controls+'<button class="button button-primary analytics-filter-apply" type="submit">'+esc(text('Apply','应用'))+'</button>'+scopeSummary()+'</div></details>';
  return '<form class="analytics-filters analytics-map-toolbar" data-analytics-form="filters" data-period="'+valueAttr(activePeriod)+'" novalidate><div class="analytics-map-toolbar-inner">'+datePanel+mapViewControls()+peer+scope+mapDownload()+'</div><div data-analytics-filter-error role="alert" hidden></div></form>';
 }
 function shopScopeToolbar(datePanel,controls,activePeriod){
  const source=appliedValue('source_id'),currency=appliedValue('currency'),device=appliedValue('device'),compare=shopCompareSelection();
  const changes=[source&&(sources.find(item=>String(item.id||item.public_id)===source)?.name||source),currency,device&&deviceName(device),compare&&compare!=='none'&&comparisonName(compare)].filter(Boolean);
  const scopeName=changes.length?changes.join(' · '):text('All sources and devices','全部来源与设备');
  const scope='<details class="analytics-filter-detail analytics-advanced-filter analytics-shop-scope" data-shop-scope data-analytics-filter-panel="advanced"><summary>'+icon('filter')+'<span>'+esc(text('Filters','筛选'))+(changes.length?' · '+changes.length:'')+'</span>'+filterPanelMarker()+icon('chevron-down')+'</summary><div class="analytics-filter-popover"><div class="analytics-advanced-fields">'+controls+dimensionFields()+'</div>'+scopeSummary()+'<div class="analytics-filter-actions">'+action(text('Apply filters','应用筛选'),'apply-panel','data-panel="advanced"',true)+'</div></div></details>';
  return '<form class="analytics-filters analytics-filters-compact analytics-shop-range" data-analytics-form="filters" data-period="'+valueAttr(activePeriod)+'" novalidate><div class="analytics-filter-main">'+datePanel+scope+'<span class="analytics-shop-scope-text">'+esc(scopeName)+'</span></div><div data-analytics-filter-error role="alert" hidden></div></form>';
 }
 function validBusinessDate(value){return /^\d{4}-\d{2}-\d{2}$/.test(value||'')&&Number.isFinite(Date.parse(value+'T12:00:00Z'))&&new Date(value+'T12:00:00Z').toISOString().slice(0,10)===value;}
 function currentPeriod(){
  const key=params.get('period'),dates=appliedDates();
  if(!key)return !params.has('from')&&!params.has('to')?'30d':'custom';
  if(key==='day')return dates.from===dates.to?'day':'custom';
  if(key==='week'){
   const dow=new Date(dates.to+'T12:00:00Z').getUTCDay();
   return dates.from===shiftDay(dates.to,-((dow+6)%7))?'week':'custom';
  }
  const days=ui.recentDays.find(n=>key===n+'d'),range=days&&ui.recentDateRange(days);
  return range&&range.from===dates.from&&range.to===dates.to?key:'custom';
 }
 function calendarMonth(day,delta){
  const first=new Date(day.slice(0,7)+'-01T12:00:00Z');
  first.setUTCMonth(first.getUTCMonth()+delta);
  const year=first.getUTCFullYear();
  return year>0&&year<=9999?first.toISOString().slice(0,10):null;
 }
 function monthGrid(cursor,from,to){
  const first=cursor.slice(0,7)+'-01',firstDate=new Date(first+'T12:00:00Z'),offset=firstDate.getUTCDay(),lastDate=new Date(firstDate);
  lastDate.setUTCMonth(lastDate.getUTCMonth()+1,0);
  const monthName=new Intl.DateTimeFormat(locale(),{year:'numeric',month:'long',timeZone:'UTC'}).format(firstDate);
  const prev=text('Previous month','上个月'),next=text('Next month','下个月');
  const arrow=(dir,title,glyph)=>'<button type="button" class="analytics-month-arrow" data-analytics-action="calendar-month" data-offset="'+dir+'" aria-label="'+valueAttr(title)+'"'+(calendarMonth(cursor,dir)?'':' disabled')+'>'+icon(glyph)+'</button>';
  const week=state.lang==='zh'?['日','一','二','三','四','五','六']:['Su','Mo','Tu','We','Th','Fr','Sa'];
  const days=Array.from({length:lastDate.getUTCDate()},(_,i)=>{
   const day=first.slice(0,8)+String(i+1).padStart(2,'0'),edge=day===from||day===to,inside=day>=from&&day<=to;
   return '<button type="button" class="analytics-calendar-day" data-analytics-action="calendar-day" data-day="'+day+'" tabindex="'+(day===cursor?'0':'-1')+'" aria-label="'+day+'" aria-pressed="'+inside+'" data-endpoint="'+edge+'">'+(i+1)+'</button>';
  }).join('');
  return '<div class="analytics-calendar-month">'+arrow(-1,prev,'chevron-left')+'<strong aria-live="polite">'+esc(monthName)+'</strong>'+arrow(1,next,'chevron-right')+'</div><div class="analytics-calendar-grid" role="group" aria-label="'+valueAttr(monthName)+'">'+week.map(day=>'<span aria-hidden="true">'+day+'</span>').join('')+'<i aria-hidden="true"></i>'.repeat(offset)+days+'</div>';
 }
 function datePicker(activePeriod,from,to){
  const cursor=validBusinessDate(to)?to:businessToday();
  const preset=(key,title,handler='preset')=>action(title,handler,'data-period="'+key+'" aria-pressed="'+(activePeriod===key)+'"');
  const shortcuts=ui.recentDays.map(n=>preset(n+'d',text('Last '+n+' days','近 '+n+' 天'))).join('')+(view().key==='map'?preset('day',text('Day','日'),'map-period')+preset('week',text('Week','周'),'map-period'):'')+preset('custom',text('Custom','自定义'));
  return '<details class="analytics-filter-detail analytics-date-filter" data-analytics-filter-panel="date"><summary aria-label="'+valueAttr(text('Date range','日期范围')+' · '+from+' — '+to)+'">'+icon('calendar')+'<span class="analytics-shop-dates"><time datetime="'+valueAttr(from)+'">'+esc(from)+'</time><span> — <time datetime="'+valueAttr(to)+'">'+esc(to)+'</time></span></span>'+filterPanelMarker()+icon('chevron-down')+'</summary><div class="analytics-filter-popover analytics-range-popover"><div class="analytics-range-body"><div class="analytics-periods" role="group" aria-label="'+valueAttr(text('Date range presets','快捷日期范围'))+'">'+shortcuts+'</div><div class="analytics-calendar" data-calendar-month="'+cursor.slice(0,7)+'">'+monthGrid(cursor,from,to)+'</div></div><div class="analytics-date-fields">'+field(text('From','开始日期'),'from',from,{type:'date',required:true})+field(text('To','结束日期'),'to',to,{type:'date',required:true})+'</div><div class="analytics-date-error" data-range-error role="alert" hidden></div><div class="analytics-filter-actions"><span class="analytics-date-instruction" role="status">'+esc(text('Choose a start date','选择开始日期'))+'</span>'+action(text('Apply dates','应用日期'),'apply-panel','data-panel="date"',true)+'</div></div></details>';
 }
 function refreshCalendar(panel,cursor){
  if(!validBusinessDate(cursor))return;
  const calendar=panel.querySelector('.analytics-calendar');
  calendar.dataset.calendarMonth=cursor.slice(0,7);
  calendar.innerHTML=monthGrid(cursor,panel.querySelector('[name=from]').value,panel.querySelector('[name=to]').value);
 }
 function markCustomRange(panel,stage){
  const form=panel.closest('form');
  form.dataset.period='custom';panel.dataset.dateStage=stage;panel.dataset.draft='true';
  const error=panel.querySelector('[data-range-error]');error.hidden=true;error.textContent='';
  for(const field of panel.querySelectorAll('[aria-invalid]'))field.removeAttribute('aria-invalid');
  panel.querySelector('[data-analytics-panel-draft]').hidden=false;
  panel.querySelectorAll('[data-period]').forEach(item=>item.setAttribute('aria-pressed',String(item.dataset.period==='custom')));
  panel.querySelector('.analytics-date-instruction').textContent=stage==='to'?text('Choose an end date','选择结束日期'):stage==='complete'?text('Range selected','已选日期范围'):text('Choose a start date','选择开始日期');
 }
 function chooseCalendarDay(button){
  const panel=button.closest('.analytics-date-filter'),day=button.dataset.day;
  const from=panel.querySelector('[name=from]'),to=panel.querySelector('[name=to]');
  if(panel.dataset.dateStage==='to'&&validBusinessDate(from.value)){
   const start=from.value;from.value=day<start?day:start;to.value=day<start?start:day;markCustomRange(panel,'complete');
  }else{from.value=day;to.value=day;markCustomRange(panel,'to');}
  refreshCalendar(panel,day);panel.querySelector('[data-day="'+day+'"]').focus();
 }
 function stepCalendarMonth(button){
  const panel=button.closest('.analytics-date-filter'),calendar=panel.querySelector('.analytics-calendar'),dir=Number(button.dataset.offset);
  const next=calendarMonth(calendar.dataset.calendarMonth+'-01',dir);
  if(next){refreshCalendar(panel,next);panel.querySelector('[data-offset="'+dir+'"]')?.focus();}
 }
 function calendarKey(event){
  const button=event.target.closest?.('[data-analytics-action=calendar-day]');if(!button)return false;
  const day=button.dataset.day,dow=new Date(day+'T12:00:00Z').getUTCDay();
  const deltas={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-dow,End:6-dow};
  let target;
  if(Object.hasOwn(deltas,event.key))target=shiftDay(day,deltas[event.key]);
  else if(event.key==='PageUp'||event.key==='PageDown')target=calendarMonth(day,event.key==='PageUp'?-1:1);
  else return false;
  event.preventDefault();if(!validBusinessDate(target))return true;
  const panel=button.closest('.analytics-date-filter');refreshCalendar(panel,target);
  panel.querySelector('[data-day="'+target+'"]')?.focus();return true;
 }
 function filters(){const peer=packet?.capabilities?.peer_comparison,{from,to}=appliedDates(),compare=shopCompareSelection(),currency=appliedValue('currency'),activePeriod=currentPeriod();
  const map=view().key==='map';
  const datePanel=datePicker(activePeriod,from,to);
  const peerOptions=peer?.enabled?(peer.series||[]).map(key=>[key,key==='peer_average'?text('Peer average · matching scope','同行均值 · 同口径'):text('Peer leader · matching scope','同行领先值 · 同口径')]):[];
  if(view().key==='shop'&&peerOptions.some(([key])=>key==='peer_average')&&peerOptions.some(([key])=>key==='peer_leader'))peerOptions.push(['peer_both',comparisonName('peer_both')]);
  if(compare.startsWith('peer_')&&!peerOptions.some(([key])=>key===compare))peerOptions.push([compare,text('Peer comparison unavailable','同行对比不可用')]);
  const controls=field(text('Data source','数据来源'),'source_id',appliedValue('source_id'),{select:[['',text('All connected sources','全部已连接来源')],...sources.map(item=>[String(item.id||item.public_id),item.name])]})+field(text('Currency','币种'),'currency',currency,{select:[['',text('By currency','分币种')],...((packet?.currencies||catalog.currencies||state.currencyMinorUnits&&Object.keys(state.currencyMinorUnits)||['USD','EUR','CNY','JPY','GBP','SGD']).map(code=>[code,code]))]})+field(text('Comparison','对比'),'compare',compare,{select:[['none',text('No comparison','不对比')],['previous_period',text('Previous period','上一周期')],...peerOptions]});
  if(map)return mapToolbar(datePanel,controls,activePeriod);
  if(view().key==='shop')return shopScopeToolbar(datePanel,controls,activePeriod);
  const dimensions=dimensionFields()+(view().key==='profiles'?field(text('Email completeness','邮箱完整度'),'profile_email',appliedValue('profile_email'),{select:[['',text('All profiles','全部客户档案')],['present',text('Email recorded','已记录邮箱')],['missing',text('Email missing','缺少邮箱')]]}):''),advancedCount=['country','product','keyword','channel','device','industry','profile_email'].filter(key=>appliedValue(key)).length;
  const advanced=dimensions?'<details class="analytics-filter-detail analytics-advanced-filter" data-analytics-filter-panel="advanced"><summary>'+icon('filter')+'<span>'+esc(text('More filters','更多筛选'))+(advancedCount?' ('+advancedCount+')':'')+'</span>'+filterPanelMarker()+icon('chevron-down')+'</summary><div class="analytics-filter-popover"><div class="analytics-advanced-fields">'+dimensions+'</div><div class="analytics-filter-actions">'+action(text('Apply filters','应用筛选'),'apply-panel','data-panel="advanced"',true)+'</div></div></details>':'';
  return '<form class="analytics-filters analytics-filters-compact" data-analytics-form="filters" data-period="'+valueAttr(activePeriod)+'" novalidate><div class="analytics-filter-main">'+datePanel+controls+advanced+'<button class="button button-primary analytics-filter-apply" type="submit">'+icon('refresh-cw')+esc(text('Apply','应用'))+'</button></div>'+scopeSummary()+'<div data-analytics-filter-error role="alert" hidden></div></form>';}
 function dimensionFields(){const perView={shop:['device'],trade:['country'],delivery:['country'],team:['industry'],visitors:['device','country','keyword'],market:['country','industry'],products:['product'],keywords:['keyword'],traffic:['channel','device'],profiles:['country','industry','device'],ai:['channel'],advertising:['channel','keyword'],map:[]},names={country:['Country / market','国家 / 市场'],product:['Product / SKU','产品 / SKU'],keyword:['Keyword','关键词'],channel:['Channel','渠道'],device:['Device','设备'],industry:['Industry','行业']};return (perView[view().key]||[]).map(key=>field(key==='keyword'&&view().key==='visitors'?text('Reported keyword · exact case','已报告关键词 · 区分大小写'):text(...names[key]),key,appliedValue(key),key==='device'?{select:[['',text('All devices','全部设备')],['desktop',text('Desktop','桌面端')],['mobile',text('Mobile','移动端')],['tablet',text('Tablet','平板')]]}:{maxLength:catalog.limits?.dimension_length||120})).join('');}
 function partialCoverage(value){if(!value)return false;if(value.complete===false)return true;if(!Array.isArray(value.periods))return false;const dates=appliedDates(),from=value.requested_from||dates.from,to=value.requested_to||dates.to;const intervals=value.periods.map(item=>Array.isArray(item)?item:item&&typeof item==='object'?[item.from||item.date,item.to||item.date_to||item.date]:[]).filter(item=>/^\d{4}-\d{2}-\d{2}$/.test(item[0]||'')&&/^\d{4}-\d{2}-\d{2}$/.test(item[1]||'')).sort((a,b)=>a[0].localeCompare(b[0]));let next=from;for(const [start,end] of intervals){if(end<next||start>to)continue;if(start>next)return true;next=shiftDay(end,1);if(next>to)return false;}return next<=to;}
 function metricPartial(metric){return partialCoverage(metric.coverage)||partialCoverage(metric.comparison?.coverage?.self)||partialCoverage(metric.comparison?.coverage?.peer);}
 function coverage(){const c=packet?.coverage||{},missing=Array.isArray(c.missing)?c.missing:[],partial=(packet?.metrics||[]).filter(metricPartial),reasons=[...new Set(missing.map(item=>typeof item==='string'?item:reasonText(item)).filter(Boolean))];const domains=Array.isArray(c.domains)?c.domains:Object.entries(c.domains||{}).filter(([,domain])=>domain.available!==false&&!(typeof domain.rows==='number'&&domain.rows===0)).map(([key])=>({key}));const sourceText=domains.map(item=>typeof item==='string'?item:label(item.label)||({commerce:text('Commerce','交易'),native:text('Enquiries','询盘'),shop_events:text('Product signals','产品信号'),observations:text('Aggregate metrics','汇总指标')})[item.key]||item.key||item.domain).filter(Boolean).join(' · ');const partialText=partial.length?text('Reported dates only','仅已报告日期'):c.partial_current_period?text('Current business day in progress','当前业务日尚未结束'):'';const status=partial.length?'partial':missing.length?'missing':'complete';if(!reasons.length&&!c.reason&&!partialText)return sourceText?'<span class="sr-only analytics-coverage-metadata" data-coverage-status="complete">'+esc(sourceText)+'</span>':'';
  return '<details class="analytics-coverage-compact" data-coverage-status="'+status+'"><summary>'+icon('circle-help')+(partialText?'<strong>'+esc(partialText)+'</strong>':'')+(missing.length?'<span>'+esc(text('Unavailable measures','暂不可用指标'))+': '+missing.length+'</span>':'')+'<span class="analytics-coverage-more">'+esc(text('Coverage details','覆盖说明'))+'</span>'+icon('chevron-down')+'</summary><div class="analytics-coverage-explanation">'+(sourceText?'<p>'+esc(sourceText)+'</p>':'')+(partial.length?'<p>'+esc(text('These values cover reported dates only, not the entire selected period.','下列数值仅覆盖已报告日期，不代表所选周期全量。'))+' '+esc([...new Set(partial.map(metricName))].join(' · '))+'</p>':'')+(c.partial_current_period?'<p>'+esc(text('The current business day is not complete.','当前业务日尚未结束。'))+'</p>':'')+reasons.map(reason=>'<p>'+esc(reason)+'</p>').join('')+(c.reason?'<p>'+esc(label(c.reason))+'</p>':'')+(canImport()&&missing.length?action(text('Connect metrics','补充指标'),'import','',false,false,'upload'):'')+'</div></details>';}
 function metricAvailable(metric){return metric.value_exact!==null&&metric.value_exact!==undefined&&(metric.status==='available'||metric.status===undefined);}
 function chartMatchesMetric(chart,metric){return (!metric.currency||chart.currency===metric.currency)&&(chart.series||[]).some(series=>(series.points||[]).some(point=>point.drill?.metric===metric.key));}
 function dashboardChartMatchesMetric(chart,metric){
  const currency=metric.currency||'';
  return metricAvailable(metric)&&currency===(chart.currency||'')&&(!['money','minor'].includes(metric.unit)||Boolean(currency))&&
   (chart.series||[]).some(series=>(series.points||[]).some(point=>point.drill?.metric===metric.key&&point.value_exact!==null&&point.value_exact!==undefined));
 }
 function metricChart(metric,charts=packet?.charts||[]){const match=view().key==='map'?dashboardChartMatchesMetric:chartMatchesMetric;const matches=charts.filter(chart=>match(chart,metric));return matches.find(chart=>chart.kind==='line')||matches[0];}
 function metricHeading(metric){const chart=metricChart(metric),title=metricName(metric)+(metric.currency?' · '+metric.currency:'');return chart?action(metricName(metric),'select-metric','data-chart="'+valueAttr(chart.id)+'" title="'+valueAttr(text('Show chart: ','显示图表：')+title)+'" aria-label="'+valueAttr(text('Show chart: ','显示图表：')+title)+'" aria-pressed="'+(chart.id===selectedChart()?.id)+'"').replace('class="button"','class="analytics-kpi-selector"'):'<span class="analytics-kpi-label">'+esc(metricName(metric))+'</span>';}
 function metricDrill(metric,compact=false){
  if(!metricAvailable(metric)||!metric.key)return '';
  const scope=drillParams({...metric.drill,metric:metric.key,...(metric.currency?{currency:metric.currency}:{})});
  const title=text('View underlying data','查看数据明细')+' · '+metricName(metric)+(metric.currency?' · '+metric.currency:'');
  const caption=text('Details','明细');
  return '<a href="'+valueAttr(href(scope))+'" class="'+(compact?'analytics-metric-record-link':'analytics-metric-details')+'" data-analytics-action="drill" data-metric="'+valueAttr(metric.key)+'" data-currency="'+valueAttr(metric.currency||'')+'" title="'+valueAttr(title)+'" aria-label="'+valueAttr(title)+'"><span'+(compact?' class="sr-only"':'')+'>'+esc(caption)+'</span>'+icon('arrow-right')+'</a>';
 }
 function metricComparison(metric){
  const compare=metric.comparison;
  if(!compare)return '';
  const prefix=comparisonName(compare.basis),available=compare.value_exact!==null&&compare.value_exact!==undefined;
  const exact=compare.change_percent_exact,hasChange=available&&exact!==null&&exact!==undefined;
  let reason='';
  if(compare.reason){
   if(state.lang==='en')reason=compare.reason;
   else if(/zero/i.test(compare.reason))reason='对照值为零，变化百分比不可用。';
   else reason=metricPartial(metric)?'对比仅覆盖口径一致的已报告日期。':'缺少同来源、币种、日期及维度的可比数据。';
  }
  if(view().key==='shop'&&!available&&String(compare.basis).startsWith('peer_')){
   const hint=reason||text('No comparable data','无可比数据');
   return '<div class="analytics-kpi-change" data-comparison-status="unavailable" title="'+valueAttr(hint)+'"><span>'+esc(prefix)+' · —</span><span class="sr-only">'+esc(hint)+'</span></div>';
  }
  const negative=hasChange&&String(exact).startsWith('-');
  const direction=hasChange?' data-direction="'+(negative?'down':'up')+'"':'';
  const change=hasChange?'<strong>'+esc((negative?'':'+')+decimal(exact,2)+'%')+'</strong>':'';
  const amount=available?format(compare.value_exact,metric.unit,metric.currency):text('No comparable data','无可比数据');
  return '<div class="analytics-kpi-change" data-comparison-status="'+(available?'available':'unavailable')+'"'+direction+'><span>'+esc(prefix)+': '+esc(amount)+'</span>'+change+(reason?'<span class="analytics-comparison-reason">'+esc(reason)+'</span>':'')+'</div>';
 }
 function metricState(metric){return (!metricAvailable(metric)?'<span class="analytics-metric-state" data-metric-status="'+valueAttr(metric.status||'not_collected')+'" title="'+valueAttr(reasonText(metric))+'">'+esc(text('Not available','暂不可用'))+'</span>':'')+(metricPartial(metric)?'<span class="analytics-metric-state" data-coverage-status="partial">'+esc(text('Reported dates only','仅已报告日期'))+'</span>':'');}
 function mapTone(metric){
  if(['minor','money'].includes(metric.unit))return 'value';
  if(['ratio','percent'].includes(metric.unit))return 'conversion';
  if(['sessions','visitors','unique_visitors','page_views','impressions','clicks','product_views'].includes(metric.key))return 'audience';
  return 'operations';
 }
 function periodMetricContext(metric){
  const counts=packet?.metrics||[];
  function count(key){
   const row=counts.find(item=>item.key===key&&item.unit==='count');
   return row&&metricAvailable(row)&&!metricPartial(row)&&/^\d+$/.test(String(row.value_exact))?BigInt(row.value_exact):null;
  }
  function partOf(partKey,totalKey,mode,caption){
   const part=count(partKey),total=count(totalKey);
   if(part===null||total===null||part>total)return '';
   let value;
   if(mode==='remainder')value=number(total-part);
   else{
    if(total===0n)return '';
    const tenths=(part*1000n+total/2n)/total;
    value=decimal(String(tenths/10n)+'.'+String(tenths%10n),1)+'%';
   }
   return '<span class="analytics-metric-context"><span>'+esc(caption)+'</span><strong>'+esc(value)+'</strong></span>';
  }
  switch(metric.key){
   case 'orders':return partOf('paid_orders','orders','remainder',text('Unpaid','未付订单'));
   case 'paid_orders':return partOf('paid_orders','orders','percent',text('Payment rate','付款率'));
   case 'inquiries':return partOf('open_inquiries','inquiries','remainder',text('Closed','已处理'));
   case 'open_inquiries':return partOf('open_inquiries','inquiries','percent',text('Share of enquiries','占全部询盘'));
   case 'overdue_inquiries':return partOf('overdue_inquiries','open_inquiries','percent',text('Share of open','占待处理询盘'));
   case 'profile_missing_email':return partOf('profile_missing_email','customer_records','percent',text('Share of profiles','占客户档案'));
   default:return '';
  }
 }
 function metricCard(metric,board=false,preview=false){
  const chart=metricChart(metric),spark=preview&&chart?.kind==='line'?mapSparkline(chart):'';
  const shopIcon=view().key==='shop'?({product_views:'eye',visitors:'users',page_views:'file-text',inquiries:'mail',cart_additions:'inbox',quote_requests:'quotes',orders:'audit'})[metric.key]:'';
  const measure=(shopIcon?'<span class="analytics-shop-glyph" aria-hidden="true">'+icon(shopIcon)+'</span>':'')+metricHeading(metric)+'<strong class="analytics-kpi-value">'+esc(metricAvailable(metric)?format(metric.value_exact,metric.unit,metric.currency):'—')+'</strong>'+metricState(metric)+periodMetricContext(metric)+metricComparison(metric)+metricDrill(metric,!board&&view().key!=='shop');
  return '<article class="analytics-kpi" data-metric-key="'+valueAttr(metric.key)+'" data-chart-active="'+Boolean(chart&&chart.id===selectedChart()?.id)+'" data-monetary="'+['minor','money'].includes(metric.unit)+'"'+(board?' data-map-tone="'+mapTone(metric)+'"':'')+'>'+(spark?'<div class="analytics-map-metric-data">'+measure+'</div>'+spark:measure)+'</article>';
 }
 function metricFamilies(items){const groups=new Map();for(const metric of items){const key=metric.key||String(groups.size);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(metric);}return [...groups.values()];}
 function moneyFamily(items,board=false){const ordered=items.slice().sort((a,b)=>String(a.currency||'').localeCompare(String(b.currency||''))),active=selectedChart(),preferred=ordered.find(metric=>metricChart(metric)?.id===active?.id)||ordered[0];const row=metric=>{const chart=metricChart(metric);return '<div class="analytics-currency-row" data-metric-currency="'+valueAttr(metric.currency||'')+'"><div class="analytics-currency-value"><strong>'+esc(metric.currency||'—')+'</strong><span>'+esc(metricAvailable(metric)?format(metric.value_exact,metric.unit,metric.currency):'—')+'</span></div>'+metricState(metric)+metricComparison(metric)+'<div class="analytics-currency-actions">'+(chart?action(text('Chart','图表'),'select-metric','data-chart="'+valueAttr(chart.id)+'" title="'+valueAttr(metricName(metric)+' · '+metric.currency)+'"'):'')+metricDrill(metric)+'</div></div>';};const preview=ordered.slice(0,2).map(metric=>'<span class="analytics-currency-preview-row" data-currency-preview="'+valueAttr(metric.currency||'')+'"><strong>'+esc(metric.currency||'—')+'</strong><span>'+esc(metricAvailable(metric)?format(metric.value_exact,metric.unit,metric.currency):'—')+'</span></span>').join('');const partial=ordered.some(metricPartial),unavailable=ordered.filter(metric=>metric.comparison&&(metric.comparison.value_exact===null||metric.comparison.value_exact===undefined)).length;return '<article class="analytics-kpi analytics-money-family" data-metric-key="'+valueAttr(preferred.key)+'" data-chart-active="'+ordered.some(metric=>metricChart(metric)?.id===active?.id)+'" data-currency-count="'+ordered.length+'"'+(board?' data-map-tone="value"':'')+'>'+metricHeading(preferred)+(partial?'<span class="analytics-metric-state" data-coverage-status="partial">'+esc(text('Reported dates only','仅已报告日期'))+'</span>':'')+(unavailable?'<span class="analytics-metric-state" data-comparison-status="unavailable">'+esc(text('No comparable data','无可比数据'))+' · '+unavailable+'/'+ordered.length+'</span>':'')+'<details class="analytics-currency-details"><summary><span class="analytics-currency-preview">'+preview+'</span><span class="analytics-currency-expand">'+esc(text('All ','全部 '))+ordered.length+' '+esc(text('currencies','个币种'))+icon('chevron-down')+'</span></summary><div class="analytics-currency-list">'+ordered.map(row).join('')+'</div></details></article>';}
 function metrics(items=packet?.metrics||[],board=false){
  const families=metricFamilies(items),integrated=board&&Boolean(overviewHost),productPreview=!board&&view().key==='products';
  if(!families.length)return '';
  const cards=families.map((group,index)=>group.length>1&&group.every(metric=>['minor','money'].includes(metric.unit))?moneyFamily(group,board):group.map(metric=>metricCard(metric,board,productPreview||(integrated&&index%3===0))).join(''));
  let body=cards.join('');
  if(integrated){
   const groups=[];
   for(let index=0;index<cards.length;index+=3){
    const chunk=cards.slice(index,index+3);
    groups.push('<div class="analytics-map-indicator-group" data-indicator-count="'+chunk.length+'">'+chunk.join('')+'</div>');
   }
   body=groups.join('');
  }
  const strip=!board&&view().key==='shop'&&families.length>4;
  const region=strip?' tabindex="0" role="region" aria-label="'+valueAttr(text('Shop metrics','店铺指标'))+'"':'';
  return '<div class="'+(board?'analytics-board':view().key==='shop'?'analytics-kpis':'analytics-kpis analytics-indicator-band')+(integrated?' analytics-map-indicator-grid':'')+(strip?' analytics-shop-metric-strip':'')+'" data-family-count="'+families.length+'"'+region+'>'+body+'</div>';
 }
 function tableContent(table={},options={}){
  const columns=table.columns||[],rows=table.rows||[],hasDrill=rows.some(row=>row.drill);if(!rows.length)return empty(text('No rows in this scope','当前范围暂无明细'),text('Adjust the date range or data source. Missing measures remain unavailable rather than being shown as zero.','请调整日期或数据来源。尚未采集的指标不会显示为零。'));
  const unitFor=(column,row)=>column.unit||(column.key==='value_exact'?row.unit:null)||(/_minor(?:_exact)?$/.test(column.key)?'minor':/^(?:count|quantity|quantity_exact|line_count|orders|inquiries|numerator|denominator|row_count|customer_records|profile_missing_email|profile_email_recorded|repeat_order_customers)$/.test(column.key)?'count':null);
  const catalogue=Array.isArray(catalog)?catalog:[...(catalog.metrics||[]),...(catalog.derived_metrics||[])];
  const cell=(column,row)=>{const raw=row[column.key],unit=unitFor(column,row),exact=raw&&typeof raw==='object'?raw.value_exact:raw,currency=column.currency||row.currency;let display=raw&&typeof raw==='object'&&raw.display?raw.display:unit?format(exact,unit,currency):typeof raw==='object'&&raw!==null?label(raw.label)||raw.name||raw.key||'—':String(raw??'—');if(column.key==='metric')display=metricName(catalogue.find(metric=>metric.key===raw)||{key:raw});if(column.key==='unit')display=unitName(raw);if(column.key==='series')display=({self:text('Self','自身'),peer_average:text('Peer average','同行均值'),peer_leader:text('Peer leader','同行领先值')})[raw]||display;if(column.key==='device'&&typeof raw==='string')display=deviceName(raw);if(column.key==='channel'&&typeof raw==='string')display=channelName(raw);const country=column.key==='country',status=/status$/.test(column.key);if(status)display=statusName(raw);let content=esc(display);if(country&&display&&!['unknown','__missing__','—'].includes(String(display).toLowerCase())&&typeof deps.countryLabel==='function')content=deps.countryLabel(display)||content;if(status)content='<span class="badge analytics-status badge-'+valueAttr(String(raw||'').replace(/[^a-z_]/g,''))+'">'+esc(display)+'</span>';return '<td'+(unit?' class="analytics-number"':country?' class="analytics-country-cell"':status?' class="analytics-status-cell"':'')+'>'+content+'</td>';};
  const body='<div class="analytics-table-wrap"><table class="analytics-table"><thead><tr>'+columns.map(column=>'<th scope="col"'+(column.unit?' class="analytics-number"':'')+'>'+esc(columnName(column))+'</th>').join('')+(hasDrill||options.recordActions?'<th scope="col"><span class="sr-only">'+esc(text('Actions','操作'))+'</span></th>':'')+'</tr></thead><tbody>'+rows.map((row,index)=>'<tr>'+columns.map(column=>cell(column,row)).join('')+(options.recordActions?'<td>'+action(text('Details','详情'),'legacy-record','data-index="'+index+'"',false,false,'external-link')+'</td>':hasDrill?'<td>'+(row.drill?action(text('View data','查看数据'),'table-drill','data-payload="'+valueAttr(JSON.stringify(row.drill))+'"',false,false,'arrow-right'):'')+'</td>':'')+'</tr>').join('')+'</tbody></table></div>';return body+(options.noFooter?'':tableFooter(table.meta||{},rows.length));
 }
 function tableFooter(meta,count){const total=Number(meta.total??count),pageNumber=Number(meta.page||1),limit=Number(meta.limit||25),pages=Math.max(1,Number(meta.pages||Math.ceil(total/limit)));return '<div class="analytics-table-footer"><span>'+esc(number(total))+' '+esc((total===1?text('row','行'):text('rows','行')))+' · '+esc(number(pageNumber))+' / '+esc(number(pages))+'</span>'+(pages>1?'<div class="analytics-row-actions">'+action(text('Previous','上一页'),'page','data-page="'+(pageNumber-1)+'"',false,pageNumber<=1,'chevron-left')+action(text('Next','下一页'),'page','data-page="'+(pageNumber+1)+'"',false,pageNumber>=pages,'chevron-right')+'</div>':'')+'</div>';}
 function observationSpec(row){return metricCatalogue().find(metric=>metric.key===row.metric)||{key:row.metric,unit:row.unit};}
 function observationValue(row){const unit=row.unit||observationSpec(row).unit||'count';let value=row.value_exact;if(unit==='ratio'){const n=String(row.numerator??''),d=String(row.denominator??'');if(!/^\d{1,30}$/.test(n)||!/^\d{1,30}$/.test(d)||BigInt(d)===0n)return{available:false,formatted:text('Not collected','未采集')};const scale=1000000000000n,ratio=(BigInt(n)*scale+BigInt(d)/2n)/BigInt(d);value=String(ratio/scale)+'.'+String(ratio%scale).padStart(12,'0');}if(value===null||value===undefined||value===''||!/^[-]?\d+(?:\.\d+)?$/.test(String(value)))return{available:false,formatted:text('Not collected','未采集')};return{available:true,formatted:format(value,unit,row.currency)};}
 function observationPeriod(row){if(!row.date)return text('Period not reported','未报告覆盖周期');if(!row.date_to)return String(row.date)+' · '+text('End date not reported','未报告结束日期');return row.date===row.date_to?String(row.date):String(row.date)+' — '+String(row.date_to);}
 function observationSource(row){if(!row.source_id)return text('Source not reported','未报告来源');return sources.find(source=>String(source.id||source.public_id)===String(row.source_id))?.name||String(row.source_id);}
 function observationSeries(row){return ({self:text('Self','自身'),peer_average:text('Reported peer average','已报告同行均值'),peer_leader:text('Reported peer leader','已报告同行领先值')})[row.series]||row.series||text('Series not reported','未报告序列');}
 function observationSegments(row){const names={country:text('Country','国家'),device:text('Device','设备'),keyword:text('Keyword','关键词'),product:text('Product / SKU','产品 / SKU'),channel:text('Channel','渠道'),industry:text('Industry','行业')};return Object.entries(names).filter(([key])=>typeof row[key]==='string'&&row[key]!=='').map(([key,title])=>({key,title,value:key==='device'?deviceName(row[key]):key==='channel'?channelName(row[key]):row[key]}));}
 function observationFooter(meta={},count=0){const total=Number(meta.total??count),pageNumber=Number(meta.page||1),limit=Number(meta.limit||25),pages=Math.max(1,Number(meta.pages||Math.ceil(total/limit)));return '<div class="analytics-table-footer"><span data-analytics-observation-count>'+esc(number(total))+' '+esc(total===1?text('observation','条观测'):text('observations','条观测'))+' · '+esc(number(pageNumber))+' / '+esc(number(pages))+'</span>'+(pages>1?'<div class="analytics-row-actions">'+action(text('Previous','上一页'),'page','data-page="'+(pageNumber-1)+'"',false,pageNumber<=1,'chevron-left')+action(text('Next','下一页'),'page','data-page="'+(pageNumber+1)+'"',false,pageNumber>=pages,'chevron-right')+'</div>':'')+'</div>';}
 function visitorObservations(){const rows=packet?.table?.rows||[],notice=text('Imported metric observations by period and segment. Rows may overlap; they are not individual visitors or a total to add together.','按周期及分组导入的指标观测。各行可能重叠，不代表个人访客，也不能直接相加为总人数。'),filterHelp=text('Keyword matching is exact and case-sensitive. Regions and devices must exist in the same reported segment; separate aggregates are not joined.','关键词区分大小写、精确匹配。地区与设备需来自同一已报告分组，不会拼接独立汇总。');
  const body='<p class="analytics-observation-scope" id="analytics-observation-scope">'+esc(notice)+'</p><details class="analytics-observation-boundary"><summary>'+esc(text('Filter and collection scope','筛选与采集口径'))+icon('chevron-down')+'</summary><p>'+esc(filterHelp)+' '+esc(text('Owner, visitor type, individual visit time, dwell duration and browsing paths are not collected. Distinct enquiry email addresses remain a separate measure.','未采集负责人、访客类型、个人到访时间、停留时长或浏览路径。询盘邮箱去重数量属于独立指标。'))+'</p></details>';
  const content=rows.length?'<div class="analytics-table-wrap analytics-observation-scroll"><table class="analytics-table analytics-observation-table" aria-describedby="analytics-observation-scope"><thead><tr><th scope="col">'+esc(text('Observation / period','观测 / 覆盖周期'))+'</th><th scope="col" class="analytics-observation-segment-column">'+esc(text('Reported segment','已报告分组'))+'</th><th scope="col" class="analytics-observation-source-column">'+esc(text('Source / series','来源 / 序列'))+'</th><th scope="col"><span class="sr-only">'+esc(text('Actions','操作'))+'</span></th></tr></thead><tbody>'+rows.map((row,index)=>{const result=observationValue(row),segments=observationSegments(row),segment=segments.length?segments.map(item=>esc(item.title)+': '+esc(item.value)).join('<br>'):esc(text('No segment fields recorded','未记录分组字段')),source=observationSource(row),series=observationSeries(row),name=metricName(observationSpec(row));return '<tr data-analytics-observation-row data-index="'+index+'"><td class="analytics-observation-identity"><div class="analytics-observation-metric"><strong>'+esc(name)+'</strong><span data-observation-value data-value-status="'+(result.available?'available':'not_collected')+'">'+esc(result.formatted)+'</span></div><div class="analytics-observation-period">'+esc(observationPeriod(row))+'</div><div class="analytics-observation-mobile-scope">'+esc(source)+' · '+esc(series)+(segments.length?'<br>'+segment:'')+'</div></td><td class="analytics-observation-segment-column">'+segment+'</td><td class="analytics-observation-source-column"><span>'+esc(source)+'</span><small>'+esc(series)+'</small></td><td class="analytics-observation-action">'+action(text('Details','详情'),'observation-detail','data-index="'+index+'" aria-label="'+valueAttr(text('Inspect observation: ','查看观测：')+name+' · '+observationPeriod(row))+'"',false,false,'chevron-right')+'</td></tr>';}).join('')+'</tbody></table></div>':empty(text('No reported observations','暂无已报告观测'),text('Choose a source and matching period or import aggregate metrics. Missing observations do not imply zero visitors.','请选择来源及匹配周期，或导入汇总指标。缺少观测不代表零访客。'));
  return '<section class="analytics-panel" data-analytics-observations><div class="analytics-panel-header"><h2>'+esc(text('Reported visitor observations','已报告访客观测'))+'</h2></div>'+body+content+observationFooter(packet?.table?.meta,rows.length)+'</section>';
 }
 function observationDetail(index){if(!activeWorkspace()||view().key!=='visitors'||controller?.signal.aborted||!Number.isInteger(index)||index<0||!deps.showDialog)return;const row=packet?.table?.rows?.[index];if(!row||deps.dialog?.open&&state.modal?.resource!=='analytics-observation')return;const spec=observationSpec(row),value=observationValue(row),missing=text('Not reported','未报告'),pair=(name,value)=>'<div><dt>'+esc(name)+'</dt><dd>'+esc(value)+'</dd></div>',dimensions={country:text('Country','国家'),device:text('Device','设备'),keyword:text('Reported keyword','已报告关键词'),product:text('Product / SKU','产品 / SKU'),channel:text('Channel','渠道'),industry:text('Industry','行业')};let fields=pair(text('Metric','指标'),metricName(spec))+pair(text('Exact result','精确结果'),value.formatted)+pair(text('Observation coverage period','观测覆盖周期'),observationPeriod(row))+pair(text('Business timezone','业务时区'),state.timezone||'Asia/Singapore')+pair(text('Reported source','已报告来源'),observationSource(row))+pair(text('Source ID','来源 ID'),row.source_id||missing)+pair(text('Series','序列'),observationSeries(row))+pair(text('Unit','单位'),unitName(row.unit||spec.unit));for(const [key,title]of Object.entries(dimensions))fields+=pair(title,typeof row[key]==='string'&&row[key]!==''?(key==='device'?deviceName(row[key]):row[key]):text('No segment value recorded','未记录分组值'));if(row.unit==='ratio'){fields+=pair(text('Authoritative numerator','权威分子'),row.numerator!==null&&row.numerator!==undefined&&row.numerator!==''?number(row.numerator):missing)+pair(text('Authoritative denominator','权威分母'),row.denominator!==null&&row.denominator!==undefined&&row.denominator!==''?number(row.denominator):missing);}if(row.currency)fields+=pair(text('Currency','币种'),row.currency);if(row.id)fields+=pair(text('Observation ID','观测记录 ID'),row.id);if(row.import_id)fields+=pair(text('Import batch','导入批次'),row.import_id);if(row.created_at)fields+=pair(text('Imported at','导入时间'),date(row.created_at,true));if(row.updated_at&&row.updated_at!==row.created_at)fields+=pair(text('Observation updated at','观测更新时间'),date(row.updated_at,true));const boundary=text('This is a reported aggregate record, not a visit history. Individual visit time, dwell duration, browsing paths, visitor identity and outreach eligibility are not collected.','这是一条已报告的汇总记录，不是访问履历。未采集个人到访时间、停留时长、浏览路径、访客身份或可联系资格。');state.modal={resource:'analytics-observation',row};deps.showDialog(deps.dialogHeader(text('Observation detail','观测明细'),metricName(spec))+'<div class="dialog-body" data-analytics-observation-detail><p class="analytics-observation-detail-note">'+esc(boundary)+'</p><dl class="detail-grid analytics-observation-properties">'+fields+'</dl></div><div class="dialog-footer">'+action(text('Close','关闭'),'close-record')+'</div>');}
 function trafficChannelData(){const columns=[],columnKeys=new Set(),groups=new Map(),catalogue=metricCatalogue(),dates=appliedDates(),dimensions=['country','product','keyword','device','industry'];for(const chart of packet?.charts||[]){if((chart.kind||chart.type)!=='bar')continue;for(const series of chart.series||[]){if(series.key!=='self')continue;for(const point of series.points||[]){const dto=point.drill,spec=catalogue.find(item=>item.key===dto?.metric),source=sources.find(item=>String(item.id||item.public_id)===String(dto?.source_id||'')),channel=typeof dto?.channel==='string'?dto.channel:'';if(!spec?.observation||source?.kind!=='csv_generic'||!channel||!dto.source_id||dto.source_id==='native-website'||point.value_exact===null||point.value_exact===undefined||point.value_exact==='')continue;if(appliedValue('source_id')&&String(dto.source_id)!==appliedValue('source_id')||appliedValue('channel')&&channel!==appliedValue('channel')||dto.from&&dto.from!==dates.from||dto.to&&dto.to!==dates.to||dimensions.some(key=>String(dto[key]||'')!==appliedValue(key)))continue;const unit=chart.unit||spec.unit,currency=['minor','money'].includes(unit)?String(chart.currency||dto.currency||''):'',key=spec.key+(currency?'|'+currency:''),rowKey=JSON.stringify([String(dto.source_id),channel]);if(!columnKeys.has(key)){columnKeys.add(key);columns.push({key,metric:spec.key,label:metricName(spec),unit,currency});}let row=groups.get(rowKey);if(!row){row={key:rowKey,sourceId:String(dto.source_id),sourceName:source.name||String(dto.source_id),channel,points:new Map()};groups.set(rowKey,row);}if(!row.points.has(key)){const scope=query();scope.delete('page');scope.delete('limit');scope.set('view','traffic');scope.set('from',dates.from);scope.set('to',dates.to);for(const name of ['source_id','currency','country','product','keyword','channel','device','industry','locale','event_type','exclude_tests','compare','status','fulfillment_status','owner_id','profile_email'])if(dto[name]!==null&&dto[name]!==undefined&&dto[name]!=='')scope.set(name,String(dto[name]));scope.set('source_id',row.sourceId);scope.set('channel',channel);scope.set('metrics',spec.key);if(currency)scope.set('currency',currency);row.points.set(key,{key,metric:spec.key,label:metricName(spec),unit,currency,value:point.value_exact,scope});}}}}return{rows:[...groups.values()],columns};}
 function trafficSelection(row,key){return row?.points.get(key)||null;}
 function trafficContextActive(context){return trafficTrend===context&&context.ticket===trafficSequence&&current(context.generation)&&!context.abort.signal.aborted&&context.lang===state.lang&&context.testMode===Boolean(state.testMode)&&context.principal===String(state.principal?.id||'')&&context.route===params.toString();}
 function trafficChartScopeMatches(chart,context){const q=context.selection.scope;return (chart.series||[]).every(series=>(series.points||[]).every(point=>{if(point.value_exact===null||point.value_exact===undefined)return true;const dto=point.drill;if(!dto||dto.metric!==context.selection.metric||String(dto.source_id)!==q.get('source_id')||String(dto.channel)!==q.get('channel')||dto.series&&dto.series!==series.key)return false;for(const key of ['from','to','country','device','product','keyword','industry'])if(dto[key]!==undefined&&String(dto[key]||'')!==String(q.get(key)||''))return false;if(dto.bucket_from||dto.bucket_to){const from=String(dto.bucket_from||dto.bucket_to),to=String(dto.bucket_to||dto.bucket_from);if(from<q.get('from')||to>q.get('to')||from>to)return false;}return true;}));}
 function trafficProvenance(context){const row=trafficChannelRecords[context.index],q=context.selection.scope,extra=['country','device','keyword','product','industry','currency'].filter(key=>q.get(key)).map(key=>key==='device'?deviceName(q.get(key)):q.get(key));return '<p class="analytics-traffic-provenance" data-analytics-traffic-provenance>'+esc(text('Imported observations','导入观测'))+' · '+esc(row.sourceName)+' ('+esc(row.sourceId)+') · '+esc(channelName(row.channel))+' · '+esc(q.get('from'))+' — '+esc(q.get('to'))+(extra.length?' · '+esc(extra.join(' · ')):'')+'</p>';}
 function inlineTrendDatePicker(chartHeader=false){
  const {from,to}=appliedDates(),period=currentPeriod();
  return '<form class="analytics-inline-range"'+(chartHeader?' data-chart-date-picker':'')+' data-analytics-form="filters" data-period="'+valueAttr(period)+'" novalidate>'+datePicker(period,from,to)+'<div data-analytics-filter-error role="alert" hidden></div></form>';
 }
 function trafficTrendContent(context){const row=trafficChannelRecords[context.index];if(!row)return '';let body='';if(context.phase==='loading')body='<div class="analytics-traffic-loading" role="status"><span class="loading-bar" aria-hidden="true"></span>'+esc(text('Loading this channel’s reported trend…','正在读取此渠道已报告的趋势…'))+'</div>';else if(context.phase==='error')body='<div class="error-banner" role="alert"><strong>'+esc(text('The channel trend could not be loaded.','暂时无法读取渠道趋势。'))+'</strong><p>'+esc(context.error)+'</p>'+action(text('Retry trend','重试趋势'),'retry-traffic-trend','',false,false,'refresh-cw')+'</div>';else{const metric=context.measure,unavailable=!metricAvailable(metric);body=(metricPartial(metric)?'<p class="analytics-traffic-scope-state" data-coverage-status="partial">'+esc(text('Reported dates only','仅已报告日期'))+'</p>':'')+(context.selection.scope.get('compare')&&context.selection.scope.get('compare')!=='none'&&(metric?.comparison?.value_exact===null||metric?.comparison?.value_exact===undefined)?'<p class="analytics-traffic-scope-state" data-comparison-status="unavailable">'+esc(text('No matched comparison data for this channel.','此渠道没有同口径对照数据。'))+'</p>':'');if(unavailable)body+='<p class="analytics-traffic-unavailable" data-traffic-status="unavailable">'+esc(reasonText(metric||{}))+'</p>';else if(context.chart)body+='<div class="analytics-chart analytics-traffic-chart" data-analytics-traffic-chart><div class="analytics-chart-status">'+esc(text('Loading interactive chart…','正在加载交互图表…'))+'</div></div><details class="analytics-chart-data"><summary>'+esc(text('Exact values and underlying records','精确值与底层记录'))+'</summary>'+tableContent(chartData(context.chart,true),{noFooter:true})+'</details>';else body+='<div class="analytics-traffic-period-value" data-traffic-status="period-value"><span>'+esc(text('Reported period value','已报告周期值'))+'</span><strong>'+esc(format(metric.value_exact,metric.unit,metric.currency))+'</strong><p>'+esc(text('No trend buckets were returned. This value is not spread across days.','未返回趋势分桶，此数值不会被摊分到每天。'))+'</p>'+(metric.drill?action(text('View underlying observations','查看底层观测'),'table-drill','data-payload="'+valueAttr(JSON.stringify({...metric.drill,_analytics_generation:generation}))+'"',false,false,'arrow-right'):'')+'</div>';}
  return '<section class="analytics-traffic-trend" data-analytics-traffic-trend aria-label="'+valueAttr(text('Channel trend: ','渠道趋势：')+channelName(row.channel))+'"><div class="analytics-traffic-trend-heading"><label><span>'+esc(text('Channel indicator','渠道指标'))+'</span><select data-analytics-traffic-metric aria-label="'+valueAttr(text('Channel indicator','渠道指标'))+'">'+[...row.points.values()].map(item=>option(item.key,item.label+(item.currency?' · '+item.currency:''),context.selection.key)).join('')+'</select></label>'+inlineTrendDatePicker()+action(text('Close trend','关闭趋势'),'close-traffic-trend','',false,false,'x')+'</div>'+trafficProvenance(context)+body+'</section>';
 }
 function trafficChannelBody(){const columns=trafficChannelColumns,rows=trafficChannelRecords;return '<div class="analytics-panel-header"><h2>'+esc(text('Reported channel metrics','已报告渠道指标'))+'</h2><span data-analytics-traffic-count>'+esc(number(rows.length))+' '+esc(text('channel/source scopes','个渠道来源口径'))+'</span></div><p class="analytics-traffic-caption">'+esc(text('Reported values only. Unavailable observations remain distinct from zero.','仅展示已报告值，未采集的观测与零值分开。'))+'</p><div class="analytics-table-wrap analytics-traffic-scroll"><table class="analytics-table analytics-traffic-table"><thead><tr><th scope="col">'+esc(text('Channel / source','渠道 / 来源'))+'</th>'+columns.map(column=>'<th scope="col" class="analytics-number analytics-traffic-metric-column">'+esc(column.label)+(column.currency?' '+esc(column.currency):'')+'</th>').join('')+'<th scope="col"><span class="sr-only">'+esc(text('Actions','操作'))+'</span></th></tr></thead><tbody>'+rows.map((row,index)=>{const expanded=trafficTrend?.index===index,mobile=columns.map(column=>{const item=row.points.get(column.key);return '<span>'+esc(column.label+(column.currency?' '+column.currency:''))+': <strong>'+esc(item?format(item.value,item.unit,item.currency):text('Not collected','未采集'))+'</strong></span>';}).join('');return '<tr data-analytics-traffic-row data-index="'+index+'"'+(expanded?' data-expanded="true"':'')+'><th scope="row"><strong class="analytics-traffic-channel-name">'+esc(channelName(row.channel))+'</strong><small title="'+valueAttr(row.sourceId)+'">'+esc(row.sourceName)+'</small><div class="analytics-traffic-mobile-values">'+mobile+'</div></th>'+columns.map(column=>{const item=row.points.get(column.key);return '<td class="analytics-number analytics-traffic-metric-column" data-traffic-metric="'+valueAttr(column.key)+'" data-value-status="'+(item?'available':'not_collected')+'">'+esc(item?format(item.value,item.unit,item.currency):text('Not collected','未采集'))+'</td>';}).join('')+'<td class="analytics-traffic-row-action">'+action(expanded?text('Close trend','关闭趋势'):text('Trend','趋势'),'traffic-trend','data-index="'+index+'" aria-expanded="'+Boolean(expanded)+'" aria-label="'+valueAttr(text('Channel trend: ','渠道趋势：')+channelName(row.channel))+'"',false,false,'activity')+'</td></tr>'+(expanded?'<tr class="analytics-traffic-expanded"><td colspan="'+(columns.length+2)+'">'+trafficTrendContent(trafficTrend)+'</td></tr>':'');}).join('')+'</tbody></table></div>';}
 function trafficChannels(){const result=trafficChannelData();trafficChannelRecords=result.rows;trafficChannelColumns=result.columns;if(!trafficChannelRecords.length)return '';return '<section class="analytics-panel" data-analytics-traffic-channels>'+trafficChannelBody()+'</section>';}
 function renderTrafficSection(){const target=page.querySelector('[data-analytics-traffic-channels]');if(!target)return;const activeElement=document.activeElement,inside=target.contains(activeElement),mode=inside?(activeElement.matches?.('[data-analytics-traffic-metric]')?'metric':activeElement.closest?.('[data-analytics-action]')?.dataset.analyticsAction):null,index=inside?activeElement.closest?.('[data-index]')?.dataset.index:null,oldScroll=target.querySelector('.analytics-traffic-scroll'),position={top:oldScroll?.scrollTop||0,left:oldScroll?.scrollLeft||0};target.innerHTML=trafficChannelBody();const scroll=target.querySelector('.analytics-traffic-scroll');if(scroll){scroll.scrollTop=position.top;scroll.scrollLeft=position.left;}if(mode){const control=mode==='metric'?target.querySelector('[data-analytics-traffic-metric]'):[...target.querySelectorAll('[data-analytics-action]')].find(item=>item.dataset.analyticsAction===mode&&(index===undefined||index===null||item.dataset.index===index));control?.focus({preventScroll:true});}}
 function disposeTrafficTrend(){trafficSequence++;if(trafficTrend)trafficTrend.abort.abort();trafficTrend=null;trafficCharts?.destroy();trafficCharts=null;}
 function closeTrafficTrend(returnFocus=false){const index=trafficTrend?.index;disposeTrafficTrend();if(!activeWorkspace())return;renderTrafficSection();if(returnFocus)page.querySelector('[data-analytics-action="traffic-trend"][data-index="'+index+'"]')?.focus({preventScroll:true});}
 function channelTrendRequest(row,selection){
  const scope=new URLSearchParams(selection.scope);
  const family=[trendFamilies.exposure,trendFamilies.audience].find(keys=>keys.includes(selection.metric));
  if(family&&(!scope.get('compare')||scope.get('compare')==='none')){
   const keys=[selection.metric,...[...row.points.values()].filter(item=>item.metric!==selection.metric&&family.includes(item.metric)&&item.currency===selection.currency).map(item=>item.metric)];
   scope.set('metrics',[...new Set(keys)].join(','));
  }
  return scope;
 }
 function combinedChannelTrend(primary,data,context){
  const verified=(data.charts||[]).filter(chart=>{
   const metric=chart.series?.find(s=>s.key==='self')?.points?.find(point=>point.drill?.metric)?.drill.metric;
   return metric&&trafficChartScopeMatches(chart,{...context,selection:{...context.selection,metric}});
  });
  return compareAdviserTrends(primary,verified,data.metrics,'traffic');
 }
 async function loadTrafficTrend(index,key,focusMetric=false){const row=trafficChannelRecords[index],selection=trafficSelection(row,key);if(!row||!selection||!activeWorkspace()||view().key!=='traffic'||controller?.signal.aborted)return;disposeTrafficTrend();const context={ticket:trafficSequence,generation,lang:state.lang,testMode:Boolean(state.testMode),principal:String(state.principal?.id||''),route:params.toString(),index,selection,abort:new AbortController(),phase:'loading',error:'',measure:null,chart:null};trafficTrend=context;renderTrafficSection();if(focusMetric)page.querySelector('[data-analytics-traffic-metric]')?.focus({preventScroll:true});try{const response=await request('adviser?'+channelTrendRequest(row,selection),{signal:context.abort.signal});if(!trafficContextActive(context))return;const data=response.data||{};for(const name of ['source_id','channel','from','to','country','device','product','keyword','industry'])if(String(data.filters?.[name]||'')!==String(selection.scope.get(name)||''))throw new Error(text('The returned trend does not match this channel scope.','返回的趋势与当前渠道口径不一致。'));const measure=(data.metrics||[]).find(item=>item.key===selection.metric&&(!selection.currency||item.currency===selection.currency));if(!measure)throw new Error(text('This indicator was not returned for the requested source.','所选来源未返回此指标。'));if(measure.provenance?.source_id&&String(measure.provenance.source_id)!==row.sourceId)throw new Error(text('The trend source changed. Reopen the row.','趋势来源已变更，请重新打开本行。'));context.measure=measure;context.chart=(data.charts||[]).find(chart=>(chart.kind||chart.type)==='line'&&(!selection.currency||chart.currency===selection.currency)&&(chart.series||[]).some(series=>(series.points||[]).some(point=>point.drill?.metric===selection.metric&&point.drill?.source_id===row.sourceId&&point.drill?.channel===row.channel)))||null;if(context.chart&&!trafficChartScopeMatches(context.chart,context))throw new Error(text('The returned curve contains a different metric or source scope.','返回的曲线包含不同指标或来源口径。'));if(context.chart)context.chart=combinedChannelTrend(context.chart,data,context);context.phase='ready';renderTrafficSection();if(!context.chart||!trafficContextActive(context))return;const host=page.querySelector('[data-analytics-traffic-chart]');if(!host)return;trafficCharts=createAnalyticsCharts({loadRuntime:deps.loadChartsRuntime,lang:()=>state.lang,money,date,onDrill:(payload,point)=>{if(trafficContextActive(context))drill(payload,point);},onError:()=>{if(trafficContextActive(context))toast(text('The channel chart is unavailable. Exact values remain below.','渠道图表暂不可用，下方仍可查看精确值。'));}});try{await trafficCharts.mount(host,chartSpec(context.chart));}catch(chartError){if(!trafficContextActive(context))return;const focused=host.contains(document.activeElement);trafficCharts?.destroy();trafficCharts=null;host.innerHTML='<p class="analytics-traffic-unavailable" role="status">'+esc(text('Interactive rendering is unavailable. Exact values and record links remain below.','交互图表暂不可用，下方仍可查看精确值与记录链接。'))+'</p>';if(focused)page.querySelector('[data-analytics-traffic-trend] .analytics-chart-data>summary')?.focus({preventScroll:true});}}catch(error){if(!trafficContextActive(context))return;context.phase='error';context.error=error.message||text('The read was interrupted. Retry this row.','读取已中断，请重试本行。');renderTrafficSection();}}
 function chartSeriesName(chart,series){
  const raw=label(series.label)||series.key;
  if(chart.kind!=='line'||chart.series.length!==1||series.key!=='self'||series.label&&!/^Observed(?:\s*·.*)?$/i.test(series.label.en||series.label))return raw;
  const key=series.points?.find(point=>point.drill?.metric)?.drill.metric;
  const measure=(packet?.metrics||[]).find(item=>item.key===key)||catalog?.metrics?.find(item=>item.key===key);
  const title=label(measure?.label)||chartTitle(chart);
  if(!key||!title)return raw;
  return title+(/fictional/i.test(series.label?.en||'')?text(' · fictional',' · 虚构'):'');
 }
 function chartData(chart,withDrill=false){const rows=[];for(const series of chart.series||[])for(const point of series.points||[]){rows.push({bucket:pointLabel(point,chart),series:chartSeriesName(chart,series),value:point.value_exact,currency:chart.currency||series.currency,...(withDrill&&point.drill&&point.value_exact!==null&&point.value_exact!==undefined?{drill:{...point.drill,_analytics_generation:generation}}:{})});}return {columns:[{key:'bucket',label:{en:'Period / category',zh:'周期 / 分类'}},{key:'series',label:{en:'Series',zh:'序列'}},{key:'value',label:{en:'Exact value',zh:'精确值'},unit:chart.unit||'count'}],rows};}
 function chartPointKey(point){return String(point.x??point.key??'');}
 function chartPoints(series){const points=new Map();for(const point of series.points||[]){const key=chartPointKey(point);if(!points.has(key))points.set(key,point);}return points;}
 function chartCategories(chart){const categories=[],seen=new Set();for(const series of chart.series||[])for(const point of series.points||[]){const key=chartPointKey(point);if(!seen.has(key)){seen.add(key);categories.push({key,label:pointLabel(point,chart)||key,from:point.drill?.bucket_from||point.bucket_from,to:point.drill?.bucket_to||point.bucket_to});}}if((chart.kind||chart.type)==='line'&&categories.every(category=>/^\d{4}-\d{2}-\d{2}/.test(category.key)))categories.sort((a,b)=>a.key.localeCompare(b.key));return categories;}
 function combinedTrend(chart){return compareAdviserTrends(chart,packet?.charts,packet?.metrics,view().key);}
 function chartHistory(chart){chart=combinedTrend(chart);const categories=chartCategories(chart),series=chart.series||[],pointMaps=series.map(chartPoints),unit=chart.unit||'count',missing=text('Not collected','未采集'),title=chartTitle(chart),note=text('All series for the selected date range.','当前日期范围内所选图表的全部序列。'),compare=appliedValue('compare'),noComparison=compare&&compare!=='none'&&!series.some(item=>item.key===compare);
  const columns=series.map(item=>{const currency=item.currency||chart.currency;return '<th scope="col" class="analytics-number" data-series="'+valueAttr(item.key)+'">'+esc(chartSeriesName(chart,item))+(currency?' <span class="analytics-history-currency">'+esc(currency)+'</span>':'')+'</th>';}).join('');
  const rows=categories.map(category=>'<tr data-bucket="'+valueAttr(category.key)+'"><th scope="row">'+esc(category.label)+'</th>'+series.map((item,index)=>{const point=pointMaps[index].get(category.key),available=point?.value_exact!==null&&point?.value_exact!==undefined&&point?.value_exact!=='',currency=item.currency||chart.currency,payload=available&&point?.drill?{...point.drill,_analytics_generation:generation}:null;return '<td class="analytics-number" data-series="'+valueAttr(item.key)+'" data-value-status="'+(available?'available':'not_collected')+'"><div class="analytics-history-cell"><span>'+esc(available?format(point.value_exact,unit,currency):missing)+'</span>'+(payload?'<button type="button" class="text-link analytics-history-drill" data-analytics-action="table-drill" data-payload="'+valueAttr(JSON.stringify(payload))+'" aria-label="'+valueAttr(text('View records: ','查看明细：')+category.label+' · '+chartSeriesName(chart,item))+'">'+esc(text('Records','明细'))+icon('arrow-right')+'</button>':'')+'</div></td>';}).join('')+'</tr>').join('');
  const heading=hasPanelDate(chart)?'<div class="analytics-panel-header"><h2>'+esc(title)+'</h2><div class="analytics-panel-actions">'+inlineTrendDatePicker(true)+'</div></div>':'<h2 class="sr-only">'+esc(title)+'</h2>';
  return '<section class="analytics-panel analytics-main-chart-panel analytics-history-panel" data-analytics-history>'+heading+'<p class="analytics-history-scope">'+esc(note)+' <span>'+esc(text('Unit: ','单位：')+unitName(unit))+'</span>'+(noComparison?'<span data-history-comparison="unavailable">'+esc(text('No comparison series reported for this chart. KPI comparisons remain above.','此图没有已报告的对照序列，指标对比仍显示在上方。'))+'</span>':'')+'</p>'+(categories.length&&series.length?'<div class="analytics-table-wrap analytics-history-scroll"><table class="analytics-table analytics-history-table"><caption class="sr-only">'+esc(title+' · '+note)+'</caption><thead><tr><th scope="col">'+esc(text('Period / category','周期 / 分类'))+'</th>'+columns+'</tr></thead><tbody>'+rows+'</tbody></table></div>':empty(text('No chart observations','暂无图表观测'),text('Connect the required source or choose another scope.','请补充所需来源或选择其他范围。')))+'</section>';
 }
 function hasPanelDate(chart) {
  // Shop and detail-first analyses have a toolbar directly above this panel.
  return chart.kind==='line' && view().key!=='shop' && !detailFirstViews.has(view().key);
 }
 function chartPanel(chart,index,primary=false){
  chart=combinedTrend(chart);
  const id='analytics-chart-'+generation+'-'+index;
  const plot='<div class="analytics-panel-body"><div id="'+id+'" class="analytics-chart" data-chart-slot="'+valueAttr(chart.id||String(index))+'"><div class="analytics-chart-status">'+esc(text('Loading interactive chart…','正在加载交互图表…'))+'</div></div></div>';
  const data='<details class="analytics-chart-data"><summary>'+esc(text('Exact values and accessible data table','精确值与无障碍数据表'))+'</summary>'+tableContent(chartData(chart),{noFooter:true})+'</details>';
  const dateTools=primary&&hasPanelDate(chart)?inlineTrendDatePicker(true):'';
  let html=panel(chartTitle(chart)||text('Trend','趋势'),plot+data,dateTools,label(chart.description));
  if(!primary)return html;
  html=html.replace('class="analytics-panel"','class="analytics-panel analytics-main-chart-panel"');
  // The map exposes the selected metric as the title of its own trend panel.
  if(dateTools||view().key==='map')return html;
  return html.replace('class="analytics-panel-header"','class="analytics-panel-header analytics-primary-chart-heading sr-only"');
 }
 function chartSpec(chart){const categories=chartCategories(chart);const unit=chart.unit==='minor'?'money':chart.unit==='ratio'?'percent':chart.unit||'count';return {id:chart.id,type:chart.kind==='donut'?'pie':chart.kind||chart.type||'line',title:chartTitle(chart),unit,currency:chart.currency,categories,orientation:chart.orientation,series:(chart.series||[]).map(series=>{const points=chartPoints(series);return {id:series.key,metricKey:series.metricKey,colorSlot:series.colorSlot,name:chartSeriesName(chart,series),unit,currency:series.currency||chart.currency,data:categories.map(category=>{const point=points.get(category.key);if(!point)return {key:category.key,label:category.label,value_exact:null,display:text('Not collected','尚未采集')};return {key:category.key,label:pointLabel(point,chart),value_exact:chart.unit==='ratio'?percentCoordinate(point.value_exact):point.value_exact,display:format(point.value_exact,chart.unit,series.currency||chart.currency),drill:point.drill?{...point.drill,_analytics_generation:generation}:undefined,x:point.x_value,y:point.y_value,xLabel:point.x_label,yLabel:point.y_label};})};})};}
 async function mountCharts(seq){
  const chartRows=packet?.charts||[],slots=[...page.querySelectorAll('[data-chart-slot]')];
  await Promise.all(slots.map(async host=>{
   const rows=host.dataset.mapSpark!==undefined&&mapOverviewPacket?mapOverviewPacket.charts:chartRows;
   const chart=(rows||[]).find((item,index)=>String(item.id||index)===host.dataset.chartSlot);
   if(!chart||!current(seq))return;
   const spec=chartSpec(host.dataset.mapSpark!==undefined?chart:combinedTrend(chart));
   if(host.dataset.mapSpark!==undefined){spec.presentation='map-spark';spec.series=spec.series.filter(item=>item.data.some(point=>point.value_exact!==null&&point.value_exact!==undefined));}
   else if(['shop','map'].includes(view().key)&&chart.kind==='line')spec.presentation='shop-trend';
   try{await charts.mount(host,spec);}
   catch(error){
    if(!current(seq))return;
    host.innerHTML='<div class="analytics-chart-status" role="status" data-chart-fallback>'+esc(host.dataset.mapSpark!==undefined?text('Trend unavailable','趋势暂不可用'):text('Chart unavailable. Open the exact data table below.','图表暂时不可用，请展开下方精确数据表。'))+'</div>';
   }
  }));
 }
 function definitions(){const definitions=packet?.definitions||[];if(!definitions.length)return '';return '<div class="analytics-definition">'+definitions.map(definition=>esc(typeof definition==='string'?definition:label(definition)||label(definition.label)||label(definition.description)||label(definition.definition)||definition.formula||'')).filter(Boolean).join('<br>')+'</div>';}
 function dashboardTable(items){
  const compared=items.some(metric=>metric.comparison);
  const ordered=metricFamilies(items).flatMap(group=>group.slice().sort((a,b)=>String(a.currency||'').localeCompare(String(b.currency||''))));
  const rows=ordered.map(metric=>({
   name:metricName(metric),currency:metric.currency||'—',result:format(metric.value_exact,metric.unit,metric.currency),
   drill:metricAvailable(metric)?{...metric.drill,metric:metric.key,...(metric.currency?{currency:metric.currency}:{})}:undefined,
   source:metricAvailable(metric)?label(metric.provenance?.source)||text('Connected data','已连接数据'):reasonText(metric),
   comparison:metric.comparison?.value_exact!==null&&metric.comparison?.value_exact!==undefined?format(metric.comparison.value_exact,metric.unit,metric.currency):text('No comparable data','无可比数据')
  }));
  const columns=[{key:'name',label:{en:'Metric',zh:'指标'}},{key:'currency',label:{en:'Currency',zh:'币种'}},{key:'result',label:{en:'Exact result',zh:'精确结果'}}];
  if(compared)columns.push({key:'comparison',label:{en:'Comparison',zh:'对照值'}});
  columns.push({key:'source',label:{en:'Source / availability',zh:'来源 / 可用情况'}});
  return tableContent({columns,rows},{noFooter:true});
 }
 function mapSeriesText(key){
  if(key==='self')return text('Observed','观测值');
  return comparisonName(key);
 }
 function mapSparkline(chart){
  const series=(chart?.series||[]).filter(item=>(item.points||[]).some(point=>point.value_exact!==null&&point.value_exact!==undefined));
  const hasTrend=series.some(item=>item.points.filter(point=>point.value_exact!==null&&point.value_exact!==undefined).length>1);
  return chart&&hasTrend?'<div class="analytics-map-metric-plot"><div class="analytics-map-sparkline" data-chart-slot="'+valueAttr(chart.id)+'" data-map-spark></div><div class="analytics-map-spark-legend">'+series.map(item=>'<span data-map-series="'+valueAttr(item.key)+'">'+esc(mapSeriesText(item.key))+'</span>').join('')+'</div></div>':'';
 }
 function mapMetricGroup(group,charts,leading=false){
  const metric=group.find(item=>metricAvailable(item)&&metricChart(item,charts))||group[0];
  const plot=mapSparkline(metricChart(metric,charts));
  const comparison=metricComparison(metric)+(metric.mapPeerComparison?metricComparison({...metric,comparison:metric.mapPeerComparison}):'');
  return '<div class="analytics-map-metric'+(leading?' analytics-map-metric-leading':'')+'" data-map-metric="'+valueAttr(metric.key)+'"><div class="analytics-map-metric-data"><h3 class="analytics-map-metric-label">'+esc(metricName(metric))+'</h3><div class="analytics-map-metric-number">'+esc(metricAvailable(metric)?format(metric.value_exact,metric.unit,metric.currency):'—')+(metric.currency?'<small>'+esc(metric.currency)+'</small>':'')+'</div>'+metricState(metric)+(comparison?'<div class="analytics-map-metric-comparison">'+comparison+'</div>':'')+'</div>'+plot+'</div>';
 }
 const mapOverviewMetrics=['visitors','impressions','ctr','inquiries','orders','paid_order_value'];
 let mapOverviewPacket;
 function mapOverview(data){
  const families=metricFamilies(data.metrics||[]),charts=data.charts||[];
  const ordered=mapOverviewMetrics.map(key=>families.find(group=>group[0].key===key)).filter(Boolean);
  for(const group of families)if(!ordered.includes(group))ordered.push(group);
  const groups=[ordered.slice(0,3),ordered.slice(3,6)].filter(group=>group.length);
  return groups.length?'<section class="analytics-map-overview" aria-labelledby="analytics-map-overview-title"><h2 id="analytics-map-overview-title">'+esc(text('Business Overview','经营概览'))+'</h2><div class="analytics-map-groups">'+groups.map(group=>'<div class="analytics-map-group">'+group.map((metric,index)=>mapMetricGroup(metric,charts,index===0)).join('')+'</div>').join('')+'</div></section>':'';
 }
 function mapDatePoint(point){
  const from=point.drill?.bucket_from,to=point.drill?.bucket_to,date=/^\d{4}-\d{2}-\d{2}$/;
  return date.test(from||'')&&date.test(to||'')&&from<=to?{key:from+'/'+to,label:from===to?from:from+' — '+to}:null;
 }
 const mapDatePageSize=31;
 let mapDatePage=0;
 function mapDateTable(items){
  const dates=new Map(),seriesIds=new Set(['self']);
  const rows=metricFamilies(items).flatMap(group=>group.slice().sort((a,b)=>String(a.currency||'').localeCompare(String(b.currency||'')))).map(metric=>{
   const points=new Map(),chart=metricChart(metric);
   for(const series of chart?.series||[])for(const point of series.points||[]){
    const date=mapDatePoint(point);if(!date)continue;
    dates.set(date.key,date.label);seriesIds.add(series.key);
    const key=date.key+'|'+series.key;if(!points.has(key))points.set(key,point);
   }
   return {metric,points};
  });
  if(!dates.size)return '<div class="analytics-map-date-empty">'+empty(text('No dates reported','没有已报告日期'),text('The totals below show the recorded periods available for this scope.','下方汇总展示当前范围实际采集的周期。'))+'</div>';
  const series=[...seriesIds].sort((a,b)=>['self','previous_period','peer_average','peer_leader'].indexOf(a)-['self','previous_period','peer_average','peer_leader'].indexOf(b)),allDates=[...dates].sort(([a],[b])=>b.localeCompare(a)),totalPages=Math.ceil(allDates.length/mapDatePageSize);
  const shownDates=allDates.slice(mapDatePage*mapDatePageSize,(mapDatePage+1)*mapDatePageSize);
  const headers=shownDates.map(([,name])=>'<th scope="colgroup" colspan="'+series.length+'">'+esc(name)+'</th>').join('');
  const subheads=shownDates.map(()=>series.map(key=>'<th scope="col">'+esc(mapSeriesText(key))+'</th>').join('')).join('');
  const body=rows.map(({metric,points})=>'<tr><th scope="row">'+esc(metricName(metric)+(metric.currency?' · '+metric.currency:''))+'</th>'+shownDates.map(([date,name])=>series.map(key=>{
   const point=points.get(date+'|'+key),observed=point?.value_exact!==null&&point?.value_exact!==undefined&&point?.value_exact!=='';
   if(!observed)return '<td class="analytics-map-date-missing" title="'+valueAttr(text('Not reported','未报告'))+'">—</td>';
   const labelValue=format(point.value_exact,metric.unit,metric.currency);
   const button=action(labelValue,'table-drill','data-payload="'+valueAttr(JSON.stringify({...point.drill,_analytics_generation:generation}))+'" aria-label="'+valueAttr(metricName(metric)+' · '+name+' · '+mapSeriesText(key)+' · '+labelValue)+'"');
   return '<td>'+button+'</td>';
  }).join('')).join('')+'</tr>').join('');
  const pager=totalPages>1?'<div class="analytics-map-date-pages">'+action(text('Newer dates','较新日期'),'map-date-newer','',false,mapDatePage===0)+'<span role="status">'+(mapDatePage+1)+' / '+totalPages+'</span>'+action(text('Older dates','较早日期'),'map-date-older','',false,mapDatePage>=totalPages-1)+'</div>':'';
  return '<div class="analytics-map-date-scroll" tabindex="0" role="region" aria-label="'+valueAttr(text('Indicators by date','按日期查看指标'))+'"><table class="analytics-map-date-table"><caption class="sr-only">'+esc(text('Indicators by date','按日期查看指标'))+'</caption><thead><tr><th rowspan="2" scope="col">'+esc(text('Indicator Name','指标名称'))+'</th>'+headers+'</tr><tr>'+subheads+'</tr></thead><tbody>'+body+'</tbody></table></div>'+pager;
 }
 function renderDashboard(){
  const mode=mapBoardMode(),items=packet.metrics||[];
  const choose=action(text('Custom Indicators','自选指标'),'choose-metrics','',false,false,'plus');
  const chart=mode==='board'?selectedChart():null;
  const viewBody=mode==='board'?metrics(items,true):'<div data-map-date-contents>'+mapDateTable(items)+'</div><details class="analytics-map-totals"><summary>'+esc(text('Period totals','周期汇总'))+'</summary>'+dashboardTable(items)+'</details>';
  const board='<section class="analytics-map-board" aria-labelledby="analytics-map-title" data-map-view="'+mode+'"><header class="analytics-map-board-heading"><h'+(overviewHost?'3':'2')+' id="analytics-map-title">'+esc(overviewHost?text('Key indicators','核心指标'):text('Data Map','数据地图'))+'</h'+(overviewHost?'3':'2')+'><div class="analytics-map-actions">'+(mode==='table'?inlineTrendDatePicker(true):'')+choose+'</div></header>'+viewBody+'</section>';
  const trend=chart?'<div class="analytics-map-trend">'+chartPanel(chart,packet.charts.indexOf(chart),true)+'</div>':'';
  const overview=mapOverviewPacket===null?panel(text('Business Overview','经营概览'),empty(text('Overview unavailable','经营概览暂不可用'),text('Try reloading to request the overview for this scope.','请重新加载当前范围的经营概览。'),action(text('Retry','重试'),'retry'))):mapOverview(mapOverviewPacket||packet);
  return (!overviewHost&&mode==='board'?overview:'')+board+trend+metricPicker();
 }
 function metricCatalogue(){const options=[...(Array.isArray(catalog)?catalog:catalog.metrics||[])],known=new Set(options.map(item=>item.key));for(const metric of packet?.metrics||[])if(!known.has(metric.key)){known.add(metric.key);options.push(metric);}return options;}
 function metricRows(form=page.querySelector('[data-analytics-form=metrics]')){return form?[...form.querySelectorAll('[data-metric-option]')]:[];}
 function selectedMetricRows(form){const rows=metricRows(form).filter(row=>row.querySelector('input').checked),byKey=new Map(rows.map(row=>[row.dataset.metricOption,row])),ordered=(metricChosenOrder||[]).map(key=>byKey.get(key)).filter(Boolean),known=new Set(ordered);return [...ordered,...rows.filter(row=>!known.has(row))];}
 function metricPicker(){
  metricClearUndo=null;
  const options=metricCatalogue(),keys=new Set(options.map(metric=>metric.key));
  const selected=[...new Set((params.get('metrics')||'').split(',').filter(key=>key&&keys.has(key)))];
  if(!selected.length)selected.push(...new Set((packet.metrics||[]).map(item=>item.key).filter(key=>keys.has(key))));
  metricChosenOrder=selected.slice();
  const selectedSet=new Set(selected),ordered=[...selected.map(key=>options.find(item=>item.key===key)),...options.filter(item=>!selectedSet.has(item.key))];
  const available=ordered.map(metric=>'<div class="analytics-metric-option" data-metric-option="'+valueAttr(metric.key)+'" data-supported="'+(metric.supported===false?'false':'true')+'"><label><input type="checkbox" name="metrics" value="'+valueAttr(metric.key)+'"'+(selectedSet.has(metric.key)?' checked':'')+'><span><strong>'+esc(metricName(metric))+'</strong><small>'+esc(label(metric.description)||label(metric.definition)||label(metric.reason)||metric.formula||unitName(metric.unit))+'</small></span></label></div>').join('');
  const search='<label class="analytics-metric-search"><span class="sr-only">'+esc(text('Search indicators','搜索指标'))+'</span><input type="search" data-analytics-metric-search placeholder="'+valueAttr(text('Search','搜索'))+'">'+icon('search')+'</label>';
  const close='<button class="analytics-map-picker-close" type="button" data-analytics-action="cancel-metrics" aria-label="'+valueAttr(text('Close','关闭'))+'">'+icon('x')+'</button>';
  const title='<div class="analytics-panel-header"><h2 id="analytics-map-picker-title">'+esc(text('Indicator Configuration','指标配置'))+'</h2>'+close+'</div>';
  const bar='<div class="analytics-map-picker-bar"><span>'+esc(text('Indicator order','指标顺序'))+'</span>'+action(text('Select all','全选'),'metric-fill')+'<span class="analytics-selection-count" data-analytics-selection-count>'+selected.length+'/12 '+esc(text('selected','已选'))+'</span><span>'+esc(text('Drag to reorder','拖动排序'))+'</span></div>';
  const reset='<div class="analytics-metric-reset-actions">'+action(text('Clear all','清空已选'),'metric-clear')+action(text('Undo clear','撤销清空'),'metric-undo','',false,true)+'</div>';
  const columns='<div class="analytics-indicator-layout"><div class="analytics-indicator-candidates"><h3 class="sr-only">'+esc(text('Available indicators','可选指标'))+'</h3>'+search+'<p class="analytics-candidate-count" data-analytics-search-count></p><div class="analytics-metric-picker">'+available+'</div><p class="analytics-picker-empty" data-analytics-search-empty hidden>'+esc(text('No matching indicators. Your selected items remain in the preview.','没有匹配的指标，已选项仍保留在预览中。'))+'</p></div><aside class="analytics-indicator-preview" aria-label="'+valueAttr(text('Selected indicator order','已选指标顺序'))+'">'+reset+'<ol class="analytics-chosen-list" data-analytics-chosen></ol><p class="analytics-picker-guidance" data-analytics-selection-guidance role="status" aria-live="polite"></p></aside></div>';
  const footer='<div class="analytics-metric-tools">'+action(text('Cancel','取消'),'cancel-metrics')+'<button type="submit" class="button button-primary" data-analytics-metrics-apply>'+esc(text('Apply indicators','应用指标'))+'</button></div><div data-analytics-config-error role="alert"></div>';
  return '<dialog class="analytics-panel analytics-indicator-config" aria-labelledby="analytics-map-picker-title" data-analytics-metric-config hidden>'+title+'<form data-analytics-form="metrics"><div class="analytics-panel-body">'+bar+columns+footer+'</div></form></dialog>';
 }
 function openMetricPicker(){
  const target=page.querySelector('[data-analytics-metric-config]');
  if(!target||!target.hidden)return;
  target.hidden=false;
  if(typeof target.showModal==='function'){
   target.addEventListener('cancel',event=>{event.preventDefault();cancelMetricPicker();},{once:true});
   target.showModal();
  }
  metricSelectionControls();
  target.querySelector('[data-analytics-metric-search]')?.focus();
 }
 function cancelMetricPicker(){
  dirty=false;
  const target=page.querySelector('[data-analytics-metric-config]');
  if(target){if(target.open&&typeof target.close==='function')target.close();target.outerHTML=metricPicker();}
  page.querySelector('[data-analytics-action=choose-metrics]')?.focus();
 }
 function fillMetricSelection(){
  const form=page.querySelector('[data-analytics-form=metrics]');
  if(!form)return;
  let remaining=12-selectedMetricRows(form).length;
  const available=remaining;
  for(const row of metricRows(form)){
   if(!remaining)break;
   const input=row.querySelector('input');
   if(!row.hidden&&!input.checked){input.checked=true;remaining--;}
  }
  if(remaining<available){dirty=true;metricClearUndo=null;}
  metricSelectionControls();
 }
 let draggedMetric='';
 function handleMetricDrag(event){
  const row=event.target.closest?.('[data-analytics-chosen-key]');
  if(event.type==='dragend'){draggedMetric='';return;}
  if(!activeWorkspace()||!row||!page.contains(row))return;
  if(event.type==='dragstart'){
   draggedMetric=row.dataset.analyticsChosenKey;
   if(event.dataTransfer){event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',draggedMetric);}
   return;
  }
  if(!draggedMetric)return;
  event.preventDefault();
  if(event.type==='dragover')return;
  const source=metricChosenOrder.indexOf(draggedMetric),target=metricChosenOrder.indexOf(row.dataset.analyticsChosenKey);
  draggedMetric='';
  if(source<0||target<0||source===target)return;
  const [metric]=metricChosenOrder.splice(source,1);metricChosenOrder.splice(target,0,metric);
  dirty=true;
  metricSelectionControls();
 }
 function setMapPeriod(period){
  const to=businessToday(),next=scopedParams(),date=new Date(to+'T12:00:00Z');
  const offsets={day:0,week:-((date.getUTCDay()+6)%7)};
  if(!Object.hasOwn(offsets,period))return;
  next.set('from',shiftDay(to,offsets[period]));next.set('to',to);next.set('period',period);next.delete('page');
  return navigate('analytics',next);
 }
 function toggleMapComparison(){
  const next=scopedParams(),selected=appliedValue('compare')||'none';
  const allowed=packet?.capabilities?.peer_comparison?.series||[];
  const compare=selected.startsWith('peer_')?'none':allowed.find(key=>key==='peer_average')||allowed.find(key=>key==='peer_leader');
  if(!compare)return;
  next.set('compare',compare);next.delete('page');
  return navigate('analytics',next);
 }
 function stepMapDates(amount){
  const target=page.querySelector('[data-map-date-contents]');
  if(!target)return;
  mapDatePage=Math.max(0,mapDatePage+amount);
  target.innerHTML=mapDateTable(packet.metrics||[]);
  const next=target.querySelector(amount>0?'[data-analytics-action=map-date-older]':'[data-analytics-action=map-date-newer]');
  (next&&!next.disabled?next:target.querySelector('[tabindex]'))?.focus();
 }
 function metricSelectionControls(){const form=page.querySelector('[data-analytics-form=metrics]');if(!form)return;const rows=metricRows(form),selected=selectedMetricRows(form),options=metricCatalogue();metricChosenOrder=selected.map(row=>row.dataset.metricOption);for(const row of rows)row.dataset.selected=String(row.querySelector('input').checked);const chosen=form.querySelector('[data-analytics-chosen]');if(chosen)chosen.innerHTML=selected.map((row,index)=>{const key=row.dataset.metricOption,metric=options.find(item=>item.key===key)||{key},name=metricName(metric);return '<li draggable="true" data-analytics-chosen-key="'+valueAttr(key)+'"><span class="analytics-chosen-index" aria-hidden="true">'+(index+1)+'</span><div class="analytics-chosen-identity"><strong>'+esc(name)+'</strong><small>'+esc(unitName(metric.unit))+'</small></div><div class="analytics-metric-order">'+action(text('Up','上移'),'metric-up','data-key="'+valueAttr(key)+'" aria-label="'+valueAttr(text('Move up: ','上移：')+name)+'"',false,index===0)+action(text('Down','下移'),'metric-down','data-key="'+valueAttr(key)+'" aria-label="'+valueAttr(text('Move down: ','下移：')+name)+'"',false,index===selected.length-1)+action(text('Remove','移除'),'metric-remove','data-key="'+valueAttr(key)+'" aria-label="'+valueAttr(text('Remove: ','移除：')+name)+'"')+'</div></li>';}).join('');const count=page.querySelector('[data-analytics-selection-count]');if(count)count.textContent=selected.length+'/12 '+text('selected','已选');const clear=form.querySelector('[data-analytics-action=metric-clear]'),undo=form.querySelector('[data-analytics-action=metric-undo]'),apply=form.querySelector('[data-analytics-metrics-apply]');if(clear)clear.disabled=selected.length===0;if(undo)undo.disabled=!metricClearUndo;if(apply)apply.disabled=selected.length<1||selected.length>12;const guidance=form.querySelector('[data-analytics-selection-guidance]');if(guidance)guidance.textContent=selected.length===0?text('No indicators selected. Choose at least one before applying.','尚未选择指标，至少选择一项后才能应用。'):selected.length===12?text('12 of 12 selected. Remove one to choose another. Changes apply only after you confirm.','已选满 12 项，移除一项后可选择其他指标。确认应用后才会生效。'):text(selected.length+' selected · '+(12-selected.length)+' remaining. Changes apply only after you confirm.','已选 '+selected.length+' 项，还可选择 '+(12-selected.length)+' 项。确认应用后才会生效。');searchMetrics(form.querySelector('[data-analytics-metric-search]'));}
 function focusChosenMetric(key,name){const row=[...page.querySelectorAll('[data-analytics-chosen-key]')].find(row=>row.dataset.analyticsChosenKey===key);if(!row){page.querySelector('[data-analytics-metric-search]')?.focus({preventScroll:true});return;}const wanted=row.querySelector('[data-analytics-action="'+name+'"]'),fallback=[...row.querySelectorAll('button')].find(button=>!button.disabled);(wanted&&!wanted.disabled?wanted:fallback)?.focus({preventScroll:true});}
 function moveMetric(key,direction){const form=page.querySelector('[data-analytics-form=metrics]');if(!form)return;const selected=selectedMetricRows(form),index=selected.findIndex(row=>row.dataset.metricOption===key),target=selected[index],other=selected[index+direction];if(!target||!other)return;target.parentElement.insertBefore(target,direction<0?other:other.nextSibling);const order=selected.map(row=>row.dataset.metricOption);[order[index],order[index+direction]]=[order[index+direction],order[index]];metricChosenOrder=order;metricClearUndo=null;dirty=true;metricSelectionControls();focusChosenMetric(key,direction<0?'metric-up':'metric-down');}
 function removeMetric(key){const form=page.querySelector('[data-analytics-form=metrics]'),selected=selectedMetricRows(form),index=selected.findIndex(row=>row.dataset.metricOption===key),row=selected[index];if(!row)return;const next=selected[index+1]||selected[index-1];row.querySelector('input').checked=false;metricClearUndo=null;dirty=true;form.querySelector('[data-analytics-config-error]').textContent='';metricSelectionControls();focusChosenMetric(next?.dataset.metricOption,'metric-remove');}
 function clearMetrics(){const form=page.querySelector('[data-analytics-form=metrics]'),selected=selectedMetricRows(form);if(!selected.length)return;metricClearUndo=selected.map(row=>row.dataset.metricOption);for(const row of selected)row.querySelector('input').checked=false;metricChosenOrder=[];dirty=true;form.querySelector('[data-analytics-config-error]').textContent='';metricSelectionControls();form.querySelector('[data-analytics-action=metric-undo]')?.focus({preventScroll:true});}
 function undoClearMetrics(){if(!metricClearUndo)return;const form=page.querySelector('[data-analytics-form=metrics]');if(!form)return;const keys=metricClearUndo.slice(),set=new Set(keys),rows=metricRows(form);metricClearUndo=null;metricChosenOrder=keys.slice();for(const row of rows)row.querySelector('input').checked=set.has(row.dataset.metricOption);const list=form.querySelector('.analytics-metric-picker');list.replaceChildren(...keys.map(key=>rows.find(row=>row.dataset.metricOption===key)).filter(Boolean),...rows.filter(row=>!set.has(row.dataset.metricOption)));dirty=true;metricSelectionControls();form.querySelector('[data-analytics-action=metric-clear]')?.focus({preventScroll:true});}
 function appendSelectedMetric(input){const key=input.value;metricChosenOrder=(metricChosenOrder||[]).filter(item=>item!==key);metricChosenOrder.push(key);}
 function searchMetrics(input){if(!input)return;const query=input.value.trim().toLocaleLowerCase(locale()),form=input.closest('form');if(!form)return;let visible=0;for(const row of metricRows(form)){row.hidden=!!query&&!row.textContent.toLocaleLowerCase(locale()).includes(query);if(!row.hidden)visible++;}const count=form.querySelector('[data-analytics-search-count]');if(count)count.textContent=text(visible+' '+(visible===1?'indicator':'indicators'),visible+' 项指标');const empty=form.querySelector('[data-analytics-search-empty]');if(empty)empty.hidden=visible!==0;}

 function dictionaryMetrics(){const items=Array.isArray(catalog)?catalog:[...(catalog.metrics||[]),...(catalog.derived_metrics||[])],seen=new Set();return items.filter(metric=>metric&&typeof metric.key==='string'&&!seen.has(metric.key)&&seen.add(metric.key));}
 function definitionEntry(){const rows=dictionaryMetrics(),chart=selectedChart(),point=chart?.series?.flatMap(series=>series.points||[]).find(point=>point.drill?.metric),chartMetric=(packet?.metrics||[]).find(metric=>chart&&(chart.id===metric.key||chart.id===metric.key+'-'+metric.currency)),key=view().key==='map'?(params.get('metrics')||'').split(',').find(key=>rows.some(metric=>metric.key===key)):point?.drill?.metric||chartMetric?.key;const metric=rows.find(metric=>metric.key===(key||(packet?.metrics||[])[0]?.key));if(!metric)return '';const next=new URLSearchParams({view:'dictionary',definition:metric.key,return:href(params)});return '<a class="analytics-definition-link" data-analytics-definition-link href="'+valueAttr(href(next))+'" aria-label="'+valueAttr(text('Definition: ','指标定义：')+metricName(metric))+'" title="'+valueAttr(text('Definition: ','指标定义：')+metricName(metric))+'">'+icon('circle-help')+'<span>'+esc(text('Definition','指标定义'))+'</span></a>';}
 function dictionaryReturn(){const target=params.get('return')||'';if(target.length>12000||/[\u0000-\u0020#]/.test(target.slice(1)))return '';if(target==='#overview'||target.startsWith('#overview?'))return target;if(!target.startsWith('#analytics?'))return '';const scope=new URLSearchParams(target.slice(11)),key=scope.get('view')||'overview';return key!=='dictionary'&&ANALYTICS_VIEWS.some(item=>item.key===key)?target:'';}
 function dictionaryBack(){const target=dictionaryReturn();return target?'<a class="button" data-analytics-definition-back href="'+valueAttr(target)+'">'+icon('arrow-left')+esc(text('Back to analysis','返回分析'))+'</a>':'';}
 function metricSource(metric){if(metric.observation===true)return {key:'aggregate_import',title:text('Aggregate metric import','汇总指标导入')};if(metric.key==='ad_ctr')return {key:'derived_import',title:text('Derived from aggregate imports','汇总导入派生')};if(['inquiries','open_inquiries','overdue_inquiries','contact_addresses'].includes(metric.key))return {key:'enquiry_records',title:text('Recorded enquiry submissions','已记录询盘提交')};if(['product_views','cart_additions','quote_requests'].includes(metric.key))return {key:'anonymous_events',title:text('Stored anonymous events','已存储匿名事件')};if(['team_active','tasks_open','tasks_done','activities'].includes(metric.key))return {key:'workspace_records',title:text('Workspace records','工作区记录')};if(['orders','paid_orders','paid_order_value','aov','payments','payment_net','fulfilled_orders','fulfillment_open','fulfillment_hours','missing_fulfillment_dates','customer_records','profile_missing_email','repeat_order_customers'].includes(metric.key))return {key:'business_import',title:text('Imported business records','导入业务记录')};return {key:'definition',title:text('See metric definition','参见指标定义')};}
 function dictionaryTerm(){return String(params.get('term')||'').trim().slice(0,200);}
 function definitionText(metric){return label(metric.description)||label(metric.definition)||metric.formula||'—';}
 function dictionaryMatches(metric,term){if(!term)return true;const values=[metric.key,metric.formula,...['label','description','definition'].flatMap(key=>typeof metric[key]==='object'&&metric[key]?[metric[key].en,metric[key].zh]:[metric[key]])];return values.some(value=>typeof value==='string'&&value.toLowerCase().includes(term.toLowerCase()));}
 function dictionaryHighlight(value,term){const content=String(value??''),needle=term.toLowerCase();if(!needle)return esc(content);const folded=content.toLowerCase();let result='',offset=0,index=folded.indexOf(needle);while(index!==-1){result+=esc(content.slice(offset,index))+'<mark>'+esc(content.slice(index,index+term.length))+'</mark>';offset=index+term.length;index=folded.indexOf(needle,offset);}return result+esc(content.slice(offset));}
 function dictionaryMatchContext(metric,term){if(!term)return '';const needle=term.toLowerCase(),visible=[metricName(metric),metric.key,definitionText(metric)];if(visible.some(value=>String(value).toLowerCase().includes(needle)))return '';const candidates=['label','description','definition'].flatMap(key=>typeof metric[key]==='object'&&metric[key]?['en','zh'].map(lang=>({value:metric[key][lang],lang})):[]);candidates.push({value:metric.formula,lang:'en'});const match=candidates.find(item=>typeof item.value==='string'&&item.value.toLowerCase().includes(needle));return match?'<div class="analytics-dictionary-match">'+esc(text('Matched text: ','匹配内容：'))+'<span lang="'+match.lang+'">'+dictionaryHighlight(match.value,term)+'</span></div>':'';}
 function dictionaryCount(rows,total){return text(number(rows)+' of '+number(total)+' '+(total===1?'indicator':'indicators'),number(rows)+' / '+number(total)+' 项指标');}
 function dictionaryResults(rows,term){if(!rows.length)return '<div class="analytics-empty analytics-dictionary-empty"><h3>'+esc(text('No matching indicators','没有匹配的指标'))+'</h3><p>'+esc(text('Try another name, definition or key, or clear the search.','请尝试其他名称、定义或标识，或清除搜索。'))+'</p></div>';return '<div class="analytics-table-wrap"><table class="analytics-table analytics-dictionary-table" role="table" aria-describedby="analytics-dictionary-count"><thead role="rowgroup"><tr role="row">'+[text('Metric','指标'),text('Definition / formula','定义 / 公式'),text('Unit','单位'),text('Aggregation','聚合规则'),text('Source','来源')].map((name,index)=>'<th scope="col" role="columnheader" id="analytics-dictionary-column-'+index+'">'+esc(name)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+rows.map(metric=>{const source=metricSource(metric),active=metric.key===params.get('definition');return '<tr role="row" id="analytics-definition-'+valueAttr(metric.key)+'" data-definition-key="'+valueAttr(metric.key)+'" data-definition-source="'+source.key+'"'+(active?' data-definition-current="true"':'')+' tabindex="-1"><th scope="row" role="rowheader" id="analytics-definition-'+valueAttr(metric.key)+'-name"><strong>'+dictionaryHighlight(metricName(metric),term)+'</strong></th><td role="cell" headers="analytics-definition-'+valueAttr(metric.key)+'-name analytics-dictionary-column-1" class="analytics-dictionary-description">'+dictionaryHighlight(definitionText(metric),term)+dictionaryMatchContext(metric,term)+'</td><td role="cell" headers="analytics-definition-'+valueAttr(metric.key)+'-name analytics-dictionary-column-2" data-label="'+valueAttr(text('Unit','单位'))+'">'+esc(unitName(metric.unit))+'</td><td role="cell" headers="analytics-definition-'+valueAttr(metric.key)+'-name analytics-dictionary-column-3" data-label="'+valueAttr(text('Aggregation','聚合规则'))+'">'+esc(aggregationName(metric.aggregation))+'</td><td role="cell" headers="analytics-definition-'+valueAttr(metric.key)+'-name analytics-dictionary-column-4" data-label="'+valueAttr(text('Source','来源'))+'">'+esc(source.title)+'</td></tr>';}).join('')+'</tbody></table></div>';}
 function dictionaryRows(all,term,source=''){return all.filter(metric=>(!source||metricSource(metric).key===source)&&dictionaryMatches(metric,term));}
 function dictionarySource(all,category){return category&&all.some(metric=>metricSource(metric).key===category)?category:'';}
 function dictionarySourceButtons(all,active){
  const names={aggregate_import:['Observations','汇总观测'],derived_import:['Derived metrics','派生指标'],enquiry_records:['Enquiries','询盘'],anonymous_events:['Website events','网站事件'],workspace_records:['Workspace records','工作区记录'],business_import:['Business imports','业务导入'],definition:['Definitions','指标定义']};
  const sources=new Map([['',text('All sources','全部来源')]]);
  for(const metric of all){const source=metricSource(metric);if(!sources.has(source.key))sources.set(source.key,text(...names[source.key]));}
  return '<div class="analytics-dictionary-sources" role="group" aria-label="'+valueAttr(text('Filter definitions by source','按来源筛选定义'))+'">'+[...sources].map(([key,name])=>action(name,'dictionary-source','data-definition-category="'+valueAttr(key)+'" aria-pressed="'+(key===active)+'"')).join('')+'</div>';
 }
 function dictionary(){
  const all=dictionaryMetrics(),term=dictionaryTerm(),source=dictionarySource(all,params.get('definition_source')),rows=dictionaryRows(all,term,source);
  return panel(text('Metric definitions','指标定义'),'<form class="analytics-dictionary-search" data-analytics-form="dictionary" role="search"><label for="analytics-dictionary-search">'+esc(text('Find an indicator','查找指标'))+'</label><div><input id="analytics-dictionary-search" data-analytics-dictionary-search type="search" name="term" maxlength="200" value="'+valueAttr(term)+'" placeholder="'+valueAttr(text('Name, definition or key','名称、定义或标识'))+'" aria-controls="analytics-dictionary-results" aria-describedby="analytics-dictionary-help" autocomplete="off">'+action(text('Clear search','清除搜索'),'clear-dictionary',(!term?'hidden':''))+'</div>'+dictionarySourceButtons(all,source)+'<p id="analytics-dictionary-help" class="sr-only">'+esc(text('Search English or Chinese definitions. Escape clears the search.','支持中英文定义搜索，按 Escape 清除搜索。'))+'</p></form><p class="analytics-dictionary-count" id="analytics-dictionary-count" data-analytics-dictionary-count role="status" aria-live="polite">'+esc(dictionaryCount(rows.length,all.length))+'</p><div id="analytics-dictionary-results" data-analytics-dictionary-results>'+dictionaryResults(rows,term)+'</div>');
 }
 function updateDictionarySearch(input,clear=false,category=params.get('definition_source')||''){
  if(view().key!=='dictionary'||!input||!page.contains(input)||controller?.signal.aborted)return;
  if(clear)input.value='';
  const all=dictionaryMetrics(),source=dictionarySource(all,category),term=String(input.value||'').trim().slice(0,200),next=new URLSearchParams(params);
  if(term)next.set('term',term);else next.delete('term');
  if(source)next.set('definition_source',source);else next.delete('definition_source');
  next.delete('definition');params=next;state.params=new URLSearchParams(next);state.renderedHash=href(next);globalThis.history?.replaceState(null,'',state.renderedHash);
  const rows=dictionaryRows(all,term,source),results=page.querySelector('[data-analytics-dictionary-results]'),count=page.querySelector('[data-analytics-dictionary-count]');
  if(results)results.innerHTML=dictionaryResults(rows,term);
  if(count)count.textContent=dictionaryCount(rows.length,all.length);
  const button=page.querySelector('[data-analytics-action="clear-dictionary"]');
  if(button)button.hidden=!term;
  for(const choice of page.querySelectorAll('[data-definition-category]'))choice.setAttribute('aria-pressed',String(choice.dataset.definitionCategory===source));
  syncNavigation();
  if(clear)input.focus({preventScroll:true});
 }
 function revealDefinition(seq){if(!current(seq)||!params.get('definition')||dictionaryTerm())return;const active=document.activeElement;if(active?.isConnected&&active!==document.body&&active!==document.documentElement&&!page.contains(active))return;const row=[...page.querySelectorAll('[data-definition-key]')].find(row=>row.dataset.definitionKey===params.get('definition'));if(row){row.focus({preventScroll:true});row.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});}}
 function unitName(unit){return ({count:text('Count','数量'),minor:text('Currency minor unit','币种最小单位'),ratio:text('Ratio · 0–1','比例 · 0–1'),hours:text('Hours','小时')})[unit]||unit||'—';}
 function aggregationName(value){return ({sum:text('Sum within scope','范围内求和'),ratio:text('Sum numerator ÷ sum denominator','分子合计 ÷ 分母合计'),weighted_ratio:text('Weighted ratio','加权比例'),weighted:text('Weighted average','加权平均'),snapshot:text('Current state snapshot','当前状态快照'),period_exact:text('Exact full-period observation','完整周期观测'),average:text('Average','平均值'),last:text('Latest observation','最新观测'),non_additive:text('Not additive','不可直接相加')})[value]||value||'—';}
 function guide(){const steps=[['01',text('Connect a source','连接来源'),text('Use your imported orders, payments and enquiries. For visitor, keyword or campaign measures, import non-personal aggregate observations from your analytics provider.','使用已导入的订单、付款与询盘。访客、关键词及广告指标可从分析平台导出非个人信息的汇总观测数据。'),'<a class="text-link" href="#sources">'+esc(text('Open data sources','打开数据来源'))+icon('arrow-right')+'</a>'],['02',text('Set the business scope','设置业务范围'),text('Choose inclusive business dates, source and currency. Previous-period comparison uses a preceding period of equal length; peer results appear only when matching observations exist.','选择包含起止日的业务日期、来源与币种。上一周期使用等长的前置范围；仅在存在同口径观测时显示同行对比。'),'<a class="text-link" href="'+valueAttr(href(new URLSearchParams({view:'overview'})))+'">'+esc(text('Explore overview','查看经营总览'))+icon('arrow-right')+'</a>'],['03',text('Inspect before acting','先核实，再决策'),text('Use the chart inspector, legend and range controls, then open exact data or drill into the same filtered scope. Missing observations are shown as unavailable, never invented as zero.','使用图表读数、图例与范围控件，展开精确数据或下钻同一筛选范围。缺少观测会明确标为不可用，不会虚构为零。'),'<a class="text-link" href="'+valueAttr(href(new URLSearchParams({view:'dictionary'})))+'">'+esc(text('Read metric definitions','阅读指标定义'))+icon('arrow-right')+'</a>'],['04',text('Build your own dashboard','建立自定义看板'),text('Select indicators, choose board or table mode and share the page URL with its scope. Downloads use the same metric and filter definitions.','选择指标与看板或表格模式，通过页面 URL 保留当前范围。下载使用相同的指标与筛选口径。'),'<a class="text-link" href="'+valueAttr(href(new URLSearchParams({view:'map'})))+'">'+esc(text('Customize dashboard','自定义看板'))+icon('arrow-right')+'</a>'],
  ['05',text('Compare markets','比较市场'),text('Filter by country and browse the exact order, enquiry and acquisition results for that market.','按国家筛选，查看该市场的精确订单、询盘和获客指标。'),'<a class="text-link" href="'+valueAttr(href(new URLSearchParams({view:'market'})))+'">'+esc(text('Open market analysis','查看市场分析'))+icon('arrow-right')+'</a>'],
  ['06',text('Review traffic sources','检查流量来源'),text('Expand a reported channel to inspect its measured trend, or open enquiry attribution for native website submissions.','展开已报告渠道查看实际观测趋势，或查看官网提交询盘的归因。'),'<a class="text-link" href="'+valueAttr(href(new URLSearchParams({view:'traffic'})))+'">'+esc(text('Open traffic sources','查看流量来源'))+icon('arrow-right')+'</a>']
 ];return '<div class="analytics-guide-grid">'+steps.map(([step,title,description,link])=>'<section class="analytics-guide-step"><small>'+step+'</small><h2>'+esc(title)+'</h2><p>'+esc(description)+'</p>'+link+'</section>').join('')+'</div>'+panel(text('Import boundary','导入边界'),'<div class="analytics-panel-body"><p class="note-copy">'+esc(text('Aggregate CSV only: at most 500 rows and 1 MiB per file. Do not include names, email addresses, IP addresses, personal identifiers, URLs or spreadsheet formulas. Preview validation runs before a commit; matching file hashes prevent repeated imports.','仅导入汇总 CSV：每个文件最多 500 行、1 MiB。请勿包含姓名、邮箱、IP、个人标识、网址或电子表格公式。提交前先验证预览，相同文件哈希用于防止重复导入。'))+'</p>'+download('adviser/template.csv',text('Download aggregate template','下载汇总模板'),'gyutron-aggregate-metrics.csv')+'</div>');}
 function shopDataNavigation(){
  const selected=params.get('shop_view')||'store';
  return '<nav class="analytics-shop-data-nav" aria-label="'+valueAttr(text('Shop data views','店铺数据视图'))+'">'+[['store',text('Store data','店铺数据')],['products',text('Product data','商品数据')]].map(([key,title])=>{
   const next=scopedParams();if(key==='products')next.set('shop_view',key);else next.delete('shop_view');
   if(key===selected)for(const field of ['page','limit'])if(params.has(field))next.set(field,params.get(field));
   return '<a data-shop-view="'+key+'" href="'+valueAttr(href(next))+'"'+(key===selected?' aria-current="page"':'')+'>'+esc(title)+'</a>';
  }).join('')+'</nav>';
 }
 function shopProductData(){
  const table=packet.table||{},events={'product.viewed':['product_views','Product views','商品浏览'],'cart.added':['cart_additions','Cart additions','加入购物车'],'quote.requested':['quote_requests','Quote requests','报价请求']};
  const rows=table.rows||[];
  if(!rows.length)return panel(text('Activity by product','各商品活动'),tableContent(table));
  const body=rows.map(row=>{
   const event=Object.hasOwn(events,row.event_type)?events[row.event_type]:null,name=String(row.product||'—');
   const data={view:'shop',metric:event?.[0],product:row.product};
   const title=text('View data for ','查看明细：')+name+' · '+(event?text(event[1],event[2]):row.event_type||'');
   const details=event&&row.product?action(text('View data','查看数据'),'table-drill','aria-label="'+valueAttr(title)+'" data-payload="'+valueAttr(JSON.stringify(data))+'"',false,false,'arrow-right'):'';
   return '<tr><th scope="row">'+esc(name)+'</th><td class="shop-event-label" data-event="'+valueAttr(event?.[0]||'')+'">'+esc(event?text(event[1],event[2]):row.event_type||'—')+'</td><td class="analytics-number">'+esc(number(row.count))+'</td><td class="shop-event-action">'+details+'</td></tr>';
  }).join('');
  const headings=[text('Product / SKU','商品 / SKU'),text('Event','事件'),text('Recorded events','已记录次数')];
  return panel(text('Activity by product','各商品活动'),'<div class="analytics-shop-product-list"><table class="analytics-table"><thead><tr>'+headings.map((name,i)=>'<th scope="col"'+(i===2?' class="analytics-number"':'')+'>'+esc(name)+'</th>').join('')+'<th scope="col"><span class="sr-only">'+esc(text('Actions','操作'))+'</span></th></tr></thead><tbody>'+body+'</tbody></table></div>'+tableFooter(table.meta||{},rows.length));
 }
 function shopPerformance(primaryHtml){
  const toolbar='<div class="analytics-shop-toolbar"><h2 id="analytics-shop-performance-title">'+esc(text('Traffic and engagement','流量与互动'))+'</h2><div class="analytics-shop-chart-actions">'+inlineTrendDatePicker(true)+primaryChartPicker()+definitionEntry()+'</div></div>';
  return '<section class="analytics-shop-performance" aria-label="'+valueAttr(text('Shop performance','店铺表现'))+'">'+shopDataNavigation()+(params.get('shop_view')==='products'?shopProductData():toolbar+metrics()+primaryHtml)+'</section>';
 }
 function deliveryRefundOrders(){
  const title=text('Refunded orders','退款订单'),description=text('Current order status · grouped by order creation date','按订单创建日期筛选，统计当前退款状态');
  const points=packet.charts?.find(chart=>chart.id==='order-status')?.series?.find(series=>series.key==='self')?.points;
  if(packet.coverage?.domains?.commerce?.available!==true||!Array.isArray(points)||points.some(point=>!point.drill?.status||!/^\d+$/.test(String(point.value_exact)))){
   return panel(title,'<p class="analytics-panel-body">'+esc(text('Order status is unavailable for this scope.','当前范围没有可用的订单状态数据。'))+'</p>','',description);
  }
  const totals={refunded:0n,partially_refunded:0n};
  for(const point of points){
   const status=point.drill?.status;
   if(Object.hasOwn(totals,status))totals[status]+=BigInt(point.value_exact);
  }
  const entries=[['refunded',text('Fully refunded','全额退款')],['partially_refunded',text('Partially refunded','部分退款')]];
  const rows=entries.map(([status,name])=>{
   const total=totals[status],scope=drillParams({...packet.filters,metric:'orders',status});
   const rowsLink=total>0n?'<a class="text-link" data-refund-orders="'+status+'" href="'+valueAttr(href(scope))+'" aria-label="'+valueAttr(name+' · '+text('View orders','查看订单'))+'">'+esc(text('View orders','查看订单'))+icon('arrow-right')+'</a>':'';
   return '<div data-refund-status="'+status+'"><dt>'+esc(name)+'</dt><dd>'+esc(number(total))+rowsLink+'</dd></div>';
  });
  return panel(title,'<dl class="analytics-refund-summary">'+rows.join('')+'</dl>','',description);
 }
 function chartsAndTables(){
  const list=packet.charts||[],key=view().key,primary=selectedChart();
  const primaryHtml=primary?(chartView()==='table'?chartHistory(primary):chartPanel(primary,list.indexOf(primary),true)):panel(text('Chart data','图表数据'),empty(text('No chart observations','暂无图表观测'),text('Connect the required source or choose another scope.','请补充所需来源或选择其他范围。')));
  const supporting=primary?list.filter(chart=>chart!==primary&&chart.kind!=='line').slice(0,2):[];
  const detailFirst=detailFirstViews.has(key);
  const activeChart=key==='shop'?shopPerformance(primaryHtml):detailFirst?'<section class="analytics-detail-trends" aria-labelledby="analytics-detail-trends-title"><header class="analytics-panel-header"><h2 id="analytics-detail-trends-title" tabindex="-1">'+esc(text('Trends','趋势'))+'</h2><div class="analytics-panel-actions">'+inlineTrendDatePicker(true)+primaryChartPicker()+definitionEntry()+'</div></header>'+primaryHtml+'</section>':supporting.length?'<div class="analytics-primary-chart">'+primaryHtml+'</div>':primaryHtml;
  if(key==='shop'&&params.get('shop_view')==='products')return activeChart+definitions();
  const chartsHtml=activeChart+(supporting.length?'<div class="analytics-two">'+supporting.map(chart=>chartPanel(chart,list.indexOf(chart))).join('')+'</div>':'');
  const titles={overview:['Operating detail','经营明细'],shop:['Shop performance detail','店铺表现明细'],trade:['Trading and payment detail','交易与付款明细'],delivery:['Fulfilment detail','履约明细'],team:['Attributed team results','已归属团队结果'],market:['Market comparison detail','市场对比明细'],products:['Product performance detail','产品表现明细'],keywords:['Keyword performance detail','关键词表现明细'],traffic:['Submitted enquiry attribution','已提交询盘归因'],profiles:['Aggregate audience segments','汇总受众分组'],advertising:['Read-only campaign results','只读广告结果']};
  const channels=key==='traffic'?trafficChannels():'',nativeTraffic=key==='traffic'&&(packet.table?.columns||[]).some(column=>column.key==='utm_medium');
  let details=key==='delivery'?deliveryRefundOrders():channels;
  if(key==='visitors')details+=visitorObservations();
  else if(!(channels&&(!packet.table?.rows?.length||!nativeTraffic)))details+=panel(text(...(titles[key]||['Data detail','数据明细'])),tableContent(packet.table||{}),'',key==='traffic'?text('Recorded native enquiry submissions grouped by UTM fields, separate from imported channel observations.','原生询盘提交按 UTM 字段分组，与导入渠道观测分开。'):'');
  return (detailFirst?details+chartsHtml:chartsHtml+details)+definitions();
 }
 function revealShopMetric(){
  const strip=page.querySelector('.analytics-shop-metric-strip');
  if(!strip||strip.clientWidth>=strip.scrollWidth)return;
  const card=strip.querySelector('[data-chart-active="true"]');
  if(!card?.getBoundingClientRect)return;
  const bounds=strip.getBoundingClientRect(),active=card.getBoundingClientRect();
  if(active.left<bounds.left)strip.scrollLeft+=active.left-bounds.left;
  else if(active.right>bounds.right)strip.scrollLeft+=active.right-bounds.right;
 }
 function renderPacket(seq){
  const key=view().key;
  const results=key==='map'?'<div data-analytics-dashboard>'+renderDashboard()+'</div>':key==='ai'?recommendations():(key==='shop'?'':metrics())+chartsAndTables();
  const scope=filters()+coverage();
  chrome((key==='map'&&!overviewHost?mapScopeNotice():'')+(key==='shop'?'<div class="analytics-shop-scope-bar">'+scope+'</div>':scope)+results,pageActions());
  if(key==='shop')revealShopMetric();
  mountCharts(seq);
 }
 function renderDashboardPresentation(seq){
  const target=page.querySelector('[data-analytics-dashboard]');
  if(!target){renderPacket(seq);return;}
  const active=document.activeElement;
  const focus=active&&target.contains(active)?active.dataset:undefined;
  const currencyKey=focus&&active.closest('.analytics-currency-details')?active.closest('[data-metric-key]')?.dataset.metricKey:undefined;
  target.innerHTML=renderDashboard();
  const actions=page.querySelector('.analytics-content .heading-actions');
  if(actions)actions.innerHTML=(overviewHost?definitionEntry():'')+pageActions();
  const downloadSlot=page.querySelector('[data-map-download]');
  if(downloadSlot)downloadSlot.outerHTML=mapDownload();
  const notice=page.querySelector('.analytics-map-notice');if(notice)notice.outerHTML=mapScopeNotice();
  for(const button of page.querySelectorAll('.analytics-map-view-switch button'))button.setAttribute('aria-pressed',String(button.dataset.analyticsAction===mapBoardMode()));
  const matches=[...target.querySelectorAll('button[data-analytics-action]')];
  const replacement=focus&&matches.find(button=>{
   const disclosure=button.closest('.analytics-currency-details');
   return button.dataset.analyticsAction===focus.analyticsAction&&button.dataset.chart===focus.chart&&(!disclosure||disclosure.open);
  });
  const summary=currencyKey&&[...target.querySelectorAll('.analytics-money-family')].find(item=>item.dataset.metricKey===currencyKey)?.querySelector('summary');
  (replacement||summary)?.focus({preventScroll:true});
  syncNavigation();mountCharts(seq);
 }
 function renderPrimaryPresentation(seq){const target=page.querySelector('.analytics-main-chart-panel'),primary=selectedChart();if(!target||!primary){renderPacket(seq);return;}target.outerHTML=chartView()==='table'?chartHistory(primary):chartPanel(primary,packet.charts.indexOf(primary),true);for(const button of page.querySelectorAll('[data-analytics-action="chart-view"]'))button.setAttribute('aria-pressed',String(button.dataset.chartView===chartView()));syncNavigation();if(view().key==='traffic')renderTrafficSection();mountCharts(seq);}
 function recommendations(){const rows=packet.recommendations||[],terms={product_views:['Product views','产品浏览'],cart_additions:['Cart additions','加购'],quote_requests:['Quote requests','报价请求'],purchased_units:['Purchased units','购买件数']};const content=rows.length?'<div class="analytics-recommendations">'+rows.map((row,index)=>{const key=String(row.sku||row.product),status=reviews.get(key);return '<article class="analytics-recommendation" data-review-state="'+valueAttr(status||'new')+'"><div class="analytics-recommendation-title"><div><span class="cell-sub">'+esc(row.sku||row.product)+'</span><h3>'+esc(row.title||row.product||row.sku)+'</h3></div><span class="analytics-recommendation-score">'+esc(text('Signal score','信号得分'))+' <strong>'+esc(number(row.score_exact))+'</strong></span></div><dl class="analytics-recommendation-evidence">'+(row.evidence||[]).map(item=>'<div><dt>'+esc(terms[item.metric]?text(...terms[item.metric]):item.metric)+'</dt><dd>'+esc(number(item.value_exact))+'</dd></div>').join('')+'</dl><div class="analytics-row-actions">'+action(status==='reviewed'?(state.testMode?text('Saved for this test session','已存至本次演示'):reviewStorageAvailable?text('Saved in this browser','已保存至本浏览器'):text('Saved for this session','已存至当前会话')):text('Save for review','保存待审'),'review-save','data-index="'+index+'"',false,status==='reviewed','check')+action(status==='hidden'?text('Show candidate','显示候选'):text('Hide candidate','屏蔽候选'),'review-hide','data-index="'+index+'"',false,false,status==='hidden'?'eye':'archive')+(row.drill?action(text('Inspect evidence','查看证据'),'recommendation-drill','data-index="'+index+'"',false,false,'arrow-right'):'')+'</div>'+(status?'<p class="analytics-review-note">'+esc(state.testMode?text('Test mode review only; reset when this page is reloaded.','仅演示审阅，重新加载页面后重置。'):text('Browser preference only. Product placement and advertising are unchanged.','仅本浏览器偏好，不改变产品展示或广告投放。'))+'</p>':'')+'</article>';}).join('')+'</div>':empty(text('No recommendation candidates','暂无推荐候选'),text('Candidates require exact product identifiers and recorded product engagement or purchase signals.','候选需有准确产品标识，以及已记录的浏览、加购、报价或购买信号。'));return '<details class="analytics-review-boundary"><summary>'+icon('circle-help')+'<strong>'+esc(text('Browser review only','仅本浏览器审阅'))+'</strong><span>'+esc(text('No publishing or advertising','不发布、不投放'))+'</span>'+icon('chevron-down')+'</summary><p>'+esc(text('The score uses recorded views, cart additions, quote requests and purchased units. Saving and hiding are browser preferences only; this workspace does not enable an external service or place products or advertisements.','评分使用已记录的浏览、加购、报价请求与购买件数。保存与屏蔽仅为浏览器偏好，不开通外部服务，不展示投放产品或广告。'))+'</p></details>'+panel(text('Evidence-backed product candidates','有证据的产品候选'),content)+definitions();}
 function saveReview(index,hidden){const row=packet?.recommendations?.[index];if(!row)return;const key=String(row.sku||row.product);if(hidden&&reviews.get(key)==='hidden')reviews.delete(key);else reviews.set(key,hidden?'hidden':'reviewed');if(!state.testMode){try{while(reviews.size>500)reviews.delete(reviews.keys().next().value);localStorage.setItem(reviewKey,JSON.stringify(Object.fromEntries(reviews)));reviewStorageAvailable=true;}catch{reviewStorageAvailable=false;toast(text('The preference could not be saved. It remains available for this session.','偏好未能持久保存，仅在当前会话保留。'));}}renderPacket(generation);}
 function normalizeCatalog(response){const data=response?.data||response||{};return Array.isArray(data)?data:{...data,metrics:data.metrics||data.catalog||[]};}
 async function loadSources(signal){const rows=[];for(let pageNumber=1;pageNumber<=100;pageNumber++){const response=await request('sources?page='+pageNumber+'&limit=100',{signal});rows.push(...(response.data||[]));if((response.data||[]).length<100||rows.length>=Number(response.meta?.total||rows.length))break;}return rows;}
 function presentationScope(input){
  const scope=new URLSearchParams(input);scope.delete('chart_view');scope.delete('shop_view');scope.delete('chart');
  if(scope.get('view')==='map'){scope.delete('mode');}
  scope.sort();return scope.toString();
 }
 function packetContext(){return JSON.stringify([state.lang,Boolean(state.testMode),state.principal?.id,state.principal?.role]);}
 function mapPeerScope(filters){return JSON.stringify(Object.entries(filters||{}).filter(([key])=>key!=='compare').sort(([a],[b])=>a.localeCompare(b)));}
 function comparableMapChart(chart,alternate){
  if(!alternate||chart.unit!==alternate.unit||chart.currency!==alternate.currency||chart.kind!==alternate.kind)return false;
  const selfSignature=item=>JSON.stringify((item.series||[]).find(series=>series.key==='self')?.points.map(point=>[chartPointKey(point),point.value_exact,mapDatePoint(point)?.key]));
  return Boolean((chart.series||[]).some(series=>series.key==='self'))&&selfSignature(chart)===selfSignature(alternate);
 }
 function matchedMapPeerPoints(chart,series){
  const baseline=chartPoints(chart.series.find(item=>item.key==='self'));
  return (series.points||[]).every(point=>{
   if(point.value_exact===null||point.value_exact===undefined)return true;
   const observed=baseline.get(chartPointKey(point))?.drill,peer=point.drill;
   return observed&&peer&&peer.series===series.key&&['metric','source_id','currency','bucket_from','bucket_to'].every(key=>(observed[key]||'')===(peer[key]||''));
  });
 }
 async function includePeerComparison(primary,seq,baseQuery){
  if(view().key!=='map'&&shopCompareSelection()!=='peer_both')return primary;
  const comparison=baseQuery.get('compare'),alternate=comparison==='peer_average'?'peer_leader':comparison==='peer_leader'?'peer_average':null;
  if(!alternate||!primary.capabilities?.peer_comparison?.series?.includes(alternate))return primary;
  const extraQuery=new URLSearchParams(baseQuery);extraQuery.set('compare',alternate);
  try{
   const result=await request('adviser?'+extraQuery),extra=result.data||{};
   if(!current(seq)||mapPeerScope(primary.filters)!==mapPeerScope(extra.filters))return primary;
   const extraCharts=new Map((extra.charts||[]).map(chart=>[chart.id,chart]));
   const charts=(primary.charts||[]).map(chart=>{
    const match=extraCharts.get(chart.id);
    if(!comparableMapChart(chart,match))return chart;
    const series=match.series.find(item=>item.key===alternate);
    if(!series||!matchedMapPeerPoints(chart,series)||chart.series.some(item=>item.key===alternate))return chart;
    const order=['self','peer_average','peer_leader'];
    return {...chart,series:[...chart.series,series].sort((a,b)=>order.indexOf(a.key)-order.indexOf(b.key))};
   });
   const extraMetrics=new Map((extra.metrics||[]).map(metric=>[metric.key+'|'+(metric.currency||''),metric]));
   const metrics=(primary.metrics||[]).map(metric=>{
    const match=extraMetrics.get(metric.key+'|'+(metric.currency||''));
    const sameCoverage=JSON.stringify(metric.coverage??null)===JSON.stringify(match?.coverage??null);
    return match?.comparison?.basis===alternate&&match.value_exact===metric.value_exact&&match.status===metric.status&&sameCoverage&&match.comparison.value_exact!==null?{...metric,mapPeerComparison:match.comparison}:metric;
   });
   return {...primary,charts,metrics};
  }catch{return primary;}
 }
 async function loadMapOverview(baseQuery,seq){
  if(overviewHost||view().key!=='map'||!baseQuery.has('metrics'))return undefined;
  const selected=baseQuery.get('metrics').split(',');
  if(selected.length===mapOverviewMetrics.length&&mapOverviewMetrics.every(key=>selected.includes(key)))return undefined;
  const scope=new URLSearchParams(baseQuery);scope.delete('metrics');
  try{
   const response=await request('adviser?'+scope);if(!current(seq)||!response.data)return null;
   return await includePeerComparison(response.data,seq,scope);
  }catch{return null;}
 }
 function pendingFocus(intent,requested){return intent&&!intent.cancelled&&intent.scope===requested.toString()&&intent.origin.isConnected&&page.contains(intent.origin)&&document.activeElement===intent.origin?intent:null;}
 async function loadPage(next,signal,host=null){const previousHost=overviewHost;overviewHost=host;const requested=new URLSearchParams(next);if(!ANALYTICS_VIEWS.some(item=>item.key===requested.get('view')))requested.set('view','overview');if(requested.get('chart_view')!=='table')requested.delete('chart_view');const restoration=pendingFocus(chartFocusIntent,requested),viewRestoration=pendingFocus(chartViewIntent,requested);chartFocusIntent=null;chartViewIntent=null;
  if(requested.get('view')!=='shop'||requested.get('shop_view')!=='products')requested.delete('shop_view');
  const mapPresentation=requested.get('view')==='map',shopPresentation=requested.get('view')==='shop';
  if(!shopPresentation||requested.get('compare')!=='peer_average'||requested.get('shop_peers')!=='both')requested.delete('shop_peers');
  const appliedDateSelection=dateSelection?.scope===dateScopeKey(requested)&&dateSelection.context===packetContext()?dateSelection:null;
  dateSelection=null;
  const previousShopMode=loadedParams?.get('shop_view'),metricChanged=loadedParams?.get('chart')!==requested.get('chart');
  const focusedShopLink=shopPresentation&&document.activeElement?.dataset?.shopView;
  const presentationKeys=mapPresentation?['mode','chart','chart_view']:shopPresentation?['shop_view','chart_view','chart']:['chart_view','chart'];
  const reused=packet&&Array.isArray(packet.charts)&&loadedParams&&loadedContext===packetContext()&&previousHost===host&&(host||page).querySelector(host?'[data-overview-analytics]':'.analytics-workspace .analytics-content')&&presentationScope(loadedParams)===presentationScope(requested)&&presentationKeys.some(key=>loadedParams.get(key)!==requested.get(key))?packet:null;
  deactivate();chartFocusRestoration=restoration;chartViewRestoration=viewRestoration;destroyed=false;const seq=generation;params=requested;controller=new AbortController();const ownedController=controller;externalSignal=signal;externalAbort=()=>{ownedController.abort();if(ownedController===controller){busy=false;disposeTrafficTrend();charts.disposeAll();}};if(signal?.aborted)controller.abort();else signal?.addEventListener('abort',externalAbort,{once:true});packet=reused;
  if(!reused){mapDatePage=0;mapOverviewPacket=undefined;chrome('<div class="loading-state"><span class="loading-bar" aria-label="'+valueAttr(text('Loading analysis','正在加载分析'))+'"></span></div>');}
  try{if(reused){if(!current(seq))return;loadedParams=new URLSearchParams(params);if(mapPresentation)renderDashboardPresentation(seq);else if(metricChanged||(shopPresentation&&previousShopMode!==requested.get('shop_view'))){renderPacket(seq);restoreChartFocus(restoration,seq);if(focusedShopLink)page.querySelector('[data-shop-view="'+(requested.get('shop_view')||'store')+'"]')?.focus({preventScroll:true});}else{renderPrimaryPresentation(seq);restoreChartViewFocus(viewRestoration,seq);}return;}
   if(isOrderQueue()){
    const id=params.get('order_id'), endpoint=id?'records/orders/'+encodeURIComponent(id):'records?'+orderQueue.query(params);
    const [response,sourceRows]=await Promise.all([request(endpoint),loadSources(controller.signal)]);
    if(!current(seq))return;
    sources=sourceRows;
    chrome(id?orderQueue.detail(params,sources,response.data):orderQueue.list(params,sources,response));
    return;
   }
   const [catalogResponse,sourceRows]=await Promise.all([request('adviser/catalog'),loadSources(controller.signal)]);if(!current(seq))return;catalog=normalizeCatalog(catalogResponse);sources=sourceRows;
   if(params.get('import')==='1'){if(canImport())renderImport();else chrome(empty(text('Read-only access','只读权限'),text('Only workspace owners and managers can import aggregate observations.','仅工作区管理员与经理可导入汇总观测。')));return;}if(view().key==='guide'){chrome(guide());return;}if(view().key==='dictionary'){chrome(dictionary(),dictionaryBack());revealDefinition(seq);return;}
   if(params.get('entity'))return loadLegacy(seq);if(params.get('drill')==='1'||params.get('metric')&&params.has('bucket_from'))return loadDrill(seq);
   const scope=query();
   const [response,overview]=await Promise.all([request('adviser?'+scope),loadMapOverview(scope,seq)]);if(!current(seq))return;
   const data=await includePeerComparison(response.data||{},seq,scope);if(!current(seq))return;
   packet=data;mapOverviewPacket=overview;loadedParams=new URLSearchParams(params);loadedContext=packetContext();renderPacket(seq);restoreChartFocus(restoration,seq);restoreChartViewFocus(viewRestoration,seq);
   if(appliedDateSelection){
    const {channel,source,metric}=appliedDateSelection;
    const index=metric?trafficChannelRecords.findIndex(row=>row.channel===channel&&row.sourceId===source&&row.points.has(metric)):-1;
    if(index>=0)await loadTrafficTrend(index,metric);
    const selector=appliedDateSelection.atChart?'[data-chart-date-picker]':index>=0?'[data-analytics-traffic-trend]':'';
    const target=page.querySelector((selector?selector+' ':'')+'.analytics-date-filter>summary');
    if(current(seq)&&target&&[document.body,document.documentElement].includes(document.activeElement)){
     if(appliedDateSelection.atChart)target.scrollIntoView({block:'nearest',behavior:'instant'});
     target.focus({preventScroll:true});
    }
   }
  }catch(error){if(!current(seq)||error.name==='AbortError')return;if(isOrderQueue()){chrome('<div class="error-banner" role="alert">'+esc(error.message||text('Orders could not be loaded.','暂时无法加载订单。'))+'</div>'+action(text('Retry','重试'),'retry','',false,false,'refresh-cw')+' <a href="'+valueAttr(href(orderQueue.scope(params,{order_id:null,page:null})))+'">'+esc(orderQueue.title(params))+'</a>');return;}chrome(filters()+'<div class="error-banner" role="alert">'+esc(error.message||text('Analysis could not be loaded.','暂时无法加载分析。'))+'</div>'+empty(text('Analysis unavailable','分析暂时不可用'),text('Your filter scope is retained. Retry when the connection is available.','当前筛选范围已保留，连接恢复后可重试。'),action(text('Retry','重试'),'retry','',false,false,'refresh-cw')));}
  finally{if(chartFocusRestoration===restoration)chartFocusRestoration=null;if(chartViewRestoration===viewRestoration)chartViewRestoration=null;}
 }
 async function loadDrill(seq){const q=new URLSearchParams();for(const key of drillKeys)if(params.get(key))q.set(key,params.get(key));const response=await request('adviser/drill?'+q);if(!current(seq))return;const table=response.data||{};packet={filters:table.filters||{},capabilities:{}};let back=scopedParams();
  if(params.get('view')==='shop'&&params.get('shop_view')==='products'&&params.has('shop_return')){
   const origin=new URLSearchParams(params.get('shop_return'));if(origin.get('view')==='shop'&&origin.get('shop_view')==='products'){back=scopedParams(origin);for(const key of ['page','limit'])if(/^\d+$/.test(origin.get(key)||''))back.set(key,origin.get(key));}
  }
  chrome(filters()+panel(text('Underlying metric data','指标数据明细'),tableContent(table),'<a class="button" href="'+valueAttr(href(back))+'">'+icon('arrow-left')+esc(text('Back to analysis','返回分析'))+'</a>'+ (canExport()?download('adviser/export.csv?'+q,text('Export this scope','导出当前范围')):''),label(table.formula))+(table.provenance?'<div class="analytics-definition">'+esc(typeof table.provenance==='string'?table.provenance:label(table.provenance.label)||label(table.provenance.source)||'')+'</div>':''));}
 async function loadLegacy(seq){const q=new URLSearchParams(params);q.delete('view');q.delete('chart_view');q.delete('shop_view');q.delete('shop_peers');q.delete('mode');q.delete('period');const response=await request('records?'+q);if(!current(seq))return;recordRows=response.data||[];const title=text('Business records','业务记录'),columns=[{key:'name',label:{en:'Record',zh:'记录'}},{key:'status',label:{en:'Status',zh:'状态'}},{key:'value',label:{en:'Amount',zh:'金额'}},{key:'source',label:{en:'Source',zh:'来源'}},{key:'date',label:{en:'Created',zh:'创建时间'}}];const rows=recordRows.map(row=>({name:row.order_number||row.name||row.title||row.company||row.public_id||row.external_id||row.id,status:row.status||row.payment_status,value:row.currency?money(row.total_minor_exact??row.amount_minor_exact??row.unit_price_minor_exact??row.total_minor??row.amount_minor??row.unit_price_minor??0,row.currency):'—',source:row.source_name||sources.find(source=>(source.id||source.public_id)===row.source_id)?.name||row.source_id||row.source||'—',date:date(row.source_created_at||row.created_at,true)}));chrome(panel(title,tableContent({columns,rows,meta:response.meta},{recordActions:true})+(recordRows.length?'<div class="analytics-panel-body"><label class="form-field">'+esc(text('Open record detail','打开记录详情'))+'<select data-analytics-record><option value="">'+esc(text('Select a record','选择记录'))+'</option>'+recordRows.map((row,index)=>option(index,row.order_number||row.name||row.title||row.public_id||row.id,'')).join('')+'</select></label></div>':''),'<a class="button" href="'+valueAttr(href(scopedParams()))+'">'+icon('arrow-left')+esc(text('Back to analysis','返回分析'))+'</a>'));}
 async function legacyRecord(index){const row=recordRows[index];if(!row)return;const recordTicket=++recordRequest;const entity=params.get('entity')||'orders',id=row.public_id||row.id,seq=generation;const response=await request('records/'+encodeURIComponent(entity)+'/'+encodeURIComponent(id));if(!current(seq)||recordTicket!==recordRequest)return;const record=response.data||{};if(!deps.showDialog)return;state.modal={resource:'analytics-record',row:record};const labels={order_number:['Order number','订单号'],external_id:['External reference','外部编号'],status:['Status','状态'],currency:['Currency','币种'],source_id:['Source','来源'],country:['Country','国家'],source_created_at:['Created','创建时间'],company:['Company','公司'],name:['Name','名称'],title:['Title','标题'],sku:['SKU','SKU']};let body='<dl class="detail-grid">'+Object.entries(labels).filter(([key])=>record[key]!==undefined&&record[key]!==null&&record[key]!=='').map(([key,title])=>'<div><dt>'+esc(text(...title))+'</dt><dd>'+(key==='country'&&deps.countryLabel?deps.countryLabel(record[key]):esc(key==='status'?statusName(record[key]):record[key]))+'</dd></div>').join('')+'</dl>';for(const key of ['total_minor','amount_minor','line_total_minor'])if(record[key]!==undefined)body+='<p class="note-copy">'+esc(text('Amount','金额'))+': <strong>'+esc(money(record[key+'_exact']??record[key],record.currency||'USD'))+'</strong></p>';if(record.items?.length)body+=panel(text('Order lines','订单明细'),tableContent({columns:[{key:'sku',label:{en:'SKU',zh:'SKU'}},{key:'title',label:{en:'Product',zh:'产品'}},{key:'quantity',label:{en:'Quantity',zh:'数量'},unit:'count'},{key:'line_total_minor',label:{en:'Line total',zh:'行合计'},unit:'minor'}],rows:record.items.map(item=>({...item,currency:item.currency||record.currency,line_total_minor:item.line_total_minor_exact??item.line_total_minor}))},{noFooter:true}));if(record.payments?.length)body+=panel(text('Payment movements','付款变动'),tableContent({columns:[{key:'external_id',label:{en:'Reference',zh:'编号'}},{key:'status',label:{en:'Status',zh:'状态'}},{key:'amount_minor',label:{en:'Amount',zh:'金额'},unit:'minor'}],rows:record.payments.map(item=>({...item,amount_minor:item.amount_minor_exact??item.amount_minor}))},{noFooter:true}));deps.showDialog(deps.dialogHeader(text('Business record','业务记录'))+'<div class="dialog-body">'+body+'</div><div class="dialog-footer">'+action(text('Close','关闭'),'close-record')+'</div>');}
 function importSources(){return sources.filter(source=>source.kind==='csv_generic'&&source.enabled!==false&&source.enabled!==0);}
 function renderImport(error=''){const preview=importDraft.preview,sourceList=importSources();chrome('<div class="analytics-coverage">'+icon('circle-help')+'<div><strong>'+esc(text('Aggregate observations only','仅限汇总观测数据'))+'</strong><p>'+esc(text('Up to 500 rows / 1 MiB. No personal data, URLs, IP addresses or spreadsheet formulas. Importing metrics does not create orders or customers.','最多 500 行 / 1 MiB。禁止个人信息、网址、IP 与电子表格公式。导入指标不会创建订单或客户。'))+'</p></div></div>'+panel(text('Import aggregate metrics','导入汇总指标'),'<div class="analytics-panel-body"><p class="analytics-import-step">'+esc(text('1. Prepare CSV → 2. Validate preview → 3. Confirm import','1. 准备 CSV → 2. 验证预览 → 3. 确认导入'))+'</p>'+(sourceList.length?'':'<div class="analytics-coverage"><p>'+esc(text('Add an enabled Generic CSV source before importing.','请先添加并启用通用 CSV 来源。'))+' <a class="text-link" href="#sources">'+esc(text('Data sources','数据来源'))+'</a></p></div>')+'<form class="analytics-import-form" data-analytics-form="import">'+field(text('Generic CSV source','通用 CSV 来源'),'source_id',importDraft.source_id,{select:[['',text('Select a source','选择来源')],...sourceList.map(source=>[String(source.id||source.public_id),source.name])],required:true})+'<label class="analytics-import-file">'+esc(text('Choose a UTF-8 CSV file','选择 UTF-8 CSV 文件'))+'<input type="file" accept=".csv,text/csv" data-analytics-csv-file></label>'+field(text('CSV content','CSV 内容'),'csv',importDraft.csv,{textarea:true,rows:10,required:true,maxLength:1048576,wide:true})+'<div data-analytics-import-error role="alert">'+(error?'<div class="error-banner">'+esc(error)+'</div>':'')+'</div><div class="analytics-filter-actions"><button type="submit" class="button button-primary"'+(busy?' disabled':'')+'>'+icon('eye')+esc(text('Validate preview','验证预览'))+'</button>'+download('adviser/template.csv',text('Download template','下载模板'),'gyutron-aggregate-metrics.csv')+action(text('Back to analysis','返回分析'),'discard-import')+'</div></form><div data-analytics-preview>'+previewHtml(preview)+'</div></div>'));
  const importGeneration=generation;request('adviser/imports?limit=10').then(result=>{if(!current(importGeneration)||!activeWorkspace()||params.get('import')!=='1'||!page.querySelector('[data-analytics-preview]'))return;const host=page.querySelector('.analytics-content');const old=host.querySelector('[data-analytics-import-history]');old?.remove();const rows=result.data||[];host.insertAdjacentHTML('beforeend','<div class="analytics-batch-list" data-analytics-import-history>'+panel(text('Recent metric imports','最近指标导入'),tableContent({columns:[{key:'created_at',label:{en:'Imported',zh:'导入时间'}},{key:'source_name',label:{en:'Source',zh:'来源'}},{key:'row_count',label:{en:'Rows',zh:'行数'},unit:'count'},{key:'status',label:{en:'Status',zh:'状态'}}],rows:rows.map(row=>({...row,created_at:date(row.created_at,true),source_name:row.source_name||sources.find(source=>(source.id||source.public_id)===row.source_id)?.name||row.source_id,status:row.status==='completed'?text('Completed','已完成'):row.status}))},{noFooter:true}))+'</div>');}).catch(()=>{});
 }
 function previewHtml(preview){if(!preview)return '';const errors=preview.errors||[];return '<div class="analytics-import-preview"><div class="analytics-import-meta"><span>'+esc(text('Total rows','总行数'))+' <strong>'+esc(number(preview.total_rows))+'</strong></span><span>'+esc(text('Valid rows','有效行'))+' <strong>'+esc(number(preview.valid_rows))+'</strong></span><span>'+esc(text('Errors','错误'))+' <strong>'+esc(number(errors.length))+'</strong></span></div>'+(errors.length?'<div class="analytics-import-errors" role="alert"><strong>'+esc(text('Correct these rows before importing','请修正下列行后再导入'))+'</strong><ul>'+errors.map(error=>'<li>'+esc(text('Row','第'))+' '+esc(error.row_number)+text(': ',' 行：')+esc(label(error.message)||error.code)+'</li>').join('')+'</ul></div>':'')+tableContent({columns:[{key:'date',label:{en:'Date',zh:'日期'}},{key:'metric',label:{en:'Metric',zh:'指标'}},{key:'value_exact',label:{en:'Exact value',zh:'精确值'}},{key:'unit',label:{en:'Unit',zh:'单位'}},{key:'currency',label:{en:'Currency',zh:'币种'}},{key:'series',label:{en:'Series',zh:'序列'}}],rows:preview.sample||[]},{noFooter:true})+'<div class="analytics-import-meta">'+action(text('Confirm aggregate import','确认导入汇总指标'),'commit','',true,!preview.valid||busy,'check')+'<span>'+esc(text('Preview rows are a sample. The entire file is revalidated on commit.','预览仅展示样本，提交时将重新校验完整文件。'))+'</span></div></div>';}
 function updatePreview(){const host=page.querySelector('[data-analytics-preview]');if(host)host.innerHTML=previewHtml(importDraft.preview);}
 function importError(error){const host=page.querySelector('[data-analytics-import-error]');if(host)host.innerHTML='<div class="error-banner" role="alert">'+esc(error.message||error)+'</div>';}
 async function previewImport(form){if(busy)return;const values=new FormData(form);importDraft.csv=String(values.get('csv')||'');importDraft.source_id=String(values.get('source_id')||'');dirty=true;if(new TextEncoder().encode(importDraft.csv).length>1048576)return importError(text('The CSV exceeds 1 MiB.','CSV 超过 1 MiB。'));busy=true;const seq=generation;setImportBusy(true);try{const response=await request('adviser/preview',{method:'POST',body:{source_id:importDraft.source_id,csv:importDraft.csv}});if(!current(seq))return;importDraft.preview=response.data||{};updatePreview();const errorHost=page.querySelector('[data-analytics-import-error]');if(errorHost)errorHost.innerHTML='';}catch(error){if(current(seq))importError(error);}finally{if(current(seq)){busy=false;setImportBusy(false);updatePreview();}}}
 function setImportBusy(value){const form=page.querySelector('[data-analytics-form=import]');if(form)for(const input of form.querySelectorAll('input,select,textarea,button'))input.disabled=value;const commit=page.querySelector('[data-analytics-action=commit]');if(commit)commit.disabled=value||!importDraft.preview?.valid;}
 async function commitImport(){if(busy||!importDraft.preview?.valid)return;const seq=generation;if(!await confirmAction(text('Import '+number(importDraft.preview.valid_rows)+' aggregate observations into this source?','将 '+number(importDraft.preview.valid_rows)+' 行汇总观测导入此来源？'),text('Import metrics','导入指标'))||!current(seq))return;busy=true;setImportBusy(true);try{const response=await request('adviser/commit',{method:'POST',body:{source_id:importDraft.source_id,csv:importDraft.csv,sha256:importDraft.preview.sha256}});if(!current(seq))return;const result=response.data||{};dirty=false;importDraft={csv:'',source_id:importDraft.source_id,preview:null};toast(result.already_imported?text('This file was already imported. No duplicate rows were created.','此文件已导入，未重复创建数据。'):text('Aggregate metrics imported.','汇总指标已导入。'));busy=false;navigate('analytics',scopedParams());}catch(error){if(current(seq))importError(error);}finally{if(current(seq)){busy=false;setImportBusy(false);}}}
 function dateScopeKey(input){const ordered=new URLSearchParams(input);ordered.sort();return ordered.toString();}
 function filterSubmit(form,options={}){const values=new FormData(form),next=scopedParams(),datePanel=form.querySelector('[data-analytics-filter-panel="date"]'),advanced=form.querySelector('[data-analytics-filter-panel="advanced"]'),datesOpen=options.dates||options.panel==='date'||Boolean(datePanel?.open),advancedOpen=options.panel==='advanced'||Boolean(advanced?.open),dates=appliedDates();
  const scopePanel=form.querySelector('[data-analytics-filter-panel="scope"]')||form.querySelector('[data-shop-scope]');
  for(const name of ['source_id','currency','compare']){if(!form.querySelector('[name="'+name+'"]'))continue;const value=!scopePanel||scopePanel.open&&options.panel!=='date'?String(values.get(name)||'').trim():appliedValue(name);if(value)next.set(name,value);else next.delete(name);}
  if(view().key==='shop'&&scopePanel?.open&&options.panel!=='date'){
   if(next.get('compare')==='peer_both'){next.set('compare','peer_average');next.set('shop_peers','both');}
   else next.delete('shop_peers');
  }
  for(const name of ['from','to']){const value=datesOpen?String(values.get(name)||'').trim():dates[name];if(value)next.set(name,value);else next.delete(name);}
  const dimensionNames=['country','product','keyword','channel','device','industry','profile_email'];for(const name of dimensionNames){if(!form.querySelector('[name="'+name+'"]'))continue;const value=advancedOpen?String(values.get(name)||'').trim():appliedValue(name);if(value)next.set(name,value);else next.delete(name);}
  const from=next.get('from'),to=next.get('to'),error=datePanel?.querySelector('[data-range-error]')||form.querySelector('[data-analytics-filter-error]');
  const invalid=!validBusinessDate(from)||!validBusinessDate(to),reversed=from>to;
  if(invalid||reversed||Date.parse(to)-Date.parse(from)>3659*86400000){
   if(datePanel)datePanel.open=true;
   if(error){error.hidden=false;error.textContent=invalid?text('Enter both dates.','请填写起止日期。'):reversed?text('End date must be on or after the start date.','结束日期不能早于开始日期。'):text('Choose a range of up to 3660 days.','请选择不超过 3660 天的区间。');}
   const field=form.querySelector(validBusinessDate(from)?'[name=to]':'[name=from]');
   field?.setAttribute('aria-invalid','true');field?.focus();return;
  }
  if(error){error.hidden=true;error.textContent='';}next.set('period',datesOpen?form.dataset.period||'custom':currentPeriod());next.delete('page');
  if(datesOpen){
   const row=form.closest('[data-analytics-traffic-trend]')&&trafficTrend?trafficChannelRecords[trafficTrend.index]:null;
   dateSelection={scope:dateScopeKey(next),context:packetContext(),atChart:form.dataset.chartDatePicker!==undefined,channel:row?.channel,source:row?.sourceId,metric:row?trafficTrend.selection.key:null};
   datePanel.open=false;datePanel.querySelector('summary')?.focus({preventScroll:true});
  }
  navigate('analytics',next);
 }

 function drill(payload,point){if(!activeWorkspace()||controller?.signal.aborted)return;const input=payload&&typeof payload==='object'?payload:point?.drill||{};if(input._analytics_generation!==undefined&&input._analytics_generation!==generation)return;const next=drillParams(input);if(!next.get('metric'))return;
  if(view().key==='shop'&&params.get('shop_view')==='products'){const origin=scopedParams();for(const key of ['page','limit'])if(params.has(key))origin.set(key,params.get(key));next.set('shop_return',origin.toString());}
  navigate('analytics',next);}
 function handleClick(event){const summary=event.target.closest('summary');if(activeWorkspace()&&summary&&page.contains(summary)&&summary.parentElement?.classList.contains('analytics-currency-details')){closeCurrencyDetails(summary.parentElement);if(!prepareCurrencyPopover(summary.parentElement)){event.preventDefault();return;}}const button=event.target.closest('[data-analytics-action]');if(!button||!page.contains(button)||!activeWorkspace()||button.disabled)return;const name=button.dataset.analyticsAction;if(name==='calendar-day')return chooseCalendarDay(button);if(name==='calendar-month')return stepCalendarMonth(button);if(name==='dictionary-source')return updateDictionarySearch(page.querySelector('[data-analytics-dictionary-search]'),false,button.dataset.definitionCategory);if(name==='clear-dictionary')return updateDictionarySearch(page.querySelector('[data-analytics-dictionary-search]'),true);if(name==='traffic-trend'){const index=Number(button.dataset.index),row=trafficChannelRecords[index];if(!row)return;if(trafficTrend?.index===index)return closeTrafficTrend(document.activeElement===button);const chosen=[...row.points.values()][0];return chosen?loadTrafficTrend(index,chosen.key,document.activeElement===button):undefined;}if(name==='close-traffic-trend')return closeTrafficTrend(document.activeElement===button);if(name==='retry-traffic-trend'){const context=trafficTrend;return context?loadTrafficTrend(context.index,context.selection.key,document.activeElement===button):undefined;}if(name==='view-trends'){const heading=page.querySelector('#analytics-detail-trends-title');heading?.scrollIntoView?.({block:'start'});heading?.focus({preventScroll:true});return;}if(name==='chart-view'){const mode=button.dataset.chartView;if(!['chart','table'].includes(mode)||mode===chartView()||!selectedChart())return;cancelChartFocus();const next=new URLSearchParams(params);if(mode==='table')next.set('chart_view','table');else next.delete('chart_view');chartViewIntent=button.isConnected&&document.activeElement===button?{origin:button,scope:next.toString(),mode,cancelled:false}:null;return navigate('analytics',next);}if(name==='apply-panel')return filterSubmit(button.closest('form'),{panel:button.dataset.panel});if(name==='select-metric'){if(selectedChart()?.id===button.dataset.chart&&!chartFocusIntent)return;cancelChartFocus();if(!(packet?.charts||[]).some(chart=>chart.id===button.dataset.chart))return;const next=scopedParams();next.set('chart',button.dataset.chart);if(button===document.activeElement)chartFocusIntent={origin:button,scope:next.toString(),chartId:button.dataset.chart,metricKey:button.closest('[data-metric-key]')?.dataset.metricKey,cancelled:false};return navigate('analytics',next);}if(name==='drill'){event.preventDefault();const measured=(packet?.metrics||[]).find(item=>item.key===button.dataset.metric&&String(item.currency||'')===String(button.dataset.currency||''));return drill({...measured?.drill,metric:button.dataset.metric,...(button.dataset.currency?{currency:button.dataset.currency}:{})});}if(name==='preset'){const form=button.closest('form'),period=button.dataset.period;if(period==='custom'){const panel=form.querySelector('[data-analytics-filter-panel="date"]');if(panel)panel.open=true;markCustomRange(panel,'from');form.querySelector('[name=from]').focus();return;}const range=ui.recentDateRange(Number(period.slice(0,-1)));if(!range)return;form.querySelector('[name=from]').value=range.from;form.querySelector('[name=to]').value=range.to;form.dataset.period=period;return filterSubmit(form,{dates:true});}if(name==='review-save'||name==='review-hide')return saveReview(Number(button.dataset.index),name==='review-hide');if(name==='recommendation-drill')return drill(packet?.recommendations?.[Number(button.dataset.index)]?.drill);if(name==='observation-detail')return observationDetail(Number(button.dataset.index));if(name==='legacy-record')return legacyRecord(Number(button.dataset.index)).catch(error=>toast(error.message));if(name==='table-drill'){try{return drill(JSON.parse(button.dataset.payload));}catch{return;}}if(name==='retry')return loadPage(new URLSearchParams(params),externalSignal,overviewHost);if(name==='page'){const next=new URLSearchParams(params);next.set('page',button.dataset.page);return navigate('analytics',next);}if(name==='import'){const next=scopedParams();next.set('import','1');return navigate('analytics',next);}if(name==='board'||name==='table'){if(button.getAttribute('aria-pressed')==='true')return;const next=scopedParams();next.set('mode',name);return navigate('analytics',next);}if(name==='choose-metrics')return openMetricPicker();if(name==='map-period')return setMapPeriod(button.dataset.period);if(name==='map-peer')return toggleMapComparison();if(name==='map-date-newer'||name==='map-date-older')return stepMapDates(name==='map-date-older'?1:-1);if(name==='metric-fill')return fillMetricSelection();if(name==='metric-up'||name==='metric-down'){event.preventDefault();return moveMetric(button.dataset.key,name==='metric-up'?-1:1);}if(name==='metric-remove')return removeMetric(button.dataset.key);if(name==='metric-clear')return clearMetrics();if(name==='metric-undo')return undoClearMetrics();if(name==='cancel-metrics')return cancelMetricPicker();if(name==='discard-import')return discardImport();if(name==='commit')return commitImport();}
 async function discardImport(){if(busy)return;if(dirty&&!await confirmAction(text('Discard the CSV and preview? No aggregate records have been imported.','放弃 CSV 与预览？尚未导入汇总记录。'),text('Discard','放弃')))return;dirty=false;importDraft={csv:'',source_id:'',preview:null};navigate('analytics',scopedParams());}
 function handleSubmit(event){const form=event.target.closest('[data-analytics-form]');if(!form||!activeWorkspace())return;event.preventDefault();const type=form.dataset.analyticsForm;if(type==='orders'){const next=orderQueue.submit(form,params);if(next.has('from')&&next.has('to')&&next.get('from')>next.get('to')){toast(text('The end date must follow the start date.','结束日期不能早于开始日期。'));return;}navigate('analytics',next);return;}if(type==='dictionary')return updateDictionarySearch(form.querySelector('[data-analytics-dictionary-search]'));if(type==='filters')return filterSubmit(form);if(type==='import')return previewImport(form);if(type==='metrics'){const checked=selectedMetricRows(form).map(row=>row.querySelector('input').value);const error=form.querySelector('[data-analytics-config-error]');if(checked.length<1||checked.length>12){error.textContent=text('Choose between 1 and 12 indicators.','请选择 1 至 12 项指标。');return;}dirty=false;const next=scopedParams();next.set('metrics',checked.join(','));navigate('analytics',next);}}
 function handleInput(event){if(!activeWorkspace())return;if(event.target.matches('[data-analytics-dictionary-search]'))return updateDictionarySearch(event.target);if(event.target.matches('[data-analytics-metric-search]'))return searchMetrics(event.target);const form=event.target.closest('[data-analytics-form]');if(!form)return;if(form.dataset.analyticsForm==='import'){dirty=true;importDraft.csv=form.querySelector('[name=csv]').value;importDraft.source_id=form.querySelector('[name=source_id]').value;importDraft.preview=null;updatePreview();}else if(form.dataset.analyticsForm==='metrics'){const input=event.target,error=form.querySelector('[data-analytics-config-error]');if(input.name==='metrics'&&input.dataset.metricRejected==='true'&&event.type==='change'&&!input.checked){delete input.dataset.metricRejected;metricSelectionControls();return;}dirty=true;metricClearUndo=null;if(input.name==='metrics'&&input.checked&&form.querySelectorAll('[name=metrics]:checked').length>12){input.checked=false;if(event.type==='input')input.dataset.metricRejected='true';else delete input.dataset.metricRejected;error.textContent=text('Choose at most 12 indicators.','最多选择 12 项指标。');}else{delete input.dataset.metricRejected;error.textContent='';if(input.name==='metrics'&&input.checked)appendSelectedMetric(input);}metricSelectionControls();}else if(form.dataset.analyticsForm==='filters'){const panel=event.target.closest('[data-analytics-filter-panel]');if(panel){panel.dataset.draft='true';const marker=panel.querySelector('[data-analytics-panel-draft]');if(marker)marker.hidden=false;}if(['from','to'].includes(event.target.name)&&panel){markCustomRange(panel,event.target.name==='from'?'to':'from');if(validBusinessDate(event.target.value))refreshCalendar(panel,event.target.value);}}}
 async function handleChange(event){if(!activeWorkspace())return;if(ui.applyDateShortcut(event.target))return;if(event.target.matches('[data-analytics-form="orders"] select[name="country"]')){event.target.form.requestSubmit();return;}if(event.target.matches('[data-analytics-traffic-metric]')){const context=trafficTrend;return context?loadTrafficTrend(context.index,event.target.value,document.activeElement===event.target):undefined;}if(event.target.matches('[data-analytics-chart]')){const origin=event.target,next=scopedParams();next.set('chart',origin.value);cancelChartFocus();chartFocusIntent=origin.isConnected&&page.contains(origin)&&document.activeElement===origin?{origin,scope:next.toString(),chartId:origin.value,cancelled:false}:null;navigate('analytics',next);return;}if(event.target.matches('[data-analytics-view]')){const id=event.target.value,next=id==='orders'||id==='fulfillment'?orderQueue.scope(new URLSearchParams({view:id==='fulfillment'?'delivery':'trade'})):viewParams(id);navigate('analytics',next);return;}if(event.target.matches('[data-analytics-record]')){if(event.target.value!=='')try{await legacyRecord(Number(event.target.value));}catch(error){toast(error.message);}return;}if(event.target.matches('[data-analytics-csv-file]')){const file=event.target.files?.[0],seq=generation;if(!file)return;if(file.size>1048576){importError(text('The CSV exceeds 1 MiB.','CSV 超过 1 MiB。'));event.target.value='';return;}try{const content=await file.text();if(!current(seq))return;const input=page.querySelector('[name=csv]');input.value=content;importDraft.csv=content;importDraft.preview=null;dirty=true;updatePreview();}catch(error){if(current(seq))importError(error);}return;}handleInput(event);}
 function prepareCurrencyPopover(panel){if(!page.contains(panel))return false;const width=Number(globalThis.innerWidth)||Number(document.documentElement?.clientWidth),height=Number(globalThis.innerHeight)||Number(document.documentElement?.clientHeight);if(!(width>0&&height>0))return true;if(width<=767){delete panel.dataset.currencyPlacement;panel.style.removeProperty('--analytics-currency-max-height');return true;}const summary=panel.querySelector('summary'),list=panel.querySelector('.analytics-currency-list');if(!summary||!list||typeof summary.getBoundingClientRect!=='function')return false;const rect=summary.getBoundingClientRect();if(!Number.isFinite(rect.top)||!Number.isFinite(rect.bottom))return false;const margin=12,gap=7,below=Math.max(0,height-margin-rect.bottom-gap),above=Math.max(0,rect.top-margin-gap),desired=Math.min(420,Number(list.scrollHeight)>0?Number(list.scrollHeight)+2:420),side=below>=desired?'below':above>=desired?'above':above>below?'above':'below',available=side==='above'?above:below,maxHeight=Math.floor(Math.min(420,available));if(maxHeight<20){panel.open=false;return false;}panel.dataset.currencyPlacement=side;panel.style.setProperty('--analytics-currency-max-height',maxHeight+'px');return true;}
 function handleCurrencyViewportChange(event){if(!activeWorkspace()||event?.target?.closest?.('.analytics-currency-list'))return;const width=Number(globalThis.innerWidth)||Number(document.documentElement?.clientWidth);if(event?.type==='scroll'&&width>0&&width<=767)return;const active=document.activeElement,panel=active?.closest?.('.analytics-currency-details');closeCurrencyDetails();if(panel&&page.contains(panel))panel.querySelector('summary')?.focus({preventScroll:true});}
 function cancelChartFocus(){for(const intent of [chartFocusIntent,chartFocusRestoration,chartViewIntent,chartViewRestoration])if(intent)intent.cancelled=true;}
 function handleChartFocusIn(event){const target=event.target;if(target===document.body||target===document.documentElement)return;for(const intent of [chartFocusIntent,chartFocusRestoration,chartViewIntent,chartViewRestoration])if(intent&&target!==intent.origin)intent.cancelled=true;}
 function restoreChartFocus(intent,seq){if(!intent||chartFocusRestoration!==intent)return;chartFocusRestoration=null;if(intent.cancelled||!current(seq)||params.toString()!==intent.scope)return;const active=document.activeElement;if(active&&active!==intent.origin&&active!==document.body&&active!==document.documentElement)return;if(intent.metricKey){const card=[...page.querySelectorAll('[data-metric-key]')].find(item=>item.dataset.metricKey===intent.metricKey);const target=card?.querySelector('.analytics-kpi-selector')||card?.querySelector('summary');if(target){target.focus({preventScroll:true});return;}}const select=page.querySelector('[data-analytics-chart]');if(select?.isConnected&&select.value===intent.chartId)select.focus({preventScroll:true});}
 function restoreChartViewFocus(intent,seq){if(!intent||chartViewRestoration!==intent)return;chartViewRestoration=null;if(intent.cancelled||!current(seq)||params.toString()!==intent.scope)return;const active=document.activeElement;if(active&&active!==intent.origin&&active!==document.body&&active!==document.documentElement)return;const button=page.querySelector('[data-analytics-action="chart-view"][data-chart-view="'+intent.mode+'"]');if(button?.isConnected)button.focus({preventScroll:true});}
 function closeCurrencyDetails(except=null){for(const panel of page.querySelectorAll('.analytics-currency-details'))if(panel!==except&&panel.open)panel.open=false;}
 function handleCurrencyToggle(event){const panel=event.target;if(activeWorkspace()&&page.contains(panel)&&panel.classList?.contains('analytics-currency-details')&&panel.open){closeCurrencyDetails(panel);if(!prepareCurrencyPopover(panel))panel.open=false;}}
 function handleCurrencyOutside(event){for(const intent of [chartFocusIntent,chartFocusRestoration,chartViewIntent,chartViewRestoration])if(intent&&event.target!==intent.origin&&!intent.origin.contains(event.target))intent.cancelled=true;if(!activeWorkspace())return;const datePanel=event.target.closest?.('.analytics-date-filter');for(const open of page.querySelectorAll('.analytics-date-filter[open]'))if(open!==datePanel)open.open=false;const panel=event.target.closest?.('.analytics-currency-details');closeCurrencyDetails(panel&&page.contains(panel)?panel:null);}
 function handleCurrencyFocusOut(event){const panel=event.target.closest?.('.analytics-currency-details');if(panel?.open&&event.relatedTarget&&!panel.contains(event.relatedTarget))panel.open=false;}
 function handleKeyDown(event){if(!activeWorkspace()||calendarKey(event)||event.key!=='Escape')return;const datePanel=event.target.closest('.analytics-date-filter');if(datePanel?.open){event.preventDefault();event.stopPropagation?.();datePanel.open=false;datePanel.querySelector('summary')?.focus();return;}if(event.target.matches('[data-analytics-dictionary-search]')&&event.target.value){event.preventDefault();event.stopPropagation?.();return updateDictionarySearch(event.target,true);}if(event.target.closest('[data-analytics-traffic-trend]')&&trafficTrend){event.preventDefault();event.stopPropagation?.();return closeTrafficTrend(true);}const panel=event.target.closest('[data-analytics-filter-panel]')||event.target.closest('.analytics-currency-details');if(!panel?.open)return;event.preventDefault();event.stopPropagation?.();panel.open=false;panel.querySelector('summary')?.focus();}

 const dialogClick=event=>{if(event.target.closest('[data-analytics-action=close-record]'))deps.dialog?.close();};
 globalThis.addEventListener?.('resize',handleCurrencyViewportChange);globalThis.addEventListener?.('scroll',handleCurrencyViewportChange,true);document.addEventListener('focusin',handleChartFocusIn);document.addEventListener('pointerdown',handleCurrencyOutside);page.addEventListener('toggle',handleCurrencyToggle,true);page.addEventListener('focusout',handleCurrencyFocusOut);page.addEventListener('keydown',handleKeyDown);page.addEventListener('click',handleClick);page.addEventListener('submit',handleSubmit);for(const name of ['dragstart','dragover','drop','dragend'])page.addEventListener(name,handleMetricDrag);page.addEventListener('input',handleInput);page.addEventListener('change',handleChange);deps.dialog?.addEventListener('click',dialogClick);
 function deactivate(){disposeTrafficTrend();if(chartFocusRestoration)chartFocusRestoration.cancelled=true;if(chartViewRestoration)chartViewRestoration.cancelled=true;chartFocusRestoration=null;chartViewRestoration=null;generation++;recordRequest++;navigationObserver?.disconnect();navigationObserver=null;observedNavigation=null;controller?.abort();if(externalSignal&&externalAbort)externalSignal.removeEventListener('abort',externalAbort);externalSignal=null;externalAbort=null;controller=null;busy=false;charts.disposeAll();}
 function discardChanges(){chartFocusIntent=null;chartViewIntent=null;metricClearUndo=null;metricChosenOrder=null;dirty=false;importDraft={csv:'',source_id:'',preview:null};deactivate();}
 globalThis.addEventListener?.('resize',revealActiveNavigation);
 function destroy(){chartFocusIntent=null;chartViewIntent=null;metricClearUndo=null;metricChosenOrder=null;deactivate();destroyed=true;globalThis.removeEventListener?.('resize',revealActiveNavigation);charts.destroy();globalThis.removeEventListener?.('resize',handleCurrencyViewportChange);globalThis.removeEventListener?.('scroll',handleCurrencyViewportChange,true);document.removeEventListener('focusin',handleChartFocusIn);document.removeEventListener('pointerdown',handleCurrencyOutside);page.removeEventListener('toggle',handleCurrencyToggle,true);page.removeEventListener('focusout',handleCurrencyFocusOut);page.removeEventListener('keydown',handleKeyDown);page.removeEventListener('click',handleClick);page.removeEventListener('submit',handleSubmit);for(const name of ['dragstart','dragover','drop','dragend'])page.removeEventListener(name,handleMetricDrag);page.removeEventListener('input',handleInput);page.removeEventListener('change',handleChange);deps.dialog?.removeEventListener('click',dialogClick);}
 return {owns:tab=>tab==='analytics',loadPage,deactivate,destroy,isBusy:()=>busy,hasUnsavedChanges:()=>dirty,canLeave:async()=>busy?(toast(text('The import is being processed. Please wait.','正在处理导入，请稍候。')),false):!dirty||await confirmAction(text('Discard your unsaved analysis configuration or CSV?','放弃尚未保存的分析配置或 CSV？'),text('Discard changes','放弃更改')),discardChanges};
}
`;
