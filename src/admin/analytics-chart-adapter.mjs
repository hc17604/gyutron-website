import {ADMIN_ICON_HTML} from './icons.mjs';

const analyticsSeriesColors=['#1686e8','#22ab60','#eab514','#8864ce','#da7043','#208b99'];

export const ANALYTICS_CHART_STYLES=String.raw`
.adviser-chart{min-width:0}.adviser-chart-legend,.adviser-chart-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.adviser-chart-legend{margin-bottom:10px}.adviser-chart-legend button{display:inline-flex;align-items:center;gap:7px;padding:6px 9px;min-height:32px;border:1px solid var(--line);background:#fff;font:inherit;font-size:var(--admin-font-floor);color:var(--ink);cursor:pointer}.adviser-chart-legend button[aria-pressed=false]{color:var(--muted);background:#f4f6f8;text-decoration:line-through}.adviser-chart-swatch{width:10px;height:10px;flex:none;background:var(--series-swatch)}.adviser-chart-canvas-wrap{height:320px;position:relative;width:100%;min-width:0}.adviser-chart-canvas{display:block;width:100%;height:320px;outline-offset:2px}.adviser-chart-canvas:focus-visible{outline:2px solid var(--button-purple-deep)}.adviser-chart-controls{padding-top:10px;border-top:1px solid var(--line);margin-top:7px}.adviser-chart-controls .button{min-height:32px;padding:5px 9px;font-size:var(--admin-font-floor)}.adviser-chart-controls .ui-icon{width:14px;height:14px}.adviser-chart-readout{display:flex;align-items:baseline;gap:8px 18px;flex-wrap:wrap;min-height:27px;padding:11px 0 2px;font-size:12px;line-height:1.6;color:var(--muted)}.adviser-chart-readout strong{font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}.adviser-chart-hint{font-size:var(--admin-font-floor);color:var(--muted);margin:6px 0 0}.adviser-chart-error{padding:26px 16px;min-height:220px;border:1px solid var(--line);background:#fbfafc;font-size:12px;line-height:1.7;color:var(--muted)}@media(max-width:767px){.adviser-chart-canvas-wrap,.adviser-chart-canvas{height:290px}.adviser-chart-controls .button,.adviser-chart-legend button{min-height:44px}.adviser-chart-readout{font-size:var(--admin-font-floor);gap:5px 12px}}
 .adviser-snapshot-period{margin:0 0 12px;font-size:12px;color:var(--muted)}.adviser-snapshot-values{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:0;border:1px solid var(--line)}.adviser-snapshot-value{display:flex;align-items:flex-start;flex-direction:column;gap:7px;padding:16px;min-width:0;border-inline-end:1px solid var(--line)}.adviser-snapshot-value>span{font-size:var(--admin-font-floor);color:var(--muted)}.adviser-snapshot-value>strong{font-size:24px;line-height:1.25;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.adviser-snapshot-value .button{min-height:32px;margin-top:3px;padding:5px 8px;font-size:var(--admin-font-floor)}.adviser-snapshot-value .ui-icon{width:14px;height:14px}@media(max-width:767px){.adviser-snapshot-value .button{min-height:44px}}
/* Inspect each observed value from the chart or its controls. */
.adviser-chart-legend{gap:6px 12px}
.adviser-chart-legend button{border-color:transparent;background:transparent;padding:5px 6px}
.adviser-chart-legend button:hover{background:#f4f6f8}
.adviser-chart-legend button[aria-pressed=false]{background:transparent;opacity:.55}
.adviser-chart-swatch{width:8px;height:8px}
${analyticsSeriesColors.map((color,index)=>'.adviser-chart-swatch[data-color="'+index+'"]{--series-swatch:'+color+'}').join('')}
.adviser-chart-controls{border-top:0;margin-top:2px;padding-top:8px;gap:4px}
.adviser-chart-controls .button{border-color:transparent;background:transparent;box-shadow:none;color:#69717e;font-weight:500;padding:5px 8px}
.adviser-chart-controls .button:hover:not(:disabled){border-color:transparent;background:#f3f6f8;color:var(--ink)}
.adviser-chart-controls .button:focus-visible,.adviser-chart-legend button:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
.adviser-chart-controls .button:disabled{opacity:.4}

.adviser-chart-readout{padding-top:8px;font-size:var(--admin-font-floor)}
.adviser-chart-hint{color:var(--muted)}

.adviser-chart-legend:empty{display:none}
.adviser-chart-legend{justify-content:center;gap:2px 16px;margin:2px 0}
.adviser-chart-legend button{font-size:12px;line-height:18px;border:0}
.adviser-chart-legend button[aria-pressed=false]{opacity:1;color:#77828d}
.adviser-chart-legend button[aria-pressed=false] .adviser-chart-swatch{opacity:.4}
.adviser-chart-controls{column-gap:5px}
@media(prefers-reduced-motion:reduce){.adviser-chart *{animation:none!important;transition:none!important}}
.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-canvas-wrap,.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-canvas{height:var(--shop-plot-height,340px)}
.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-legend{justify-content:center;min-height:30px;gap:2px 14px;margin:2px 0 8px}
.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-legend button,.adviser-shop-series-label{display:inline-flex;align-items:center;gap:7px;color:#495968;font-size:12px;line-height:17px;text-align:start}
.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-legend button[aria-pressed=false]{opacity:1;color:var(--muted)}
.adviser-chart .adviser-chart-legend{gap:2px 16px}
.adviser-chart .adviser-chart-swatch{width:9px;height:9px;clip-path:circle(50%);background:var(--series-swatch)}
.adviser-chart .adviser-chart-swatch[data-series=previous_period]{width:15px;height:0;border-top:2px dashed var(--series-swatch);clip-path:none;background:transparent}
.adviser-chart .adviser-chart-swatch[data-overlap]{width:16px;height:0;border-top:3px dashed var(--series-swatch);clip-path:none;background:transparent}
.adviser-chart .adviser-chart-legend button[aria-pressed=false] .adviser-chart-swatch{background:transparent;box-shadow:inset 0 0 0 1px currentColor;opacity:.75}
.adviser-chart .adviser-chart-legend button[aria-pressed=false]{text-decoration:none}
.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-controls{padding-top:8px;margin-top:3px;border-top:1px solid #ebeff2}
.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-readout{font-size:12px;padding-top:10px;line-height:1.55}
@media(prefers-reduced-motion:no-preference){
 .adviser-chart[data-chart-theme=shop-trend] .adviser-chart-canvas{animation:adviser-shop-chart-ready 160ms ease-out both}
 @keyframes adviser-shop-chart-ready{from{opacity:.65}to{opacity:1}}
}
.adviser-chart[data-chart-theme=map-spark]{height:60px;min-height:60px;max-height:60px}
.adviser-chart[data-chart-theme=map-spark] .adviser-chart-canvas-wrap,.adviser-chart[data-chart-theme=map-spark] .adviser-chart-canvas{height:60px}
.adviser-chart[data-chart-theme=map-spark] .analytics-chart-status,.adviser-chart[data-chart-theme=map-spark] .adviser-chart-error{box-sizing:border-box;min-height:0;height:60px;padding:8px 0;border:0;font-size:var(--admin-font-floor);line-height:1.4;overflow:auto}
.adviser-chart[data-chart-theme=map-spark]:has(.adviser-chart-controls:not([hidden])){height:auto;max-height:none}
.adviser-chart-controls .button{min-height:44px}
.adviser-chart-canvas{position:relative}
.adviser-date-band{position:absolute;inset-block:18px 40px;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(76,101,146,.08) 50%,transparent)}
@media print,(forced-colors:active){.adviser-date-band{display:none}}
/* T-007 B. Chart headers, plots and legends share the module rhythm. */
.workspace-body :is(.analytics-panel:has(>.analytics-panel-body>.analytics-chart),.analytics-detail-trends)>.analytics-panel-header:not(.sr-only){
 padding:var(--module-inset) var(--module-inset) 0
}
.workspace-body .analytics-panel:has(>.analytics-panel-body>.analytics-chart)>.analytics-panel-body{
 padding:var(--module-body-gap) var(--module-inset) var(--module-inset)
}
.workspace-body .analytics-panel-body>.analytics-chart:has(>.adviser-chart-canvas-wrap){min-height:0}
.workspace-body .analytics-panel:has(>.analytics-panel-body>.analytics-chart)>.analytics-chart-data>summary{
 padding-inline:var(--module-inset);border-end-start-radius:var(--radius-md);border-end-end-radius:var(--radius-md)
}
.workspace-body .analytics-panel:has(>.analytics-panel-body>.analytics-chart)>.analytics-chart-data[open]>summary{border-radius:0}
.workspace-body .analytics-panel:has(>.analytics-panel-body>.analytics-chart)>.analytics-chart-data .analytics-table-wrap{
 border-end-start-radius:var(--radius-md);border-end-end-radius:var(--radius-md)
}
.workspace-body .analytics-traffic-trend{padding:var(--module-inset)}
.workspace-body .analytics-traffic-trend>.analytics-traffic-trend-heading{margin:0 0 var(--module-body-gap)}
.workspace-body .adviser-chart .adviser-chart-legend{
 margin:var(--chart-legend-gap) 0 0;gap:var(--space-1) var(--space-4)
}
.workspace-body .analytics-map-spark-legend{margin-block-start:var(--chart-legend-gap)}
.workspace-body .adviser-chart .adviser-chart-canvas-wrap,
.workspace-body .adviser-chart .adviser-chart-error{border-radius:var(--radius-md)}
.workspace-body .adviser-chart .adviser-chart-canvas{border-radius:inherit}
.workspace-body .adviser-chart :is(.adviser-chart-hint,.adviser-chart-readout,.adviser-chart-error,.adviser-snapshot-period){
 font-size:max(12px,var(--admin-font-floor));color:var(--micro-ink)
}
.workspace-body .adviser-chart .adviser-chart-legend button[aria-pressed=false]{color:var(--micro-ink)}

`;

export const ANALYTICS_CHARTS_CLIENT='const CHART_CONTROL_ICONS='+JSON.stringify(Object.fromEntries(['chevron-left','chevron-right'].map(key=>[key,ADMIN_ICON_HTML[key]])))+';\n'+String.raw`
/** ECharts is injected by the authenticated shell's local runtime loader. No business fetch here. */
export function createAnalyticsCharts({loadRuntime,lang='en',money,onDrill,onError}={}){
 const instances=new Set(),hostRequests=new WeakMap();let epoch=0,destroyed=false;
 const isZh=()=>typeof lang==='function'?lang()==='zh':lang==='zh';const text=(en,zh)=>isZh()?zh:en;
 const palette=${JSON.stringify(analyticsSeriesColors)};
 const comparisonColorSlots={self:0,previous_period:3,peer_average:1,peer_leader:2};
 const chartFont='Arial,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei UI",sans-serif';
 const literal=value=>String(value??'').replace(/[{}]/g,ch=>ch==='{'?'｛':'｝').replace(/[\r\n]+/g,' ');
 const element=(tag,cls,content)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=String(content);return el;};
 const button=(label,action,icon)=>{const el=element('button','button button-small');el.type='button';el.dataset.chartAction=action;el.setAttribute('aria-label',label);if(icon&&CHART_CONTROL_ICONS[icon]){const mark=element('span');mark.innerHTML=CHART_CONTROL_ICONS[icon];el.append(mark);}el.append(element('span','',label));return el;};
 const normPoint=(point,index,category)=>{const p=point&&typeof point==='object'?point:{value_exact:point};return {...p,key:p.key??p.x??category?.key??category??index,label:p.label??category?.label??p.x??category?.key??category??String(index+1),value_exact:Object.hasOwn(p,'value_exact')?p.value_exact:p.value??null};};
 const format=(point,spec,series)=>{if(point?.display!==undefined&&point.display!==null)return String(point.display);const value=point?.value_exact;if(value===null||value===undefined||value==='')return text('Not available','暂无数据');const unit=series?.unit||spec.unit||'count',currency=series?.currency||spec.currency;if(unit==='money'&&currency&&typeof money==='function')return money(value,currency);if(unit==='percent')return String(value)+'%';if(unit==='hours')return String(value)+text(' h',' 小时');if(unit==='seconds')return String(value)+text(' s',' 秒');try{return new Intl.NumberFormat(isZh()?'zh-CN':'en-US',{maximumFractionDigits:6}).format(typeof value==='string'&&/^-?\d+$/.test(value)?BigInt(value):Number(value));}catch{return String(value);}};
 const decimalCoordinate=value=>{if(value===null||value===undefined||value==='')return null;const n=Number(value);return Number.isFinite(n)?n:null;};
 function trendFill(points,color,spark){
  if(!points.some((value,i)=>value!==null&&i>0&&points[i-1]!==null))return null;
  const low=Math.min(0,...points),high=Math.max(0,...points);
  if(high===low)return null;
  const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)).join(',');
  const stop=(offset,alpha)=>({offset,color:'rgba('+rgb+','+alpha+')'});
  const strong=spark ? 0.16 : 0.22;
  const stops=low>=0||spark?[stop(0,strong),stop(.6,strong*.4),stop(1,0)]
   :high<=0?[stop(0,0),stop(1,strong)]:[stop(0,strong),stop(high/(high-low),0),stop(1,strong)];
  return {origin:spark?'start':0,opacity:1,color:{type:'linear',x:0,y:0,x2:0,y2:1,colorStops:stops}};
 }
 async function mount(host,spec={}){
  if(!host||destroyed)return null;const token=epoch,request=(hostRequests.get(host)||0)+1;hostRequests.set(host,request);for(const instance of [...instances])if(instance.host===host)instance.dispose();delete host.dataset.chartPresentation;delete host.dataset.chartTheme;delete host.dataset.chartKind;host.classList.add('adviser-chart');host.replaceChildren(element('div','analytics-chart-status',text('Loading interactive chart…','正在加载交互图表…')));
  if(destroyed||token!==epoch||hostRequests.get(host)!==request||!host.isConnected)return null;
  const mapSpark=spec.presentation==='map-spark',original=Array.isArray(spec.series)?spec.series:[],categories=Array.isArray(spec.categories)?spec.categories:[];
  if(mapSpark){host.dataset.chartPresentation='map-spark';host.dataset.chartTheme='map-spark';}
  const normalized=original.map((series,index)=>({...series,id:String(series.id??index),name:String(series.name??series.id??index+1),data:(series.data||series.points||[]).map((p,i)=>normPoint(p,i,categories[i]))})).filter(series=>!mapSpark||series.data.some(point=>decimalCoordinate(point.value_exact)!==null));
  const length=Math.max(0,categories.length,...normalized.map(s=>s.data.length));
  if(!normalized.length||!length){host.replaceChildren(element('div','analytics-chart-status',text('No observations for this range.','当前范围暂无观测数据。')));return null;}
  const labels=Array.from({length},(_,i)=>{const c=categories[i],p=normalized.find(s=>s.data[i])?.data[i];return {key:c?.key??c??p?.key??i,label:String(c?.label??c??p?.label??i+1)};});
  const periodSnapshot=!mapSpark&&length===1&&(spec.type||'line')==='line'&&/^\d{4}-\d{2}-\d{2}\s+[–—]\s+\d{4}-\d{2}-\d{2}$/.test(String(labels[0]?.key||''));
  if(periodSnapshot){
   const state={host,disposed:false,listeners:[]},live=()=>!destroyed&&!state.disposed&&token===epoch&&hostRequests.get(host)===request&&host.isConnected;
   host.dataset.chartPresentation='period-snapshot';host.replaceChildren(element('p','adviser-snapshot-period',labels[0].label));const values=element('div','adviser-snapshot-values');
   for(const series of normalized){const point=series.data[0],row=element('div','adviser-snapshot-value');row.append(element('span','',series.name),element('strong','',format(point,spec,series)));if(point?.drill){const inspect=button(text('View records','查看明细')+' · '+series.name,'drill','chevron-right'),handler=()=>{if(live())onDrill?.(point.drill,{key:point.key,label:point.label,series:series.id,chartId:spec.id});};inspect.addEventListener('click',handler);state.listeners.push([inspect,'click',handler]);row.append(inspect);}values.append(row);}
   host.append(values,element('p','adviser-chart-hint',text('Exact full-period observation. Daily values cannot be inferred from this total.','完整周期的精确观测值，不能据此推算每日数据。')));state.dispose=()=>{if(state.disposed)return;state.disposed=true;for(const [el,name,handler]of state.listeners)el.removeEventListener(name,handler);state.listeners=[];instances.delete(state);};instances.add(state);return {dispose:state.dispose,chart:null};
  }
  let runtime;try{runtime=await loadRuntime();}catch(error){if(!destroyed&&token===epoch&&hostRequests.get(host)===request&&host.isConnected){host.replaceChildren(element('div','adviser-chart-error',text('The chart could not load. The exact data table remains available.','图表暂时无法加载，仍可查看下方精确数据表。')));onError?.(error);}return null;}
  if(destroyed||token!==epoch||hostRequests.get(host)!==request||!host.isConnected)return null;
  const type=spec.type==='donut'?'pie':spec.type||'line',horizontal=spec.orientation==='horizontal',cartesian=['line','bar','scatter','heatmap'].includes(type);
  const shopTrend=spec.presentation==='shop-trend'&&type==='line'&&!horizontal;
  const chartStyle=globalThis.getComputedStyle?.(host);
  const barRadius=parseFloat(chartStyle?.getPropertyValue('--radius-xs'))||2;
  const tooltipRadius=parseFloat(chartStyle?.getPropertyValue('--radius-md'))||6;
  const barCorners=horizontal?[0,barRadius,barRadius,0]:[barRadius,barRadius,0,0];
  const negativeBarCorners=horizontal?[barRadius,0,0,barRadius]:[0,0,barRadius,barRadius];
  const chartTextSize=isZh()?12:11;
  const axisFont=chartStyle?.getPropertyValue('--micro-ink').trim()||'#626A77';
  const slots=normalized.map(s=>Number.isInteger(s.colorSlot)&&s.colorSlot>=0&&s.colorSlot<palette.length?s.colorSlot:Object.hasOwn(comparisonColorSlots,s.id)?comparisonColorSlots[s.id]:null);
  // A paid order is also an order. On days when every order is paid both strokes occupy the same pixels.
  const showPaidOverlap=type==='line'&&normalized.some(s=>s.metricKey==='orders')&&normalized.some(s=>s.metricKey==='paid_orders');
  const used=new Set(slots.filter(n=>n!==null));
  normalized.forEach((series,i)=>{
   if(slots[i]!==null)return;
   const slot=palette.findIndex((_,n)=>!used.has(n));
   slots[i]=slot<0?i%palette.length:slot;used.add(slots[i]);
  });
  host.dataset.chartKind=type;
  if(shopTrend)host.dataset.chartTheme='shop-trend';
  host.replaceChildren();
  const legend=element('div','adviser-chart-legend'),frame=element('div','adviser-chart-canvas-wrap'),canvas=element('canvas','adviser-chart-canvas'),controls=element('div','adviser-chart-controls'),readout=element('div','adviser-chart-readout');
  const announcement=element('div','adviser-chart-announcement sr-only');
  announcement.setAttribute('role','status');
  announcement.setAttribute('aria-atomic','true');
  const chartTitle=spec.title||text('Interactive chart','交互图表');
  const hasDrill=normalized.some(series=>series.data.some(point=>point.drill));
  const keyboardHelp=text('Use the arrow keys to inspect values.','使用方向键查看读数。')+(hasDrill?' '+text('Enter opens the selected records.','按 Enter 查看所选明细。'):'');
  canvas.tabIndex=0;
  canvas.setAttribute('role','slider');
  canvas.setAttribute('aria-label',chartTitle);
  canvas.setAttribute('aria-description',keyboardHelp);
  canvas.setAttribute('aria-valuemin','1');
  canvas.setAttribute('aria-valuemax',String(length));
  canvas.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight ArrowUp ArrowDown Home End'+(hasDrill?' Enter':''));
  controls.hidden=true;
  readout.hidden=true;
  readout.setAttribute('aria-live','polite');
  readout.setAttribute('aria-atomic','true');
  frame.append(canvas);
  if(!mapSpark){legend.setAttribute('role','group');legend.setAttribute('aria-label',text('Chart series','图表序列'));}
  host.append(frame,legend,readout,controls,announcement);
  const state={host,chart:null,disposed:false,index:0,selected:Object.fromEntries(normalized.map(s=>[s.name,true])),listeners:[],observer:null};
  const live=()=>!destroyed&&!state.disposed&&token===epoch&&hostRequests.get(host)===request&&host.isConnected;
  const listen=(el,name,handler)=>{el.addEventListener(name,handler);state.listeners.push([el,name,handler]);};
  const prev=button(text('Previous point','上个数据点'),'previous','chevron-left');
  const next=button(text('Next point','下个数据点'),'next','chevron-right');
  const drill=button(text('View records','查看明细'),'drill','chevron-right');
  controls.append(prev,next,drill);
  const tick=value=>{const unit=spec.unit||normalized[0]?.unit;let n=Number(value);if(unit==='money'){const digits=['JPY','KRW'].includes(spec.currency)?0:2;n/=10**digits;}return new Intl.NumberFormat(isZh()?'zh-CN':'en-US',{notation:Math.abs(n)>=10000?'compact':'standard',maximumFractionDigits:2}).format(n)+(unit==='percent'?'%':unit==='hours'?'h':'');};
  const timeLine=type==='line'&&!horizontal&&labels.every(row=>/^\d{4}-\d{2}-\d{2}/.test(row.key));
  const highContrast=window.matchMedia?.('(forced-colors: active)').matches;
  const chartSeries=normalized.map((series,seriesIndex)=>{
   const slot=slots[seriesIndex],color=palette[slot];
   const points=series.data.map(point=>decimalCoordinate(point.value_exact));
   const shaded=seriesIndex===0&&timeLine&&!highContrast?trendFill(points,color,mapSpark):null;
   const isIsolated=index=>points[index]!=null&&points[index-1]==null&&points[index+1]==null;
   const hasIsolated=type==='line'&&points.some((_,index)=>isIsolated(index));
   const sliceColors=type==='pie'||type==='funnel';
   return {
    id:series.id,name:series.name,type,animation:false,symbol:'circle',symbolSize:mapSpark?4:7,
    showSymbol:hasIsolated,showAllSymbol:hasIsolated,
    smooth:type==='line'?0.24:false,smoothMonotone:'x',connectNulls:false,clip:true,
    barMaxWidth:horizontal?18:32,barCategoryGap:'38%',barGap:'15%',
    colorBy:sliceColors?'data':'series',itemStyle:{...(sliceColors?{}:{color}),...(type==='bar'?{borderRadius:barCorners}:{})},
    lineStyle:{width:mapSpark?1.7:2.65,color,type:series.id==='previous_period'?[3,4]:showPaidOverlap&&series.metricKey==='paid_orders'?[6,5]:'solid',cap:'round',join:'round'},
    ...(shaded?{areaStyle:shaded}:{}),
    ...(showPaidOverlap&&series.metricKey==='paid_orders'?{z:4}:{}),
    emphasis:type==='line'?{focus:'none',scale:false,itemStyle:{color,borderColor:'#fff',borderWidth:1.5}}:{focus:'series'},
    ...(sliceColors?{label:{formatter:'{b}',fontSize:chartTextSize,color:axisFont},radius:type==='pie'?['32%','68%']:undefined,center:type==='pie'?['50%','48%']:undefined,sort:type==='funnel'?'descending':undefined}:{}),
    data:series.data.map((point,index)=>{
     const value=type==='scatter'?[decimalCoordinate(point.xValue??point.x??index),decimalCoordinate(point.y??point.value_exact)]:type==='heatmap'?[decimalCoordinate(point.x??index),decimalCoordinate(point.y??0),points[index]]:points[index];
     const datum={name:String(point.label),value,exact:point.value_exact,pointIndex:index,seriesIndex};
     if(type==='bar'&&value<0)return {...datum,itemStyle:{borderRadius:negativeBarCorners}};
     // ECharts creates transient hover points itself unless an isolated observation needs a permanent mark.
     if(!hasIsolated||value===null||isIsolated(index))return datum;
     return {...datum,itemStyle:{opacity:0},emphasis:{scale:false,itemStyle:{opacity:1,borderColor:'#fff',borderWidth:1.5}}};
    })
   };
  });
  const axisColor='#d9dfe5',valueUnit=spec.unit||normalized[0]?.unit||'count';
  const dateAxis=!horizontal&&['line','bar'].includes(type)&&labels.every(row=>/^\d{4}-\d{2}-\d{2}$/.test(row.key));
  const band=!mapSpark&&timeLine&&!highContrast?element('div','adviser-date-band'):null;
  let touchPinned=false,touchPointer=false,touchSeries=null;
  if(band){band.hidden=true;band.setAttribute('aria-hidden','true');frame.prepend(band);}
  function showBand(index){
   if(!band||!state.chart?.convertToPixel)return;
   const at=i=>state.chart.convertToPixel({xAxisIndex:0},i);
   const center=at(index),first=at(0),last=at(length-1);
   if(!Number.isFinite(center)||!(last>first)||!normalized.some(s=>state.selected[s.name]!==false&&decimalCoordinate(s.data[index]?.value_exact)!==null)){band.hidden=true;return;}
   const radius=Math.max(5,Math.min(11,(last-first)/(length-1)*.36));
   const left=Math.max(first,center-radius),right=Math.min(last,center+radius);
   band.style.left=left+'px';band.style.width=(right-left)+'px';band.hidden=false;
  }
  let frameWidth=frame.getBoundingClientRect().width||host.clientWidth||800;
  const shortDate=value=>dateAxis&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&frameWidth<540?value.slice(5):value;
  const dateInterval=index=>{
   const last=length-1,count=Math.max(2,Math.min(8,Math.floor((frameWidth-(frameWidth<540?52:82))/(frameWidth<540?65:105))));
   const step=Math.max(1,Math.ceil(last/(count-1)));
   return index===0||index===last||index%step===0&&last-index>=step*.65;
  };
  const categoryAxis={type:'category',data:labels.map(row=>row.label),boundaryGap:type==='bar',axisTick:{show:false},axisLine:{lineStyle:{color:axisColor}},
   axisLabel:{color:axisFont,fontSize:chartTextSize,margin:10,hideOverlap:true,...(dateAxis?{formatter:shortDate,interval:dateInterval,showMinLabel:true,showMaxLabel:true,alignMinLabel:'left',alignMaxLabel:'right'}:{})}};
  const valueAxis={type:'value',minInterval:valueUnit==='count'?1:0,splitNumber:4,axisTick:{show:false},axisLine:{show:false},axisLabel:{formatter:tick,color:axisFont,fontSize:chartTextSize,margin:8},
   splitLine:{lineStyle:{color:'#e7ecef',width:1,type:[3,4]}}};
  function tooltip(params){
   const list=Array.isArray(params)?params:[params],first=list[0],index=first?.data?.pointIndex??first?.dataIndex??state.index;
   const heading=literal(labels[index]?.label||first?.name||'');
   const entries=cartesian&&['bar','line'].includes(type)?normalized.map((series,i)=>({series,i})).filter(({series})=>state.selected[series.name]!==false):
    list.map(row=>{const i=row.data?.seriesIndex??row.seriesIndex??0;return {series:normalized[i],i};}).filter(row=>row.series);
   return [heading,...entries.map(({series,i})=>{
    const marker=list.find(row=>(row.data?.seriesIndex??row.seriesIndex??0)===i)?.marker||'';
    return marker+(marker?'  ':'')+literal(series.name)+'  '+literal(format(series.data[index],spec,series));
   })].join('\n');
  }
  const grid=()=>({left:horizontal?Math.min(110,frameWidth*.31):frameWidth<540?42:58,right:frameWidth<540?14:25,top:18,bottom:40,containLabel:false});
  const option={
   animation:false,backgroundColor:'transparent',textStyle:{fontFamily:chartFont,fontSize:chartTextSize},color:palette,
   // The adapter exposes this canvas as a slider with exact values. ECharts' ARIA component would overwrite its role.
   aria:{enabled:false},
   legend:{show:false,data:normalized.map(series=>series.name),selected:state.selected},
   tooltip:{trigger:cartesian?'axis':'item',triggerOn:'mousemove|click',renderMode:'richText',confine:true,transitionDuration:0,borderRadius:tooltipRadius,borderWidth:0,
    padding:[9,12],backgroundColor:'#35334f',shadowBlur:6,shadowColor:'rgba(36,36,36,.14)',textStyle:{color:'#fff',fontFamily:chartFont,fontSize:12,lineHeight:21},
    axisPointer:{type:type==='bar'?'shadow':'line',lineStyle:{color:'#aeb8c2',width:1,type:'dashed'},shadowStyle:{color:'rgba(80,97,125,.06)'},label:{show:false}},formatter:tooltip},
   grid:grid(),
   ...(cartesian?{xAxis:horizontal?valueAxis:['scatter','heatmap'].includes(type)?{...categoryAxis,type:'value'}:categoryAxis,
    yAxis:horizontal?{...categoryAxis,inverse:true,axisLabel:{color:axisFont,fontSize:chartTextSize,width:Math.min(96,frameWidth*.26),overflow:'truncate'},axisLine:{show:false}}:valueAxis}:{}),
   ...(type==='heatmap'?{visualMap:{show:false,min:0,max:Math.max(1,...chartSeries.flatMap(series=>series.data.map(d=>Number(d.value?.[2]||0)))),inRange:{color:['#eef5fb','#197ac0']}}}:{}),series:chartSeries
  };
  if(cartesian&&!mapSpark)option.media=[
   {query:{maxWidth:539},option:{grid:{left:horizontal?84:42,right:14}}},
   {query:{minWidth:540},option:{grid:{left:horizontal?110:58,right:25}}}
  ];
  if(mapSpark){
   option.textStyle.fontFamily=chartFont;
   Object.assign(option.tooltip.axisPointer,{type:'line',lineStyle:{color:'#a3b1bd',type:'dashed'},label:{show:false}});
   Object.assign(option.grid,{left:5,right:5,top:6,bottom:6});
   if(cartesian){Object.assign(option.xAxis,{show:false});Object.assign(option.yAxis,{show:false,scale:true,boundaryGap:['15%','15%']});}
  }
  try{const r=frame.getBoundingClientRect();state.chart=runtime.init(canvas,null,{renderer:'canvas',width:Math.max(1,frameWidth),height:mapSpark?60:r.height||320,devicePixelRatio:typeof devicePixelRatio==='number'?devicePixelRatio:1});state.chart.setOption(option);}catch(error){state.chart?.dispose?.();if(live()){host.replaceChildren(element('div','adviser-chart-error',text('The chart is unavailable. Use the exact data table below.','图表暂时不可用，请查看下方精确数据表。')));onError?.(error);}return null;}
  const pointAtIndex=series=>{
   const point=series?.data[state.index];
   const value=point?.value_exact;
   if(!series||state.selected[series.name]===false||value===null||value===undefined||value==='')return null;
   if(mapSpark&&decimalCoordinate(value)===null)return null;
   return {series,point};
  };
  const activePoint=()=>pointAtIndex(touchSeries)||normalized.map(pointAtIndex).find(Boolean);
  const inspect=(index,show=false)=>{
   if(!live())return;
   state.index=Math.max(0,Math.min(length-1,index));
   const current=labels[state.index],values=[current.label];
   readout.replaceChildren(element('span','',current.label));
   for(const series of normalized){
    if(state.selected[series.name]===false)continue;
    const value=format(series.data[state.index],spec,series),row=element('span');
    row.append(element('span','',series.name+' '),element('strong','',value));
    readout.append(row);
    values.push(series.name+': '+value);
   }
   canvas.setAttribute('aria-valuenow',String(state.index+1));
   const exactValues=values.join(' · ');
   canvas.setAttribute('aria-valuetext',exactValues);
   if(show&&!touchPinned)announcement.textContent=exactValues;
   if(mapSpark)canvas.setAttribute('title',[chartTitle,...values].join(' · '));
   host.dataset.chartActiveIndex=String(state.index);
   prev.disabled=state.index===0;
   next.disabled=state.index===length-1;
   const currentPoint=activePoint();
   drill.disabled=!currentPoint?.point?.drill;
   if(show){
    showBand(state.index);
    const seriesIndex=decimalCoordinate(currentPoint?.point.value_exact)!==null?normalized.indexOf(currentPoint.series):normalized.findIndex(series=>state.selected[series.name]!==false&&decimalCoordinate(series.data[state.index]?.value_exact)!==null);
    if(seriesIndex>=0)state.chart.dispatchAction({type:'showTip',seriesIndex,dataIndex:state.index});
    else state.chart.dispatchAction({type:'hideTip'});
   }
  };
  const doDrill=()=>{
   if(!live())return;
   const current=activePoint();
   if(current?.point?.drill)onDrill?.(current.point.drill,{key:current.point.key,label:current.point.label,series:current.series.id,chartId:spec.id});
  };
  const dismissTip=()=>{
   if(band)band.hidden=true;
   state.chart.dispatchAction({type:'hideTip'});
  };
  const clearTouch=()=>{
   if(!touchPinned)return;
   touchPinned=false;
   touchSeries=null;
   controls.hidden=true;
   readout.hidden=true;
   dismissTip();
  };
  const pinTouch=(index,series=null)=>{
   touchPinned=true;
   touchSeries=series;
   controls.hidden=false;
   readout.hidden=false;
   inspect(index,true);
  };
  if(!mapSpark&&(normalized.length>1||type==='line'||type==='bar'))for(const [index,series]of normalized.entries()){
   const swatch=element('span','adviser-chart-swatch');swatch.dataset.color=String(slots[index]);swatch.dataset.series=series.id;swatch.setAttribute('aria-hidden','true');
   if(showPaidOverlap&&series.metricKey==='paid_orders')swatch.dataset.overlap='';
   if(normalized.length===1){const label=element('span','adviser-shop-series-label');label.append(swatch,element('span','',spec.title&&spec.title!==series.name?spec.title+' · '+series.name:series.name));legend.append(label);continue;}
   const btn=button(series.name,'legend');btn.dataset.chartSeries=series.id;btn.setAttribute('aria-pressed','true');btn.prepend(swatch);legend.append(btn);listen(btn,'click',()=>{if(live())state.chart.dispatchAction({type:'legendToggleSelect',name:series.name});});
  }
  state.chart.on('legendselectchanged',event=>{if(!live())return;state.selected={...state.selected,...event.selected};for(const btn of legend.querySelectorAll('[data-chart-series]')){const s=normalized.find(x=>x.id===btn.dataset.chartSeries);btn.setAttribute('aria-pressed',String(state.selected[s.name]!==false));}if(band)band.hidden=true;inspect(state.index);});
  const hideHover=()=>{if(band&&!touchPinned)band.hidden=true;};
  state.chart.on('updateAxisPointer',event=>{
   if(!live()||touchPinned)return;
   const axis=event.axesInfo?.find(a=>a.axisDim===(horizontal?'y':'x'))||event.axesInfo?.[0];
   if(axis?.value===undefined){hideHover();return;}
   const index=typeof axis.value==='number'?Math.round(axis.value):labels.findIndex(l=>l.key===axis.value||l.label===axis.value);
   if(index>=0){showBand(index);if(index!==state.index)inspect(index);}
  });
  state.chart.on('click',event=>{
   if(!live()||event.componentType!=='series')return;
   const si=event.data?.seriesIndex??event.seriesIndex??0,index=event.data?.pointIndex??event.dataIndex,series=normalized[si],point=series?.data[index];
   if(!point||decimalCoordinate(point.value_exact)===null)return;
   if(touchPointer||event.event?.event?.zrByTouch){pinTouch(index,series);return;}
   if(point.drill)onDrill?.(point.drill,{key:point.key,label:point.label,series:series.id,chartId:spec.id});
  });
  listen(prev,'click',()=>inspect(state.index-1,true));
  listen(next,'click',()=>inspect(state.index+1,true));
  listen(drill,'click',doDrill);
  listen(canvas,'pointerdown',event=>{
   touchPointer=event.pointerType==='touch';
   if(!touchPointer){clearTouch();return;}
   const rect=canvas.getBoundingClientRect(),x=event.clientX-rect.left,y=event.clientY-rect.top;
   if(!cartesian){pinTouch(state.index);return;}
   if(!state.chart.containPixel?.({gridIndex:0},[x,y])){clearTouch();return;}
   const index=['line','bar'].includes(type)?state.chart.convertFromPixel(horizontal?{yAxisIndex:0}:{xAxisIndex:0},horizontal?y:x):state.index;
   if(Number.isFinite(index))pinTouch(Math.round(index));
  });
  listen(document,'pointerdown',event=>{
   if(host.contains(event.target))return;
   touchPointer=false;
   clearTouch();
  });
  listen(canvas,'pointercancel',()=>{touchPointer=false;clearTouch();});
  listen(canvas,'pointerleave',hideHover);
  state.chart.on('hideTip',hideHover);
  listen(canvas,'focus',()=>{if(!touchPointer&&canvas.matches(':focus-visible'))inspect(state.index,true);});
  listen(canvas,'blur',()=>{if(!touchPinned)dismissTip();});
  listen(canvas,'keydown',event=>{
   if(!live()||event.altKey||event.ctrlKey||event.metaKey||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','Enter','Escape'].includes(event.key))return;
   clearTouch();
   touchPointer=false;
   event.preventDefault();
   if(event.key==='ArrowLeft'||event.key==='ArrowDown')inspect(state.index-1,true);
   if(event.key==='ArrowRight'||event.key==='ArrowUp')inspect(state.index+1,true);
   if(event.key==='Home')inspect(0,true);
   if(event.key==='End')inspect(length-1,true);
   if(event.key==='Enter')doDrill();
   if(event.key==='Escape')dismissTip();
  });
  const resize=()=>{
   if(!live())return;
   const r=frame.getBoundingClientRect();
   if(r.width<=0)return;
   const retainDate=band&&!band.hidden;
   frameWidth=r.width;state.chart.resize({width:Math.max(1,r.width),height:mapSpark?60:r.height||320,silent:true});
   if(retainDate)showBand(state.index);
  };
  if(typeof ResizeObserver==='function'){state.observer=new ResizeObserver(resize);state.observer.observe(frame);}else if(typeof window!=='undefined')listen(window,'resize',resize);
  state.dispose=()=>{if(state.disposed)return;state.disposed=true;state.observer?.disconnect();for(const [el,name,handler]of state.listeners)el.removeEventListener(name,handler);state.listeners=[];state.chart?.dispose();instances.delete(state);};instances.add(state);inspect(0);return {dispose:state.dispose,chart:state.chart,inspect:index=>inspect(index,true)};
 }
 return {mount,disposeAll(){epoch++;for(const instance of [...instances])instance.dispose();},destroy(){destroyed=true;epoch++;for(const instance of [...instances])instance.dispose();}};
}
`;
