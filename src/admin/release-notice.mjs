// A tab can keep the old in-memory client long after a deployment.
export const WORKSPACE_RELEASE_NOTICE = String.raw`
(()=>{
 const notice=document.getElementById('workspace-release-note');
 const current=notice?.dataset.release;
 if(!current)return;
 const message=notice.querySelector('span'),link=notice.querySelector('a'),dismiss=notice.querySelector('button');
 let next='',ignored='',checked=Date.now(),pending=false;
 function present(){
  const zh=document.documentElement.lang.startsWith('zh');
  message.textContent=zh?'工作台有新版本。':'A workspace update is available.';
  link.textContent=zh?'打开新版工作台':'Open updated workspace';
  dismiss.setAttribute('aria-label',zh?'关闭提示':'Dismiss');
  link.setAttribute('href',location.hash||'#');
 }
 async function check(){
  if(document.visibilityState!=='visible'||pending||Date.now()-checked<60000)return;
  checked=Date.now();pending=true;
  try{
   const response=await fetch('/admin/assets/analytics-views.js',{method:'HEAD',cache:'no-store',credentials:'omit',redirect:'error'});
   const version=response.headers.get('x-gyutron-admin');
   if(!response.ok||!/^\d{4}\.\d{2}\.\d{2}\.\d+$/.test(version||''))return;
   next=version;
   if(next===current||next===ignored){notice.hidden=true;return;}
   present();notice.hidden=false;
  }catch{/* Offline tabs keep working. */}finally{pending=false;}
 }
 dismiss.addEventListener('click',()=>{ignored=next;notice.hidden=true;});
 link.addEventListener('click',()=>{link.setAttribute('href',location.hash||'#');});
 window.addEventListener('hashchange',()=>{if(!notice.hidden)present();});
 document.getElementById('workspace-language')?.addEventListener('change',()=>{if(!notice.hidden)queueMicrotask(present);});
 document.addEventListener('visibilitychange',check);
 window.addEventListener('pageshow',check);window.addEventListener('focus',check);
 window.setInterval(check,300000);
})();
`;
