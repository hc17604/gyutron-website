import {DRAFT_MEDIA,DRAFT_MEDIA_LIMIT} from '../platform/catalog-media.mjs';

export const CATALOG_DRAFT_MEDIA=String.raw`
function createDraftMedia({text,esc,attr,page,onChange}){
 const library=${JSON.stringify(DRAFT_MEDIA.map(({id,model,src})=>({id,model,src})))};
 const limit=${DRAFT_MEDIA_LIMIT}, lookup=new Map(library.map(item=>[item.id,item]));
 let selected=[],picker=null;
 const image=(item,lazy=false)=>'<img src="'+attr(item.src)+'" alt="'+attr(item.model)+'" '+(lazy?'loading="lazy"':'')+' decoding="async">';
 const role=(index)=>index===0?text('Main image','主图'):text('Additional image','附图');
 const action=(kind,id,label)=>'<button type="button" data-media-'+kind+'="'+attr(id)+'" aria-label="'+attr(label+' · '+(lookup.get(id)?.model||id))+'">'+esc(label)+'</button>';
 function editor(editable){
  if(!editable)return view(selected);
  const choose='<button type="button" class="'+(selected.length?'draft-media-choose':'draft-media-add')+'" data-media-pick>'+(selected.length?'':'<b aria-hidden="true">＋</b>')+esc(text('Choose images','选择图库图片'))+'</button>';
  return '<section class="draft-media" data-draft-media-editor><header><h3>'+esc(text('Product images','商品图片'))+'</h3><span>'+selected.length+' / '+limit+'</span>'+(selected.length?choose:'')+'</header><div class="draft-media-strip">'+selected.map((id,i)=>{
   const item=lookup.get(id);
   return '<figure><div class="draft-media-photo">'+(item?image(item):esc(id))+'</div><figcaption><strong>'+esc(role(i))+'</strong><span>'+esc(item?.model||id)+'</span></figcaption><div class="draft-media-actions">'+(i?action('primary',id,text('Make main','设为主图')):'')+action('remove',id,text('Remove','移除'))+'</div></figure>';
  }).join('')+(selected.length?'':choose)+'</div></section>';
 }
 function view(ids){
  if(!ids?.length)return '';
  const items=ids.map(id=>lookup.get(id)).filter(Boolean);if(!items.length)return '';
  return '<section class="draft-media draft-media-view" data-media-view><header><h3>'+esc(text('Product images','商品图片'))+'</h3></header><figure class="draft-media-hero">'+image(items[0])+'<figcaption>'+esc(role(0)+' · '+items[0].model)+'</figcaption></figure>'+(items.length>1?'<div class="draft-media-thumbs">'+items.map((item,index)=>'<button type="button" data-media-inspect="'+attr(item.id)+'" aria-pressed="'+String(index===0)+'" aria-label="'+attr(role(index)+' · '+item.model)+'">'+image(item,true)+'</button>').join('')+'</div>':'')+'</section>';
 }
 function inspect(el){
  const item=lookup.get(el.dataset.mediaInspect),container=el.closest('[data-media-view]');if(!item||!container)return;
  const controls=[...container.querySelectorAll('[data-media-inspect]')],index=controls.indexOf(el);
  for(const control of controls)control.setAttribute('aria-pressed',String(control===el));
  const hero=container.querySelector('figure img');hero.src=item.src;hero.alt=item.model;
  container.querySelector('figcaption').textContent=role(index)+' · '+item.model;
 }
 function redraw(focus){
  const block=page.querySelector('[data-draft-media-editor]');if(!block)return;
  block.outerHTML=editor(true);onChange();page.querySelector(focus||'[data-media-pick]')?.focus({preventScroll:true});
 }
 function close(restore=false){
  if(!picker)return;const d=picker;picker=null;if(d.open)d.close();d.remove();
  if(restore)page.querySelector('[data-media-pick]')?.focus({preventScroll:true});
 }
 function open(){
  if(picker||document.querySelector('dialog[open]'))return;
  const d=document.createElement('dialog');picker=d;const draft=selected.slice();
  d.className='draft-image-picker';d.setAttribute('aria-labelledby','draft-image-picker-title');
  d.innerHTML='<header><h2 id="draft-image-picker-title">'+esc(text('Product image library','商品图库'))+'</h2><button type="button" data-picker-close aria-label="'+attr(text('Close','关闭'))+'">×</button></header><label class="draft-picker-search"><span>'+esc(text('Search by model','按型号搜索'))+'</span><input type="search" data-picker-search maxlength="100"></label><div class="draft-picker-results"></div><footer><span data-picker-count role="status"></span><button type="button" class="button button-primary" data-picker-apply>'+esc(text('Use selected images','使用所选图片'))+'</button></footer>';
  const results=d.querySelector('.draft-picker-results'), search=d.querySelector('[data-picker-search]');
  function sync(){
   for(const el of results.querySelectorAll('input')){el.checked=draft.includes(el.value);el.disabled=!el.checked&&draft.length>=limit;}
   d.querySelector('[data-picker-count]').textContent=text('Selected','已选')+' '+draft.length+' / '+limit;
  }
  function render(){
   const q=search.value.trim().toLowerCase(),items=library.filter(item=>item.model.toLowerCase().includes(q)||item.id.includes(q));
   results.innerHTML=items.length?items.map(item=>'<label class="draft-picker-item"><input type="checkbox" value="'+attr(item.id)+'">'+image(item,true)+'<span>'+esc(item.model)+'</span></label>').join(''):'<p>'+esc(text('No matching models','没有匹配型号'))+'</p>';results.scrollTop=0;sync();
  }
  d.addEventListener('change',event=>{const option=event.target;if(!option.matches('input[type=checkbox]'))return;const i=draft.indexOf(option.value);if(option.checked&&i<0&&draft.length<limit)draft.push(option.value);else if(!option.checked&&i>=0)draft.splice(i,1);sync();});
  search.addEventListener('input',render);d.addEventListener('cancel',event=>{event.preventDefault();close(true);});
  d.querySelector('[data-picker-close]').addEventListener('click',()=>close(true));
  d.querySelector('[data-picker-apply]').addEventListener('click',()=>{selected=draft.slice();close();redraw();});
  render();document.body.append(d);d.showModal();search.focus({preventScroll:true});
 }
 function click(el){
  if(el.hasAttribute('data-media-inspect')){inspect(el);return true;}
  if(el.hasAttribute('data-media-pick')){open();return true;}
  const id=el.dataset.mediaPrimary||el.dataset.mediaRemove,index=selected.indexOf(id);
  if(!id||index<0)return false;
  selected.splice(index,1);
  if(el.hasAttribute('data-media-primary'))selected.unshift(id);
  const focus=el.hasAttribute('data-media-primary')?'[data-media-remove="'+id+'"]':selected.length?'[data-media-remove="'+selected[Math.min(index,selected.length-1)]+'"]':'[data-media-pick]';
  redraw(focus);return true;
 }
 function thumbnail(id){const item=lookup.get(id);return item?'<img class="catalog-draft-row-photo" src="'+attr(item.src)+'" alt="" width="42" height="42" loading="lazy">':'';}
 return {editor,view,inspect,close,click,thumbnail,ids:()=>selected.slice(),reset:ids=>{close();selected=Array.isArray(ids)?ids.slice():[];}};
}
`;
