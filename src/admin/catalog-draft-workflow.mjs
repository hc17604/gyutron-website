/** Internal product draft and review screens, bundled into the catalogue module. */
import {CATALOG_DRAFT_MEDIA} from './catalog-draft-media-client.mjs';
import {CATALOG_TRADE} from '../platform/catalog-trade.mjs';

export const CATALOG_DRAFT_WORKFLOW=String.raw`
${CATALOG_DRAFT_MEDIA}
function createCatalogueDrafts({state,page,api,text,esc,attr,icon,button,heading,href,nextParams,navigate,confirmAction,notify,date}){
 const trade=${JSON.stringify(CATALOG_TRADE)};
 const terms=[['sales_unit','Sales unit','销售单位'],['min_order_qty','Minimum order quantity','起订量'],['lead_time_days','Dispatch lead time (days)','备货天数']];
 const statuses=['draft','in_review','approved'];
 const fields=[['title','Product name','商品名称',200],['model','Model','型号',100],['category','Category','分类',100],['description','Description','商品描述',4000]];
 const empty={title:'',model:'',category:'',description:''};
 let params=new URLSearchParams(),row=null,cap={},entries=[],meta={},busy=false,dirty=false,ticket=0,ready=false;
 let createKey='',submittedFields=null;
 let preview=null,stopSections;
 const media=createDraftMedia({text,esc,attr,page,onChange:sync});
 const validStatus=status=>statuses.includes(status);
 const statusText=status=>({draft:text('Drafts','草稿箱'),in_review:text('Pending approval','待审核'),approved:text('Approved','已通过')})[status];
 const rowStatus=status=>status==='draft'?text('Draft','草稿'):statusText(status);
 const stageIcon=status=>icon(({draft:'file-text',in_review:'clock',approved:'check'})[status]);
 const queue=()=>params.get('queue');
 const link=(changes,label,extra='')=>'<a href="'+attr(href(nextParams(changes)))+'" '+extra+'>'+esc(label)+'</a>';
 const tabLink=(status,label,selected)=>link({queue:status||null,draft:null,draft_page:null,draft_q:null,id:null},label,'data-product-queue="'+status+'"'+(selected?' aria-current="page"':''));
 const tabs=(current='')=>statuses.map(status=>tabLink(status,statusText(status),current===status)).join('');
 const queueTabs=()=>'<nav class="catalog-scope-tabs catalog-review-tabs" aria-label="'+attr(text('Product queues','商品队列'))+'">'+tabLink('',text('All catalogue entries','全部目录商品'),false)+tabs(queue())+'</nav>';
 const recordLink=(id,label)=>link({draft:id,id:null},label,'data-product-draft-open="'+attr(id)+'"');
 const back=()=>link({draft:null},text('Back to queue','返回队列'),'class="text-link" data-product-queue-back');
 const canEdit=()=>Boolean(cap.write)&&(!row||row.status==='draft');
 const isNew=()=>params.get('draft')==='new';
 const dataPath=id=>'catalog-drafts/'+encodeURIComponent(id);
 function values(form){
  const record=Object.fromEntries(fields.map(([key])=>[key,form.querySelector('[name="'+key+'"]').value]));
  for(const [key] of terms){
   const value=form.querySelector('[name="'+key+'"]')?.value||'';
   record[key]=value===''?null:key==='sales_unit'?value:Number(value);
  }
  if(media.ids().length||row?.media_ids?.length)record.media_ids=media.ids();
  return record;
 }
 function displayTerm(key,value){
  if(value==null||value==='')return '—';
  if(key==='sales_unit')return Object.hasOwn(trade.units,value)?text(...trade.units[value]):'—';
  return String(value);
 }
 function tradeSection(record,editable){
  const title='<h3>'+esc(text('Trade terms','交易信息'))+'</h3>';
  const content=terms.map(([key,en,zh])=>{
   const value=record[key],label=esc(text(en,zh));
   if(!editable)return '<div><dt>'+label+'</dt><dd>'+esc(displayTerm(key,value))+'</dd></div>';
   if(key==='sales_unit')return '<label><span>'+label+'</span><select name="sales_unit"'+(record.min_order_qty!=null?' required':'')+'><option value="">'+esc(text('Select a unit','选择销售单位'))+'</option>'+Object.entries(trade.units).map(([unit,names])=>'<option value="'+attr(unit)+'"'+(unit===value?' selected':'')+'>'+esc(text(...names))+'</option>').join('')+'</select></label>';
   const [min,max]=trade.bounds[key];
   return '<label><span>'+label+'</span><input type="number" inputmode="numeric" step="1" min="'+min+'" max="'+max+'" name="'+key+'" value="'+attr(value??'')+'" aria-describedby="note-'+key+'"><small id="note-'+key+'">'+esc(key==='lead_time_days'?text('0 means same-day dispatch.','0 表示当天可发货。'):text('Whole sales units per order.','每笔订单的最少销售单位数。'))+'</small></label>';
  }).join('');
  return '<section class="catalog-trade-section">'+title+(editable?'<div class="catalog-trade-fields">'+content+'</div>':'<dl class="catalog-trade-fields">'+content+'</dl>')+'</section>';
 }
 const failure=(error,fallback)=>error?.code==='VERSION_CONFLICT'?text('Another person updated this draft. Your edits are still here. Reload the latest version before saving.','这份草稿已被更新。当前输入已保留，请先加载最新版本。'):error?.code==='INVALID_STATE'?text('This draft has changed status. Reload it to see the available actions.','这份草稿的状态已改变，请加载最新版本查看可用操作。'):error?.message||fallback;
 function shell(content,actions=''){
  return '<div class="catalog-page-top">'+heading(text('Product management','商品管理'),'')+'<div class="catalog-page-actions">'+actions+'</div></div><section class="catalog-workspace catalog-review-workspace">'+queueTabs()+content+'</section>';
 }
 function showList(){
  const search=params.get('draft_q')||'',newLink=cap.write?link({queue:'draft',draft:'new',id:null},text('New draft','新建草稿'),'class="button button-primary" data-product-new'):'';
  const searchForm='<form class="catalog-review-search" data-product-queue-search><label><span>'+esc(text('Find a product','查找商品'))+'</span><input type="search" name="draft_q" value="'+attr(search)+'" maxlength="200" placeholder="'+attr(text('Product name or model','商品名称或型号'))+'"></label><button class="button" type="submit">'+icon('search')+esc(text('Search','搜索'))+'</button>'+(search?link({draft_q:null,draft_page:null},text('Clear','清除'),'class="text-link"'):'')+'</form>';
  const headingText=statusText(queue()),n=Number(meta.total)||0;
  const list=entries.length?'<table class="catalog-review-list"><thead><tr>'+[text('Product information','商品资料'),text('Category','分类'),text('Status','状态'),text('Last updated','上次更新')].map(v=>'<th scope="col">'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+entries.map(item=>'<tr><th scope="row"><div class="catalog-draft-row-title">'+media.thumbnail(item.media_ids?.[0])+'<div>'+recordLink(item.id,item.title)+'<small>'+esc(item.model)+'</small></div></div></th><td>'+esc(item.category||'—')+'</td><td><span class="catalog-review-state" data-state="'+attr(item.status)+'">'+esc(rowStatus(item.status))+'</span></td><td>'+esc(date?.(item.updated_at,true)||item.updated_at||'—')+'</td></tr>').join('')+'</tbody></table>':'<div class="catalog-empty"><h3>'+esc(search?text('No matching products','没有匹配的商品'):text('No products in this queue','此队列暂无商品'))+'</h3></div>';
  const pg=Number(meta.page)||1,pages=Math.max(1,Number(meta.pages)||1);
  const pager=pages>1?'<footer class="catalog-pagination">'+(pg>1?link({draft_page:pg-1},text('Previous','上一页')):'')+'<span>'+pg+' / '+pages+'</span>'+(pg<pages?link({draft_page:pg+1},text('Next','下一页')):'')+'</footer>':'';
  const header='<header class="catalog-queue-heading"><div class="catalog-queue-title"><span class="catalog-stage-icon" data-state="'+attr(queue())+'">'+stageIcon(queue())+'</span><h2 tabindex="-1" data-queue-title>'+esc(headingText)+' <small>'+n+'</small></h2></div>'+searchForm+'</header>';
  page.innerHTML=shell('<div class="catalog-review-panel catalog-queue-panel">'+header+list+pager+'</div>',newLink);
 }
 function watchSections(){
  const nav=page.querySelector('[data-draft-section-nav]');
  if(!nav)return;
  const controls=[...nav.querySelectorAll('[data-section-jump]')];
  const sections=controls.map(el=>nav.parentElement.querySelector('#'+el.getAttribute('aria-controls')));
  const topbar=document.querySelector('.topbar');
  const listeners=new AbortController();
  let frame=0,chosen=null;
  function select(index){
   for(const [i,control] of controls.entries()){
    if(i===index)control.setAttribute('aria-current','location');else control.removeAttribute('aria-current');
   }
  }
  function update(){
   frame=0;
   if(chosen!==null){select(chosen);return;}
   const style=nav.ownerDocument?.defaultView?.getComputedStyle(nav);
   const stickyTabs=style?.position==='sticky'&&style.flexDirection==='row';
   const line=(topbar?.getBoundingClientRect().bottom||0)+(stickyTabs?nav.offsetHeight+8:16);
   let index=0;
   for(let i=1;i<sections.length;i++)if(sections[i].getBoundingClientRect().top<=line+1)index=i;
   const scroller=document.scrollingElement;
   if(scroller&&scroller.scrollTop>0&&scroller.scrollTop+scroller.clientHeight>=scroller.scrollHeight-2)index=sections.length-1;
   select(index);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  function release(){chosen=null;schedule();}
  const options={signal:listeners.signal};
  nav.addEventListener('click',event=>{
   const control=event.target.closest('[data-section-jump]');if(!control)return;
   const index=controls.indexOf(control);if(index<0)return;
   chosen=index;select(index);
   const target=sections[index];target.focus({preventScroll:true});
   target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  },options);
  window.addEventListener('scroll',schedule,{...options,capture:true,passive:true});
  window.addEventListener('resize',schedule,options);
  window.addEventListener('wheel',release,{...options,passive:true});
  window.addEventListener('pointerdown',event=>{if(!nav.contains(event.target))release();},options);
  window.addEventListener('keydown',event=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key))release();},options);
  nav.parentElement.addEventListener('focusin',event=>{
   const index=sections.findIndex(section=>section.contains(event.target));
   if(index>=0&&sections[index]!==event.target){chosen=index;select(index);}
  },options);
  update();
  return ()=>{listeners.abort();if(frame)cancelAnimationFrame(frame);};
 }
 function editor(){
  const editable=canEdit(),record=row||empty;
  const title=isNew()?text('New product draft','新建商品草稿'):row.title;
  const inputs=fields.map(([key,en,zh,max])=>{
   if(!editable)return '<div class="catalog-review-read"><dt>'+esc(text(en,zh))+'</dt><dd>'+esc(record[key]||'—')+'</dd></div>';
   const common='name="'+key+'" maxlength="'+max+'"'+(['title','model'].includes(key)?' required':'');
   return '<label><span>'+esc(text(en,zh))+(['title','model'].includes(key)?' <b aria-hidden="true">*</b>':'')+'</span>'+(key==='description'?'<textarea '+common+' rows="5">'+esc(record[key]||'')+'</textarea>':'<input '+common+' value="'+attr(record[key]||'')+'">')+'</label>';
  }).join('');
  let actions=button(text('Preview','预览'),'data-product-draft-preview aria-haspopup="dialog"','eye');
  if(editable)actions+='<button class="button button-primary" type="submit" data-product-save>'+icon('check')+esc(text('Save draft','保存草稿'))+'</button>';
  if(row?.status==='draft'&&cap.write)actions+=button(text('Submit for approval','提交审核'),'data-product-transition="submit"','arrow-right');
  if(row?.status==='in_review'&&cap.review)actions+=button(text('Approve','通过审核'),'data-product-transition="approve"','check',true)+button(text('Return to drafts','退回草稿箱'),'data-product-transition="return"','arrow-left');
  const stage=row?.status||'draft';
  const updated=row?.updated_at?'<small class="catalog-record-time">'+esc(text('Last updated','上次更新'))+' '+esc(date?.(row.updated_at,true)||row.updated_at)+'</small>':'';
  const header='<header class="catalog-review-heading">'+back()+'<div class="catalog-record-title"><span class="catalog-stage-icon" data-state="'+attr(stage)+'">'+stageIcon(stage)+'</span><div><h2 tabindex="-1" data-queue-title>'+esc(title)+'</h2>'+updated+'</div></div>'+(row?'<span class="catalog-review-state" data-state="'+attr(stage)+'">'+esc(rowStatus(stage))+'</span>':'')+'</header>';
  const basicInfo='<section class="catalog-basic-section"><h3>'+esc(text('Basic information','基本资料'))+'</h3>'+(editable?'<div class="catalog-review-fields">'+inputs+'</div>':'<dl class="catalog-review-fields">'+inputs+'</dl>')+'</section>';
  const pictures=media.editor(editable)||'<section class="draft-media"><header><h3>'+esc(text('Product images','商品图片'))+'</h3></header><p>'+esc(text('No product images.','暂无商品图片。'))+'</p></section>';
  const sections=[['images',text('Images','图片'),pictures],['basic',text('Basic info','基本资料'),basicInfo],['trade',text('Trade terms','交易信息'),tradeSection(record,editable)]];
  const navigation='<nav class="catalog-section-nav" data-draft-section-nav aria-label="'+attr(text('Product sections','商品分区'))+'">'+sections.map(([id,label],i)=>'<button type="button" data-section-jump="'+id+'" aria-controls="catalog-section-'+id+'"'+(i===0?' aria-current="location"':'')+'>'+esc(label)+'</button>').join('')+'</nav>';
  const content=sections.map(([id,label,body])=>'<div class="catalog-section-target" id="catalog-section-'+id+'" tabindex="-1" role="group" aria-label="'+attr(label)+'">'+body+'</div>').join('');
  page.innerHTML=shell('<article class="catalog-review-panel catalog-editor-panel">'+header+'<div class="catalog-editor-layout">'+navigation+'<form data-product-draft-form>'+content+'<div data-product-draft-error role="alert"></div><p data-product-dirty-note hidden>'+esc(text('Save your changes before submitting.','请先保存修改，再提交审核。'))+'</p><div class="catalog-review-actions">'+actions+'</div></form></div></article>');
 }
 function sync(){
  const form=page.querySelector('[data-product-draft-form]');if(!form||!canEdit())return;
  const current=values(form);dirty=fields.some(([key])=>current[key]!==String((row||empty)[key]||''))||terms.some(([key])=>current[key]!==((row||empty)[key]??null))||JSON.stringify(media.ids())!==JSON.stringify(row?.media_ids||[]);
  const unit=form.querySelector('[name=sales_unit]');if(unit)unit.required=current.min_order_qty!=null;
  const send=form.querySelector('[data-product-transition="submit"]');if(send)send.disabled=busy||dirty;
  const note=form.querySelector('[data-product-dirty-note]');if(note)note.hidden=!dirty||!send;
 }
 function openDraftPreview(opener){
  if(!ready||busy||preview||document.querySelector('dialog[open]'))return;
  const form=opener.closest('form'),record=canEdit()?values(form):row;
  const dialog=document.createElement('dialog'),stage=row?.status||'draft';
  dialog.className='catalog-draft-preview';
  dialog.setAttribute('aria-labelledby','catalog-draft-preview-label');
  const closeLabel=text('Close preview','关闭预览');
  const closeButton='<button type="button" class="icon-button" data-product-preview-close aria-label="'+attr(closeLabel)+'" title="'+attr(closeLabel)+'">'+icon('x')+'</button>';
  const header='<header><h2 id="catalog-draft-preview-label">'+esc(text('Product preview','商品预览'))+'</h2>'+closeButton+'</header>';
  const title=record.title.trim()||text('Untitled product','未命名商品');
  const details=fields.filter(([key])=>key==='model'||key==='category').map(([key,en,zh])=>
   '<div><dt>'+esc(text(en,zh))+'</dt><dd>'+esc(record[key]?.trim()||'—')+'</dd></div>').join('');
  const description=record.description?.trim()||text('No description added.','尚未填写商品描述。');
  dialog.innerHTML=header+'<div class="catalog-draft-preview-body"><span class="catalog-review-state" data-state="'+attr(stage)+'">'+esc(rowStatus(stage))+'</span><h3>'+esc(title)+'</h3>'+media.view(record.media_ids)+'<dl>'+details+'</dl>'+tradeSection(record,false)+'<section><h4>'+esc(text('Product description','商品描述'))+'</h4><p>'+esc(description)+'</p></section></div>';
  preview=dialog;
  dialog.addEventListener('click',event=>{const thumb=event.target.closest('[data-media-inspect]');if(thumb)media.inspect(thumb);});
  function dismiss(){
   if(preview!==dialog)return;
   closeDraftPreview();
   if(opener.isConnected)opener.focus({preventScroll:true});
  }
  dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss();});
  dialog.querySelector('[data-product-preview-close]').addEventListener('click',dismiss);
  document.body.append(dialog);dialog.showModal();
  dialog.querySelector('[data-product-preview-close]').focus({preventScroll:true});
 }
 function closeDraftPreview(){
  if(!preview)return;
  if(preview.open)preview.close();
  preview.remove();preview=null;
 }
 function deactivate(){stopSections?.();stopSections=null;media.reset([]);closeDraftPreview();ticket++;ready=false;dirty=false;row=null;cap={};createKey='';submittedFields=null;}
 async function load(next,signal){
  stopSections?.();stopSections=null;
  const seq=++ticket;params=new URLSearchParams(next);row=null;dirty=false;ready=false;cap={};const id=params.get('draft');
  page.innerHTML=shell('<div class="catalog-loading" role="status">'+esc(text('Loading queue…','正在加载队列…'))+'</div>');
  try{
   const q=new URLSearchParams({status:queue(),page:params.get('draft_page')||'1',limit:'25'});
   if(params.get('draft_q'))q.set('q',params.get('draft_q'));
   if(isNew())q.set('limit','1');
   const res=await api(id&&!isNew()?dataPath(id):'catalog-drafts?'+q,{signal});
   if(seq!==ticket||signal?.aborted)return;
   cap=res.capabilities||{};
   if(id&&!isNew()&&(!res.data||res.data.id!==id))throw Error(text('Unexpected draft response.','草稿响应有误。'));
   if(!id&&!Array.isArray(res.data))throw Error(text('Unexpected queue response.','队列响应有误。'));
   if(isNew()&&!cap.write)throw Error(text('You have read-only access to product drafts.','当前账号仅可查看商品草稿。'));
   if(isNew()){createKey=crypto.randomUUID();submittedFields=null;}
   ready=true;
   if(id){row=isNew()?null:res.data;media.reset(row?.media_ids);editor();}
   else{entries=res.data;meta=res.meta||{};showList();}
   if(isNew()&&window.scrollY>0)window.scrollTo({top:0,behavior:'instant'});
   page.querySelector(isNew()?'[data-product-draft-form] [name=title]':'[data-queue-title]')?.focus({preventScroll:true});
   if(id)stopSections=watchSections();
  }catch(error){if(seq!==ticket||signal?.aborted)return;ready=false;page.innerHTML=shell('<div class="catalog-error" role="alert">'+esc(failure(error,text('Could not load this queue.','队列暂时无法读取。')))+' '+button(text('Retry','重试'),'data-product-reload')+' '+back()+'</div>');}
 }
 async function send(action,form){
  if(!ready||busy||state.tab!=='catalog')return;
  const save=action==='save',id=row?.id,allowed=save?canEdit():action==='submit'?row?.status==='draft'&&cap.write&&!dirty:['approve','return'].includes(action)&&row?.status==='in_review'&&cap.review;
  if(!allowed||save&&!form.reportValidity())return;
  const seq=ticket;
  if(action==='approve'&&!(await confirmAction(text('Approve this product draft for internal use?','确认通过这项商品的内部审核？'),text('Approve','通过审核'))))return;
  if(seq!==ticket||busy)return;
  const payload=save?values(form):{};
  if(row){payload.version=row.version;if(save&&JSON.stringify(payload.media_ids||[])===JSON.stringify(row.media_ids||[]))delete payload.media_ids;}
  const options={method:save&&id?'PATCH':'POST',body:payload};
  if(save&&!id){
   const signature=JSON.stringify(payload);
   if(submittedFields!==null&&signature!==submittedFields)createKey=crypto.randomUUID();
   submittedFields=signature;options.headers={'Idempotency-Key':createKey};
  }
  busy=true;form.setAttribute('aria-busy','true');for(const el of form.querySelectorAll('input,textarea,select,button'))el.disabled=true;
  const errorBox=form.querySelector('[data-product-draft-error]');errorBox.textContent='';
  try{
   const res=await api(save?(id?dataPath(id):'catalog-drafts'):dataPath(id)+'/'+action,options);
   if(seq!==ticket)return;
   if(!res.data?.id||!validStatus(res.data.status))throw Error(text('Unexpected draft response.','草稿响应有误。'));
   const updated=res.data;dirty=false;busy=false;ready=false;notify?.(save?text('Draft saved.','草稿已保存。'):text('Review status updated.','审核状态已更新。'));
   navigate('catalog',nextParams({queue:updated.status,draft:updated.id,draft_page:null}));
  }catch(error){
   if(seq!==ticket)return;
   errorBox.textContent=failure(error,text('Could not save the change.','暂时无法保存更改。'));
   if(['VERSION_CONFLICT','INVALID_STATE'].includes(error?.code))errorBox.insertAdjacentHTML('beforeend',' '+button(text('Reload latest','加载最新版本'),'data-product-reload'));
   errorBox.tabIndex=-1;errorBox.focus();
  }finally{busy=false;if(seq===ticket&&ready){form.setAttribute('aria-busy','false');for(const el of form.querySelectorAll('input,textarea,select,button'))el.disabled=false;sync();}}
 }
 function click(el){if(media.click(el))return true;if(el.hasAttribute('data-product-draft-preview')){openDraftPreview(el);return true;}if(el.hasAttribute('data-product-reload')){navigate('catalog',nextParams());return true;}if(el.hasAttribute('data-product-transition')){void send(el.dataset.productTransition,el.closest('form'));return true;}return false;}
 function submit(form){if(form.hasAttribute('data-product-draft-form')){void send('save',form);return true;}if(form.hasAttribute('data-product-queue-search')){navigate('catalog',nextParams({draft_q:form.querySelector('[name=draft_q]').value.trim(),draft_page:null}));return true;}return false;}
 async function canLeave(){if(busy)return false;return !dirty||await confirmAction(text('Discard the unsaved changes to this product draft?','放弃这份商品草稿中尚未保存的更改？'),text('Discard changes','放弃修改'));}
 return {validStatus,tabs,load,click,submit,sync,canLeave,deactivate,isDirty:()=>dirty,isBusy:()=>busy};
}
`;
