import {ADMIN_ICON_HTML} from './icons.mjs';

const analyticsSeriesColors=['#1c83da','#24994f','#dfa809','#7356b1','#be5b3e','#268888'];

export const ANALYTICS_CHART_STYLES=String.raw`
.adviser-chart{min-width:0}.adviser-chart-legend,.adviser-chart-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.adviser-chart-legend{margin-bottom:10px}.adviser-chart-legend button{display:inline-flex;align-items:center;gap:7px;padding:6px 9px;min-height:32px;border:1px solid var(--line);background:#fff;font:inherit;font-size:11px;color:var(--ink);cursor:pointer}.adviser-chart-legend button[aria-pressed=false]{color:var(--muted);background:#f4f6f8;text-decoration:line-through}.adviser-chart-swatch{width:10px;height:10px;flex:none;background:var(--series-swatch)}.adviser-chart-canvas-wrap{height:320px;position:relative;width:100%;min-width:0}.adviser-chart-canvas{display:block;width:100%;height:320px;outline-offset:2px}.adviser-chart-canvas:focus-visible{outline:2px solid var(--button-purple-deep)}.adviser-chart-controls{padding-top:10px;border-top:1px solid var(--line);margin-top:7px}.adviser-chart-controls .button{min-height:32px;padding:5px 9px;font-size:11px}.adviser-chart-controls .ui-icon{width:14px;height:14px}.adviser-chart-range{font-size:11px;color:var(--muted);margin-left:auto}.adviser-chart-readout{display:flex;align-items:baseline;gap:8px 18px;flex-wrap:wrap;min-height:27px;padding:11px 0 2px;font-size:12px;line-height:1.6;color:var(--muted)}.adviser-chart-readout strong{font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}.adviser-chart-hint{font-size:10px;color:var(--muted);margin:6px 0 0}.adviser-chart-error{padding:26px 16px;min-height:220px;border:1px solid var(--line);background:#fbfafc;font-size:12px;line-height:1.7;color:var(--muted)}@media(max-width:767px){.adviser-chart-canvas-wrap,.adviser-chart-canvas{height:290px}.adviser-chart-controls .button,.adviser-chart-legend button{min-height:44px}.adviser-chart-range{margin-left:0;flex-basis:100%}.adviser-chart-readout{font-size:11px;gap:5px 12px}}
 .adviser-snapshot-period{margin:0 0 12px;font-size:12px;color:var(--muted)}.adviser-snapshot-values{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:0;border:1px solid var(--line)}.adviser-snapshot-value{display:flex;align-items:flex-start;flex-direction:column;gap:7px;padding:16px;min-width:0;border-inline-end:1px solid var(--line)}.adviser-snapshot-value>span{font-size:11px;color:var(--muted)}.adviser-snapshot-value>strong{font-size:24px;line-height:1.25;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.adviser-snapshot-value .button{min-height:32px;margin-top:3px;padding:5px 8px;font-size:11px}.adviser-snapshot-value .ui-icon{width:14px;height:14px}@media(max-width:767px){.adviser-snapshot-value .button{min-height:44px}}
/* Flat tools remain individually focusable, with a clear applied-date action. */
.adviser-chart-legend{gap:6px 12px}
.adviser-chart-legend button{border-color:transparent;background:transparent;padding:5px 6px}
.adviser-chart-legend button:hover{background:#f4f6f8}
.adviser-chart-legend button[aria-pressed=false]{background:transparent;opacity:.55}
.adviser-chart-swatch{width:8px;height:8px}
${analyticsSeriesColors.map((color,index)=>'.adviser-chart-swatch[data-color="'+index+'"]{--series-swatch:'+color+'}').join('')}
.adviser-chart-controls{border-top:0;margin-top:2px;padding-top:8px;gap:4px}
.adviser-chart-controls .button{border-color:transparent;background:transparent;box-shadow:none;color:#69717e;font-weight:500;padding:5px 8px}
.adviser-chart-controls .button:hover:not(:disabled){border-color:transparent;background:#f3f6f8;color:var(--ink)}
.adviser-chart-controls .button[data-chart-action=drill]{margin-inline-end:10px}
.adviser-chart-controls .button[data-chart-action=apply]:enabled{background:var(--button-purple-light);color:var(--button-purple-deep)}
.adviser-chart-controls .button:focus-visible,.adviser-chart-legend button:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
.adviser-chart-controls .button:disabled{opacity:.4}
.adviser-chart-range{font-size:10px;color:var(--muted)}
.adviser-chart-readout{padding-top:8px;font-size:11px}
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
.adviser-chart[data-chart-kind=line] .adviser-chart-swatch{width:19px;height:0;border-top:2px solid var(--series-swatch);background:transparent}
.adviser-chart[data-chart-kind=line] .adviser-chart-swatch[data-series=peer_average]{border-top-style:dashed}
.adviser-chart[data-chart-kind=line] .adviser-chart-swatch[data-series=previous_period]{border-top-style:dotted}
.adviser-chart[data-chart-kind=line] .adviser-chart-swatch[data-series=peer_leader]{height:2px;border-top-width:0;background:repeating-linear-gradient(to right,var(--series-swatch) 0 10px,transparent 10px 12px,var(--series-swatch) 12px 14px,transparent 14px 16px)}
.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-controls{padding-top:8px;margin-top:3px;border-top:1px solid #ebeff2}
.adviser-chart[data-chart-theme=shop-trend] .adviser-chart-readout{font-size:12px;padding-top:10px;line-height:1.55}
@media(prefers-reduced-motion:no-preference){
 .adviser-chart[data-chart-theme=shop-trend] .adviser-chart-canvas{animation:adviser-shop-chart-ready 160ms ease-out both}
 @keyframes adviser-shop-chart-ready{from{opacity:.65}to{opacity:1}}
}
.adviser-chart[data-chart-theme=map-spark]{height:60px;min-height:60px;max-height:60px}
.adviser-chart[data-chart-theme=map-spark] .adviser-chart-canvas-wrap,.adviser-chart[data-chart-theme=map-spark] .adviser-chart-canvas{height:60px}
.adviser-chart[data-chart-theme=map-spark] .analytics-chart-status,.adviser-chart[data-chart-theme=map-spark] .adviser-chart-error{box-sizing:border-box;min-height:0;height:60px;padding:8px 0;border:0;font-size:11px;line-height:1.4;overflow:auto}
.adviser-chart[data-chart-theme=map-spark] .adviser-map-spark-readout{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;min-height:0}
`;

export const ANALYTICS_CHARTS_CLIENT='const CHART_CONTROL_ICONS='+JSON.stringify(Object.fromEntries(['plus','refresh-cw','chevron-left','chevron-right','external-link'].map(key=>[key,ADMIN_ICON_HTML[key]])))+';\n'+String.raw`
/** ECharts is injected by the authenticated shell's local runtime loader. No business fetch here. */
export function createAnalyticsCharts({loadRuntime,lang='en',money,date,onDrill,onRange,onError}={}){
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
 async function mount(host,spec={}){
  if(!host||destroyed)return null;const token=epoch,request=(hostRequests.get(host)||0)+1;hostRequests.set(host,request);for(const instance of [...instances])if(instance.host===host)instance.dispose();delete host.dataset.chartPresentation;delete host.dataset.chartTheme;delete host.dataset.chartKind;host.classList.add('adviser-chart');host.replaceChildren(element('div','analytics-chart-status',text('Loading interactive chart…','正在加载交互图表…')));
  if(destroyed||token!==epoch||hostRequests.get(host)!==request||!host.isConnected)return null;
  const mapSpark=spec.presentation==='map-spark',original=Array.isArray(spec.series)?spec.series:[],categories=Array.isArray(spec.categories)?spec.categories:[];
  if(mapSpark){host.dataset.chartPresentation='map-spark';host.dataset.chartTheme='map-spark';}
  const normalized=original.map((series,index)=>({...series,id:String(series.id??index),name:String(series.name??series.id??index+1),data:(series.data||series.points||[]).map((p,i)=>normPoint(p,i,categories[i]))})).filter(series=>!mapSpark||series.data.some(point=>decimalCoordinate(point.value_exact)!==null));
  const length=Math.max(0,categories.length,...normalized.map(s=>s.data.length));
  if(!normalized.length||!length){host.replaceChildren(element('div','analytics-chart-status',text('No observations for this range.','当前范围暂无观测数据。')));return null;}
  const labels=Array.from({length},(_,i)=>{const c=categories[i],p=normalized.find(s=>s.data[i])?.data[i];return {key:c?.key??c??p?.key??i,label:String(c?.label??c??p?.label??i+1),from:c?.from??p?.from??p?.drill?.from,to:c?.to??p?.to??p?.drill?.to};});
  const periodSnapshot=!mapSpark&&length===1&&(spec.type||'line')==='line'&&/^\d{4}-\d{2}-\d{2}\s+[–—]\s+\d{4}-\d{2}-\d{2}$/.test(String(labels[0]?.key||''));
  if(periodSnapshot){
   const state={host,disposed:false,listeners:[]},live=()=>!destroyed&&!state.disposed&&token===epoch&&hostRequests.get(host)===request&&host.isConnected;
   host.dataset.chartPresentation='period-snapshot';host.replaceChildren(element('p','adviser-snapshot-period',labels[0].label));const values=element('div','adviser-snapshot-values');
   for(const series of normalized){const point=series.data[0],row=element('div','adviser-snapshot-value');row.append(element('span','',series.name),element('strong','',format(point,spec,series)));if(point?.drill){const inspect=button(text('View records','查看明细')+' · '+series.name,'drill','chevron-right'),handler=()=>{if(live())onDrill?.(point.drill,{key:point.key,label:point.label,series:series.id,chartId:spec.id});};inspect.addEventListener('click',handler);state.listeners.push([inspect,'click',handler]);row.append(inspect);}values.append(row);}
   host.append(values,element('p','adviser-chart-hint',text('Exact full-period observation. Daily values cannot be inferred from this total.','完整周期的精确观测值，不能据此推算每日数据。')));state.dispose=()=>{if(state.disposed)return;state.disposed=true;for(const [el,name,handler]of state.listeners)el.removeEventListener(name,handler);state.listeners=[];instances.delete(state);};instances.add(state);return {dispose:state.dispose,chart:null};
  }
  let runtime;try{runtime=await loadRuntime();}catch(error){if(!destroyed&&token===epoch&&hostRequests.get(host)===request&&host.isConnected){host.replaceChildren(element('div','adviser-chart-error',text('The chart could not load. The exact data table remains available.','图表暂时无法加载，仍可查看下方精确数据表。')));onError?.(error);}return null;}
  if(destroyed||token!==epoch||hostRequests.get(host)!==request||!host.isConnected)return null;
  const type=spec.type==='donut'?'pie':spec.type||'line',horizontal=spec.orientation==='horizontal',cartesian=['line','bar','scatter','heatmap'].includes(type),canZoom=!mapSpark&&cartesian&&!horizontal&&length>1,canApplyDates=canZoom&&['line','bar'].includes(type)&&labels.every(item=>/^\d{4}-\d{2}-\d{2}$/.test(String(item.key)));
  const shopTrend=spec.presentation==='shop-trend'&&type==='line'&&!horizontal;
  const dashBySeries={previous_period:[3,4],peer_average:[9,3],peer_leader:[12,3,2,3]};
  const compares=normalized.some(series=>Object.hasOwn(comparisonColorSlots,series.id));
  const colorSlot=(id,index)=>Object.hasOwn(comparisonColorSlots,id)?comparisonColorSlots[id]:compares?3+index%3:index%palette.length;
  host.dataset.chartKind=type;
  if(shopTrend)host.dataset.chartTheme='shop-trend';
  host.replaceChildren();const legend=element('div','adviser-chart-legend'),frame=element('div','adviser-chart-canvas-wrap'),canvas=element('canvas','adviser-chart-canvas'),controls=element('div','adviser-chart-controls'),readout=element('div','adviser-chart-readout'),hint=element('p','adviser-chart-hint',text('Point to inspect · ← → move between values · Enter opens records','指向数据查看 · ← → 切换读数 · Enter 查看明细'));
  canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',spec.title||text('Interactive chart','交互图表'));readout.setAttribute('aria-live','polite');readout.setAttribute('aria-atomic','true');frame.append(canvas);
  if(mapSpark){readout.classList.add('adviser-map-spark-readout');canvas.setAttribute('aria-description',text('Use Left and Right to inspect observed values. Enter opens the selected records.','使用左右方向键查看观测值，按 Enter 打开所选明细。'));host.append(frame,readout);}else{legend.setAttribute('role','group');legend.setAttribute('aria-label',text('Chart series','图表序列'));host.append(frame,legend,controls,readout,hint);}
  const state={host,chart:null,disposed:false,start:0,end:length-1,index:0,selected:Object.fromEntries(normalized.map(s=>[s.name,true])),listeners:[],observer:null,range:text('All observations','全部观测')};
  const live=()=>!destroyed&&!state.disposed&&token===epoch&&hostRequests.get(host)===request&&host.isConnected;
  const listen=(el,name,handler)=>{el.addEventListener(name,handler);state.listeners.push([el,name,handler]);};
  const prev=button(text('Previous point','上个数据点'),'previous','chevron-left'),next=button(text('Next point','下个数据点'),'next','chevron-right'),drill=button(text('View records','查看明细'),'drill','chevron-right'),zoomIn=button(text('Zoom in','放大区间'),'zoom-in','plus'),zoomOut=button(text('Zoom out','缩小区间'),'zoom-out'),reset=button(text('Reset range','重置区间'),'reset','refresh-cw'),apply=button(text('Apply chart dates','应用图表日期'),'apply'),range=element('span','adviser-chart-range');range.setAttribute('aria-live','polite');
  controls.append(prev,next,drill);if(canZoom)controls.append(zoomIn,zoomOut,reset);if(canApplyDates)controls.append(apply);controls.append(range);
  const tick=value=>{const unit=spec.unit||normalized[0]?.unit;let n=Number(value);if(unit==='money'){const digits=['JPY','KRW'].includes(spec.currency)?0:2;n/=10**digits;}return new Intl.NumberFormat(isZh()?'zh-CN':'en-US',{notation:Math.abs(n)>=10000?'compact':'standard',maximumFractionDigits:2}).format(n)+(unit==='percent'?'%':unit==='hours'?'h':'');};
  const chartSeries=normalized.map((series,seriesIndex)=>{
   const slot=colorSlot(series.id,seriesIndex),color=palette[slot];
   const points=series.data.map(point=>decimalCoordinate(point.value_exact));
   const isIsolated=index=>points[index]!=null&&points[index-1]==null&&points[index+1]==null;
   const hasIsolated=type==='line'&&points.some((_,index)=>isIsolated(index));
   const sliceColors=type==='pie'||type==='funnel';
   return {
    id:series.id,name:series.name,type,animation:false,symbol:'circle',symbolSize:mapSpark?4:7,
    showSymbol:hasIsolated,showAllSymbol:hasIsolated,
    smooth:type==='line'?0.24:false,smoothMonotone:'x',connectNulls:false,clip:true,
    barMaxWidth:horizontal?18:32,barCategoryGap:'38%',barGap:'15%',
    colorBy:sliceColors?'data':'series',itemStyle:{...(sliceColors?{}:{color}),borderRadius:0},
    lineStyle:{width:mapSpark?1.7:slot===0?2.8:2.5,color,type:dashBySeries[series.id]||'solid'},
    emphasis:type==='line'?{focus:'none',scale:false,itemStyle:{color,borderColor:'#fff',borderWidth:1.5}}:{focus:'series'},
    ...(sliceColors?{label:{formatter:'{b}',fontSize:11},radius:type==='pie'?['32%','68%']:undefined,center:type==='pie'?['50%','48%']:undefined,sort:type==='funnel'?'descending':undefined}:{}),
    data:series.data.map((point,index)=>{
     const value=type==='scatter'?[decimalCoordinate(point.xValue??point.x??index),decimalCoordinate(point.y??point.value_exact)]:type==='heatmap'?[decimalCoordinate(point.x??index),decimalCoordinate(point.y??0),points[index]]:points[index];
     const datum={name:String(point.label),value,exact:point.value_exact,pointIndex:index,seriesIndex};
     // ECharts creates transient hover points itself unless an isolated observation needs a permanent mark.
     if(!hasIsolated||value===null||isIsolated(index))return datum;
     return {...datum,itemStyle:{opacity:0},emphasis:{scale:false,itemStyle:{opacity:1,borderColor:'#fff',borderWidth:1.5}}};
    })
   };
  });
  const axisColor='#d9dfe5',axisFont='#697681',valueUnit=spec.unit||normalized[0]?.unit||'count';
  const dateAxis=!horizontal&&['line','bar'].includes(type)&&labels.every(row=>/^\d{4}-\d{2}-\d{2}$/.test(row.key));
  let frameWidth=frame.getBoundingClientRect().width||host.clientWidth||800;
  const shortDate=value=>dateAxis&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&frameWidth<540?value.slice(5):value;
  const dateInterval=index=>{
   const span=state.end-state.start,count=Math.max(2,Math.min(8,Math.floor((frameWidth-(frameWidth<540?52:82))/(frameWidth<540?65:105))));
   const step=Math.max(1,Math.ceil(span/Math.max(count-1,1)));
   return index===state.start||index===state.end||(index-state.start)%step===0&&state.end-index>=step*.65;
  };
  const categoryAxis={type:'category',data:labels.map(row=>row.label),boundaryGap:type==='bar',axisTick:{show:false},axisLine:{lineStyle:{color:axisColor}},
   axisLabel:{color:axisFont,fontSize:11,margin:10,hideOverlap:true,...(dateAxis?{formatter:shortDate,interval:dateInterval,showMinLabel:true,showMaxLabel:true}:{})}};
  const valueAxis={type:'value',minInterval:valueUnit==='count'?1:0,splitNumber:4,axisTick:{show:false},axisLine:{show:false},axisLabel:{formatter:tick,color:axisFont,fontSize:11,margin:8},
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
  const grid=()=>({left:horizontal?Math.min(110,frameWidth*.31):frameWidth<540?42:58,right:frameWidth<540?14:25,top:18,bottom:canZoom?61:40,containLabel:false});
  const option={
   animation:false,backgroundColor:'transparent',textStyle:{fontFamily:chartFont,fontSize:11},color:palette,
   aria:{enabled:true,label:{description:String(spec.title||text('Interactive chart','交互式图表'))+'. '+text('Use the series buttons, keyboard inspector and exact data table.','使用图例按钮、键盘读数与精确数据表。')},decal:{show:false}},
   legend:{show:false,data:normalized.map(series=>series.name),selected:state.selected},
   tooltip:{trigger:cartesian?'axis':'item',triggerOn:'mousemove|click',renderMode:'richText',confine:true,transitionDuration:0,borderRadius:0,borderWidth:0,borderColor:'#302e46',
    padding:[7,11],backgroundColor:'#302e46',shadowBlur:8,shadowColor:'rgba(26,27,43,.14)',textStyle:{color:'#fff',fontFamily:chartFont,fontSize:12},
    axisPointer:{type:type==='bar'?'shadow':'line',lineStyle:{color:'#aeb8c2',width:1},shadowStyle:{color:'rgba(80,97,125,.06)'},label:{show:false}},formatter:tooltip},
   grid:grid(),
   ...(cartesian?{xAxis:horizontal?valueAxis:['scatter','heatmap'].includes(type)?{...categoryAxis,type:'value'}:categoryAxis,
    yAxis:horizontal?{...categoryAxis,inverse:true,axisLabel:{color:axisFont,width:Math.min(96,frameWidth*.26),overflow:'truncate'},axisLine:{show:false}}:valueAxis}:{}),
   ...(canZoom?{dataZoom:[{type:'inside',xAxisIndex:0,filterMode:'none',zoomOnMouseWheel:'ctrl',moveOnMouseMove:true,preventDefaultMouseMove:true},
    {type:'slider',xAxisIndex:0,filterMode:'none',height:15,bottom:5,borderRadius:0,handleSize:'115%',handleIcon:'path://M0,0H6V20H0Z',moveHandleIcon:'path://M0,0H14V2H0Z M0,4H14V6H0Z',brushSelect:true,showDetail:false,
     backgroundColor:'#f4f5f7',dataBackground:{lineStyle:{color:'#bac5d1',width:1},areaStyle:{color:'#e5e9ee',opacity:.5}},
     selectedDataBackground:{lineStyle:{color:'#78649b',width:1},areaStyle:{color:'#e4deed',opacity:.5}},fillerColor:'rgba(107,76,152,.08)',borderColor:'transparent',
     handleStyle:{borderRadius:0,color:'#fff',borderColor:'#78678e',borderWidth:1},moveHandleStyle:{color:'#aa9dbb',opacity:.55},brushStyle:{color:'#937bb3',opacity:.15},
     emphasis:{handleStyle:{borderColor:'#5c4085'},moveHandleStyle:{color:'#89749e',opacity:.8}}}]}:{}),
   ...(type==='heatmap'?{visualMap:{show:false,min:0,max:Math.max(1,...chartSeries.flatMap(series=>series.data.map(d=>Number(d.value?.[2]||0)))),inRange:{color:['#eef5fb','#197ac0']}}}:{}),series:chartSeries
  };
  if(cartesian&&!mapSpark)option.media=[
   {query:{maxWidth:539},option:{grid:{left:horizontal?84:42,right:14}}},
   {query:{minWidth:540},option:{grid:{left:horizontal?110:58,right:25}}}
  ];
  if(mapSpark){
   option.textStyle.fontFamily=chartFont;
   option.aria.label.description=String(spec.title||text('Observed trend','观测趋势'))+'. '+text('Use Left and Right to inspect exact values. Enter opens records.','使用左右方向键查看精确值，按 Enter 打开明细。');
   Object.assign(option.tooltip.axisPointer,{type:'line',lineStyle:{color:'#a3b1bd',type:'dashed'},label:{show:false}});
   Object.assign(option.grid,{left:5,right:5,top:6,bottom:6});
   if(cartesian){Object.assign(option.xAxis,{show:false});Object.assign(option.yAxis,{show:false,scale:true,boundaryGap:['15%','15%']});}
  }
  try{const r=frame.getBoundingClientRect();state.chart=runtime.init(canvas,null,{renderer:'canvas',width:Math.max(1,frameWidth),height:mapSpark?60:r.height||320,devicePixelRatio:typeof devicePixelRatio==='number'?devicePixelRatio:1});state.chart.setOption(option);}catch(error){state.chart?.dispose?.();if(live()){host.replaceChildren(element('div','adviser-chart-error',text('The chart is unavailable. Use the exact data table below.','图表暂时不可用，请查看下方精确数据表。')));onError?.(error);}return null;}
  const updateRange=()=>{if(!live())return;range.textContent=labels[state.start]?.label+' – '+labels[state.end]?.label;apply.disabled=state.start===0&&state.end===length-1;host.dataset.chartRange=state.start+':'+state.end;};
  const activePoint=()=>{const s=normalized.find(series=>state.selected[series.name]!==false&&series.data[state.index]&&series.data[state.index].value_exact!==null&&series.data[state.index].value_exact!==undefined&&series.data[state.index].value_exact!==''&&(!mapSpark||decimalCoordinate(series.data[state.index].value_exact)!==null));return s?{series:s,point:s.data[state.index]}:null;};
  const inspect=(index,show=false)=>{if(!live())return;state.index=Math.max(state.start,Math.min(state.end,index));const current=labels[state.index];readout.replaceChildren(element('span','',current?.label||''));const titleParts=[spec.title,current?.label].filter(Boolean);for(const s of normalized){if(state.selected[s.name]===false)continue;const p=s.data[state.index],row=element('span');row.append(element('span','',s.name+' '),element('strong','',format(p,spec,s)));readout.append(row);if(mapSpark)titleParts.push(s.name+': '+format(p,spec,s));}if(mapSpark)canvas.setAttribute('title',titleParts.join(' · '));host.dataset.chartActiveIndex=String(state.index);prev.disabled=state.index<=state.start;next.disabled=state.index>=state.end;drill.disabled=!activePoint()?.point?.drill;if(show){const si=normalized.findIndex(s=>state.selected[s.name]!==false&&decimalCoordinate(s.data[state.index]?.value_exact)!==null);if(si>=0)state.chart.dispatchAction({type:'showTip',seriesIndex:si,dataIndex:state.index});else state.chart.dispatchAction({type:'hideTip'});}};
  const doDrill=()=>{if(!live())return;const current=activePoint();if(current?.point?.drill)onDrill?.(current.point.drill,{key:current.point.key,label:current.point.label,series:current.series.id,chartId:spec.id});};
  const applyZoom=(start,end)=>{if(!live())return;state.start=Math.max(0,Math.min(length-1,Math.floor(start)));state.end=Math.max(state.start,Math.min(length-1,Math.ceil(end)));state.chart.dispatchAction({type:'dataZoom',start:state.start/Math.max(1,length-1)*100,end:state.end/Math.max(1,length-1)*100});updateRange();inspect(state.index);};
  if(!mapSpark&&(normalized.length>1||type==='line'||type==='bar'))for(const [index,series]of normalized.entries()){
   const swatch=element('span','adviser-chart-swatch');swatch.dataset.color=String(colorSlot(series.id,index));swatch.dataset.series=series.id;swatch.setAttribute('aria-hidden','true');
   if(normalized.length===1){const label=element('span','adviser-shop-series-label');label.append(swatch,element('span','',spec.title&&spec.title!==series.name?spec.title+' · '+series.name:series.name));legend.append(label);continue;}
   const btn=button(series.name,'legend');btn.dataset.chartSeries=series.id;btn.setAttribute('aria-pressed','true');btn.prepend(swatch);legend.append(btn);listen(btn,'click',()=>{if(live())state.chart.dispatchAction({type:'legendToggleSelect',name:series.name});});
  }
  state.chart.on('legendselectchanged',event=>{if(!live())return;state.selected={...state.selected,...event.selected};for(const btn of legend.querySelectorAll('[data-chart-series]')){const s=normalized.find(x=>x.id===btn.dataset.chartSeries);btn.setAttribute('aria-pressed',String(state.selected[s.name]!==false));}inspect(state.index);});
  state.chart.on('updateAxisPointer',event=>{if(!live())return;const axis=event.axesInfo?.find(a=>a.axisDim===(horizontal?'y':'x'))||event.axesInfo?.[0];if(axis?.value===undefined)return;let index=typeof axis.value==='number'?Math.round(axis.value):labels.findIndex(l=>l.key===axis.value||l.label===axis.value);if(index>=0&&index!==state.index)inspect(index);});
  state.chart.on('click',event=>{if(!live()||event.componentType!=='series')return;const si=event.data?.seriesIndex??event.seriesIndex??0,index=event.data?.pointIndex??event.dataIndex,series=normalized[si],point=series?.data[index];if(point?.drill&&decimalCoordinate(point.value_exact)!==null)onDrill?.(point.drill,{key:point.key,label:point.label,series:series.id,chartId:spec.id});});
  state.chart.on('datazoom',event=>{
   if(!live())return;
   const zoom=event.batch?.[0]||event;
   // The slider moves continuously, but a category axis always snaps to whole observations.
   const axis=state.chart.getModel?.()?.getComponent?.('xAxis')?.axis;
   const extent=axis?.type==='category'?axis.scale.getExtent():null;
   const left=extent?.[0]??Math.round(Number(zoom.start??0)/100*(length-1));
   const right=extent?.[1]??Math.round(Number(zoom.end??100)/100*(length-1));
   state.start=Math.max(0,Math.min(length-1,left));
   state.end=Math.max(state.start,Math.min(length-1,right));
   updateRange();inspect(state.index);
  });
  listen(prev,'click',()=>inspect(state.index-1,true));listen(next,'click',()=>inspect(state.index+1,true));listen(drill,'click',doDrill);listen(zoomIn,'click',()=>{const count=state.end-state.start,cut=Math.max(1,Math.floor(count*.2));if(count>1)applyZoom(state.start+cut,state.end-cut);});listen(zoomOut,'click',()=>{const add=Math.max(1,Math.ceil((state.end-state.start)*.3));applyZoom(state.start-add,state.end+add);});listen(reset,'click',()=>applyZoom(0,length-1));listen(apply,'click',()=>{if(!live()||!canApplyDates)return;const first=labels[state.start],last=labels[state.end],from=first?.from||String(first?.key||''),to=last?.to||String(last?.key||'');if(/^\d{4}-\d{2}-\d{2}$/.test(from)&&/^\d{4}-\d{2}-\d{2}$/.test(to))onRange?.({from,to,start:state.start,end:state.end,chartId:spec.id});});
  listen(canvas,'keydown',event=>{if(!live())return;if((mapSpark?['ArrowLeft','ArrowRight','Home','End','Enter','Escape']:['ArrowLeft','ArrowRight','Home','End','Enter','+','-','Escape']).includes(event.key))event.preventDefault();if(event.key==='ArrowLeft')inspect(state.index-1,true);if(event.key==='ArrowRight')inspect(state.index+1,true);if(event.key==='Home')inspect(state.start,true);if(event.key==='End')inspect(state.end,true);if(event.key==='Enter')doDrill();if(event.key==='Escape')state.chart.dispatchAction({type:'hideTip'});if(!mapSpark&&event.key==='+')zoomIn.click();if(!mapSpark&&event.key==='-')zoomOut.click();});
  const resize=()=>{if(!live())return;const r=frame.getBoundingClientRect();if(r.width>0){frameWidth=r.width;state.chart.resize({width:Math.max(1,r.width),height:mapSpark?60:r.height||320,silent:true});}};
  if(typeof ResizeObserver==='function'){state.observer=new ResizeObserver(resize);state.observer.observe(frame);}else if(typeof window!=='undefined')listen(window,'resize',resize);
  state.dispose=()=>{if(state.disposed)return;state.disposed=true;state.observer?.disconnect();for(const [el,name,handler]of state.listeners)el.removeEventListener(name,handler);state.listeners=[];state.chart?.dispose();instances.delete(state);};instances.add(state);updateRange();inspect(0);return {dispose:state.dispose,chart:state.chart,inspect:index=>inspect(index,true)};
 }
 return {mount,disposeAll(){epoch++;for(const instance of [...instances])instance.dispose();},destroy(){destroyed=true;epoch++;for(const instance of [...instances])instance.dispose();}};
}
`;
