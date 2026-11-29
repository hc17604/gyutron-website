import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { WORKBENCH_COPY } from '../src/admin/extension-locales.mjs';
import { WORKBENCH_ERRORS } from '../src/admin/extension-errors.mjs';
import { WORKBENCH_CLIENT, WORKBENCH_STYLES } from '../src/admin/workbench-ui.mjs';
import { OPERATIONS_CLIENT } from '../src/admin/operations-client.mjs';
import { INTELLIGENCE_CLIENT } from '../src/admin/intelligence-client.mjs';
import { ADMIN_CLIENT } from '../src/admin/client.mjs';
import { CRM_EXPERIENCE_CLIENT } from '../src/admin/crm-experience-client.mjs';
import { NOTIFICATIONS_CLIENT } from '../src/admin/notifications-client.mjs';
import { QUOTES_CLIENT } from '../src/admin/quotes-client.mjs';
import { ADMIN_LOCALE_CLIENT } from '../src/admin/locale-assets.mjs';
import { LAYOUT_CLIENT } from '../src/admin/layout-client.mjs';
import { renderAdminLogin, getAdminAsset } from '../src/admin/shell.mjs';
import { WORKSPACE_LANGUAGES,WORKSPACE_LANGUAGE_STORAGE_KEY,normalizeWorkspaceLanguage,selectWorkspaceLanguage } from '../src/admin/locale-policy.mjs';

const outputDir=new URL('../artifacts/admin-rebuild-20261103/',import.meta.url);await fs.mkdir(outputDir,{recursive:true});
const generatedCheck=spawnSync(process.execPath,[fileURLToPath(new URL('./generate-admin-test-mode.mjs',import.meta.url)),'--check'],{encoding:'utf8'});assert.equal(generatedCheck.status,0,generatedCheck.stderr||'Test mode generated browser source is stale.');
const results=[];
const check=(name,run)=>{run();results.push({name,ok:true});};
for(const [name,source] of Object.entries({workbench:WORKBENCH_CLIENT,operations:OPERATIONS_CLIENT,intelligence:INTELLIGENCE_CLIENT,core:ADMIN_CLIENT,crm:CRM_EXPERIENCE_CLIENT,notifications:NOTIFICATIONS_CLIENT,quotes:QUOTES_CLIENT,locales:ADMIN_LOCALE_CLIENT,layout:LAYOUT_CLIENT})){
  const file=new URL(name+'-emitted.mjs',outputDir);await fs.writeFile(file,source);
  check(name+' emitted ESM syntax',()=>assert.equal(spawnSync(process.execPath,['--check',fileURLToPath(file)],{encoding:'utf8'}).status,0));
  check(name+' strict CSP templates',()=>{assert.doesNotMatch(source,/\bstyle\s*=\s*["']/i);assert.doesNotMatch(source,/\bon\w+\s*=\s*["']/i);assert.ok(!source.includes('window.confirm('));});
  check(name+' serves only bilingual workspace copy',()=>assert.doesNotMatch(source,/['"](?:de|ja|de-DE|ja-JP|Deutsch|日本語)['"]|[\u3040-\u30ff]/u));
}
check('English and Chinese shared copy',()=>{for(const values of Object.values(WORKBENCH_COPY)){assert.equal(values.length,2);assert.ok(values.every(v=>typeof v==='string'&&v.length));}});
check('English and Chinese service errors',()=>{for(const values of Object.values(WORKBENCH_ERRORS)){assert.deepEqual(Object.keys(values),['en','zh']);assert.ok(Object.values(values).every(v=>typeof v==='string'&&v.length));}});
check('workspace language policy supports exactly English and Chinese',()=>{assert.deepEqual(WORKSPACE_LANGUAGES,['en','zh']);for(const value of ['de','ja','constructor','__proto__','',null,undefined])assert.equal(normalizeWorkspaceLanguage(value),'en');assert.equal(normalizeWorkspaceLanguage('zh'),'zh');});
const languageInitialization=ADMIN_CLIENT.slice(ADMIN_CLIENT.indexOf('  let storedLang;'),ADMIN_CLIENT.indexOf('  const stages ='));
function initialLanguage({query='',saved={},bootLang='en',storageBlocked=false}={}){
  const reads=[];
  const localStorage={
    getItem(key){reads.push(key);if(storageBlocked)throw Error('Storage blocked');return saved[key]??null;},
    setItem(key,value){if(storageBlocked)throw Error('Storage blocked');saved[key]=value;},
  };
  const scope=vm.createContext({URL,URLSearchParams,selectWorkspaceLanguage,SUPPORTED_LANGUAGES:WORKSPACE_LANGUAGES,boot:{lang:bootLang},location:{href:'https://ops.example.test/admin'+query},navigator:{language:'zh-CN'},localStorage});
  vm.runInContext(languageInitialization+'\nthis.actualLanguage=state.lang;',scope);
  assert.deepEqual(reads,[WORKSPACE_LANGUAGE_STORAGE_KEY]);return scope.actualLanguage;
}
check('fresh browser defaults to English even with a Chinese browser locale',()=>assert.equal(initialLanguage(),'en'));
for(const legacy of ['zh','de','ja'])check('old '+legacy+' browser cache does not override the new English default',()=>assert.equal(initialLanguage({saved:{'gyutron-workspace-language':legacy}}),'en'));
check('new explicit Chinese preference is remembered',()=>assert.equal(initialLanguage({saved:{[WORKSPACE_LANGUAGE_STORAGE_KEY]:'zh'}}),'zh'));
for(const invalid of ['de','ja','constructor','__proto__'])check('invalid query '+invalid+' falls back to English before a saved preference',()=>assert.equal(initialLanguage({query:'?lang='+invalid,saved:{[WORKSPACE_LANGUAGE_STORAGE_KEY]:'zh'}}),'en'));
check('explicit query Chinese and English override remembered language',()=>{assert.equal(initialLanguage({query:'?lang=zh'}),'zh');assert.equal(initialLanguage({query:'?lang=en',saved:{[WORKSPACE_LANGUAGE_STORAGE_KEY]:'zh'}}),'en');});
check('explicit language on the authenticated landing survives reopening the bare workspace',()=>{
  const saved={[WORKSPACE_LANGUAGE_STORAGE_KEY]:'zh'};
  for(const [query,language] of [['?lang=en','en'],['?lang=zh&test=1','zh']]){
    assert.equal(initialLanguage({query,saved}),language);
    assert.equal(saved[WORKSPACE_LANGUAGE_STORAGE_KEY],language);
    assert.equal(initialLanguage({saved}),language);
  }
});
check('unsupported and missing language parameters do not replace a saved choice',()=>{
  const saved={[WORKSPACE_LANGUAGE_STORAGE_KEY]:'zh'};
  for(const query of ['?lang=de','?lang=ja','?lang=','?test=1']){
    initialLanguage({query,saved});
    assert.equal(initialLanguage({saved}),'zh');
  }
  const fresh={};initialLanguage({saved:fresh});assert.deepEqual(fresh,{});
});
check('blocked browser storage still permits English default and explicit Chinese',()=>{
  assert.equal(initialLanguage({storageBlocked:true}),'en');
  assert.equal(initialLanguage({query:'?lang=zh',storageBlocked:true}),'zh');
});
check('unsupported new stored language falls back to English',()=>assert.equal(initialLanguage({saved:{[WORKSPACE_LANGUAGE_STORAGE_KEY]:'de'},bootLang:'zh'}),'en'));
const remembered={};const languageActions=vm.createContext({URL,SUPPORTED_LANGUAGES:WORKSPACE_LANGUAGES,languageKey:WORKSPACE_LANGUAGE_STORAGE_KEY,state:{lang:'en',tab:'overview'},location:{href:'https://ops.example.test/admin'},history:{replaceState(){}},localStorage:{setItem:(key,value)=>{remembered[key]=value;}},document:{getElementById:()=>({value:'en',textContent:''})},quotesController:null,extensionControllers:{},crmController:null,dialog:{open:false},translateShell(){},notificationsController:null,t:key=>key,loadPage(){}});
vm.runInContext(ADMIN_CLIENT.split('\n').find(line=>line.includes('async function setLanguage(')),languageActions);await languageActions.setLanguage('zh');
check('the actual language action persists only the versioned Chinese preference',()=>{assert.equal(remembered[WORKSPACE_LANGUAGE_STORAGE_KEY],'zh');assert.ok(!Object.hasOwn(remembered,'gyutron-workspace-language'));});
for(const lang of ['en','zh'])check(lang+' default password-only login',()=>{const html=renderAdminLogin({lang});assert.equal((html.match(/name="password"/g)||[]).length,1);assert.equal((html.match(/name="email"/g)||[]).length,0);assert.equal((renderAdminLogin({lang,teamLogin:true}).match(/name="email"/g)||[]).length,1);});
for(const file of ['workbench.js','operations.js','intelligence.js','notifications.js','crm-experience.js','local-source-sync.mjs'])check(file+' real shell asset',()=>assert.equal(getAdminAsset('/admin/assets/'+file)?.status,200));
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shared=vm.createContext({Intl});vm.runInContext(WORKBENCH_CLIENT.replace('export function','function'),shared);const ui=shared.createWorkbench({state:{lang:'de'},esc});
check('unique accessible labels and escaped form values',()=>{const a=ui.field('<Title>','title','"><script>x</script>',{required:true});const b=ui.field('Title','title');assert.notEqual(a.match(/id="([^"]+)/)[1],b.match(/id="([^"]+)/)[1]);assert.match(a,/label for="wb-title-/);assert.match(a,/&lt;Title&gt;/);assert.ok(!a.includes('<script>'));});
check('reports escape embedded HTML',()=>{const html=ui.reportText('# Header\n<script>alert(1)</script>\n- Item');assert.match(html,/<h1>Header<\/h1>/);assert.match(html,/&lt;script&gt;/);assert.ok(!html.includes('<script>'));});
const funcs=vm.createContext({});
for(const name of ['csvHeaders','automationConfig'])vm.runInContext(OPERATIONS_CLIENT.split('\n').find(line=>line.includes('function '+name+'(')),funcs);
for(const [input,expected] of [['\ufeffA,B\r\n1,2',['A','B']],['"Company, Legal",Amount\nA,2',['Company, Legal','Amount']],['"Quote ""name""",Value',['Quote "name"','Value']],['"Multi\nline",B\n1,2',['Multi\nline','B']],['A,B,\n1,2,3',['A','B','']],['',[]]])check('CSV header '+JSON.stringify(input),()=>assert.deepEqual(Array.from(funcs.csvHeaders(input)),expected));
check('daily schedule keeps provenance and removes irrelevant fields',()=>{const cfg=funcs.automationConfig({kind:'rules',schedule_mode:'daily',daily_at:'08:00',source_id:'s'}, {config:{exclude_tests:true,from:'2026-11-01',report_type:'daily',language:'ja'}});assert.equal(cfg.daily_at,'08:00');assert.equal(cfg.exclude_tests,true);assert.equal(cfg.from,'2026-11-01');assert.ok(!('language'in cfg));});
check('interval schedule removes daily setting',()=>assert.ok(!('daily_at'in funcs.automationConfig({kind:'native_sync',schedule_mode:'interval'},{config:{daily_at:'08:00',currency:'USD'}}))));
check('documents fetch full body before editing summary row',()=>assert.match(INTELLIGENCE_CLIENT,/full=isDocument\?\(await get\('documents\/'\+encodeURIComponent\(id\)\)\)\.data:row/));
check('document limits and explicit model version',()=>{assert.match(INTELLIGENCE_CLIENT,/length>8/);assert.match(INTELLIGENCE_CLIENT,/file\.size>204800/);assert.match(INTELLIGENCE_CLIENT,/isDocument\?204800:12000/);assert.match(INTELLIGENCE_CLIENT,/byteLength>204800/);assert.match(INTELLIGENCE_CLIENT,/maxlength="6000"/);assert.match(INTELLIGENCE_CLIENT,/model_version:status\.model_target\?\.version/);});
check('exact analytics amount source and honest accounting captions',()=>{assert.match(OPERATIONS_CLIENT,/money\(row\.amount_minor_exact\?\?row\.amount_minor/);assert.match(OPERATIONS_CLIENT,/Paid order value \(before refunds\)/);assert.match(OPERATIONS_CLIENT,/Net imported payment movement/);assert.match(OPERATIONS_CLIENT,/refunded_minor_exact/);});
const moneyScope=vm.createContext({Intl,state:{lang:'en'},localeCode:()=> 'en-US',t:()=> 'Unavailable'});vm.runInContext(ADMIN_CLIENT.slice(ADMIN_CLIENT.indexOf('  const minorDigits ='),ADMIN_CLIENT.indexOf('  const owner ='))+'\nthis.formatMoney=money;',moneyScope);
for(const [amount,currency,expected] of [['9010000000004004','USD','$90,100,000,000,040.04'],['-1','USD','-$0.01'],['-7000','USD','-$70.00'],['125000','JPY','¥125,000'],['125000','KRW','₩125,000']])check('exact money '+amount+' '+currency,()=>assert.equal(moneyScope.formatMoney(amount,currency),expected));
check('single desktop layout model and tablet drawer boundary',()=>{assert.match(WORKBENCH_STYLES,/margin-left:0/);assert.match(WORKBENCH_STYLES,/min-width:1025px/);assert.match(ADMIN_CLIENT,/max-width:\s*1024px/);});
await fs.writeFile(new URL('frontend-rework-static-checks.json',outputDir),JSON.stringify({at:new Date().toISOString(),checks:results.length,results},null,2)+'\n');
console.log(JSON.stringify({checks:results.length,passed:results.length}));
