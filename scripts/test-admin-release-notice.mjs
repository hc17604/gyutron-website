import assert from 'node:assert/strict';
import vm from 'node:vm';
import { WORKSPACE_RELEASE_NOTICE } from '../src/admin/release-notice.mjs';
import { renderAdminWorkspace } from '../src/admin/shell.mjs';

const current='2026.11.30.3', next='2026.12.01.1';
const shell=renderAdminWorkspace({release:current});
assert.match(shell,/id="workspace-release-note" data-release="2026\.11\.30\.3" hidden/);
assert.match(shell,/<a target="_blank" rel="noopener"><\/a>/);
let now=0,version=current,calls=0,check;
const location=new URL('https://example.test/admin?test=1#overview');
function node(){return {addEventListener(key,fn){this[key]=fn;},setAttribute(key,value){this[key]=value;}};}
const children={span:node(),a:node(),button:node()};
const note={hidden:true,dataset:{release:current},querySelector:key=>children[key]};
const document={...node(),documentElement:{lang:'en'},visibilityState:'visible',getElementById:id=>id==='workspace-release-note'?note:null};
const window={...node(),setInterval:fn=>{check=fn;}};
vm.runInNewContext(WORKSPACE_RELEASE_NOTICE,{document,window,location,Date:{now:()=>now},fetch:async(path,opts)=>{
 calls++;assert.equal(path,'/admin/assets/analytics-views.js');assert.equal(opts.method,'HEAD');assert.equal(opts.credentials,'omit');
 if(version==='offline')throw new Error('Offline');return {ok:true,headers:{get:key=>key==='x-gyutron-admin'?version:null}};
}});
await check();assert.equal(calls,0);
now+=60001;document.visibilityState='hidden';await check();assert.equal(calls,0);
document.visibilityState='visible';await window.focus();assert.equal(calls,1);assert.equal(note.hidden,true);
for(const candidate of ['offline','invalid',next]){
 now+=60001;version=candidate;await Promise.all([check(),window.focus()]);assert.equal(note.hidden,candidate!==next);
}
assert.equal(calls,4);assert.equal(children.a.textContent,'Open updated workspace');
location.hash='overview?from=2026-11-01';document.documentElement.lang='zh-CN';window.hashchange();
assert.ok(children.a.href.startsWith('#'));assert.equal(new URL(children.a.href,location).href,location.href);assert.equal(children.a.textContent,'打开新版工作台');
children.button.click();now+=60001;await check();assert.equal(note.hidden,true);
version='2026.12.01.2';now+=60001;await check();assert.equal(note.hidden,false);
console.log('Workspace update notice passed old-tab, offline, visibility, routing, dismissal and language checks.');
