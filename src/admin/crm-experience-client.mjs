import { CUSTOMER_COLUMNS, DEFAULT_CUSTOMER_COLUMNS, CUSTOMER_OPTIONS } from './customer-workbench-data.mjs';

export const CRM_EXPERIENCE_STYLES=String.raw`
.crm-viewbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 16px;border-bottom:1px solid var(--line);padding-bottom:12px}.crm-viewtabs,.crm-list-actions{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.crm-viewtabs button{border:0;background:transparent;color:var(--muted,hsl(220 13.1914893617021% 46.078431372549%));padding:9px 12px;font:inherit;cursor:pointer}.crm-viewtabs button[aria-pressed=true]{background:var(--button-purple-light,var(--button-purple-light));color:var(--button-purple-deep,var(--button-purple-deep));font-weight:650}.crm-bulkbar{display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--button-purple-light,var(--button-purple-light));border:1px solid var(--line);margin-bottom:12px;flex-wrap:wrap}.crm-selection-cell{width:44px;min-width:44px;padding:0}.crm-selection-cell input{accent-color:var(--button-purple-deep,var(--button-purple-deep));width:16px;height:16px;cursor:pointer}.crm-tool-dialog{width:min(620px,calc(100vw - 32px));max-height:calc(100dvh - 40px);border:1px solid var(--line);padding:0;color:var(--ink,hsl(220 30.4347826086957% 13.5294117647059%));background:white;overflow:auto}.crm-tool-dialog::backdrop{background:hsl(220 28.8888888888889% 8.8235294117647% / 0.5019607843137255)}.crm-tool-dialog .form-field input,.crm-tool-dialog .form-field select,.crm-tool-dialog .form-field textarea{width:100%;min-height:42px;box-sizing:border-box;padding:10px;border:1px solid var(--line);background:white;font:inherit}.crm-tool-dialog .form-field textarea{min-height:100px;resize:vertical}.crm-tool-dialog label:has(input[type=checkbox]){display:flex;align-items:center;gap:9px}.crm-tool-dialog input[type=checkbox]{width:16px;min-height:16px;accent-color:var(--button-purple-deep,var(--button-purple-deep))}.crm-columns{display:grid;grid-template-columns:1fr 1fr;gap:14px}.detail-grid>[hidden]{display:none!important}.crm-contact-row[hidden]{display:none!important}.crm-record-workspace{border-top:1px solid var(--line);margin-top:24px;padding-top:20px}.crm-related-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}.crm-related-heading h3{font-size:14px;margin:0}.crm-contact-row{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid var(--line);padding:13px 0}.crm-contact-row:last-child{border-bottom:0}.crm-contact-row strong{display:block;font-size:13px}.crm-contact-row small,.crm-related-row small{display:block;color:var(--muted,hsl(220 13.1914893617021% 46.078431372549%));font-size:12px;margin-top:5px;overflow-wrap:anywhere}.crm-contact-row a{color:var(--button-purple-deep,var(--button-purple-deep))}.crm-primary-label{font-size:var(--admin-font-floor);letter-spacing:.04em;color:var(--button-purple-deep,var(--button-purple-deep));margin-left:8px}.crm-related-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:24px}.crm-related-section{min-width:0}.crm-related-row{display:block;width:100%;text-align:left;background:white;border:0;border-bottom:1px solid var(--line);padding:12px 0;color:inherit;font:inherit;cursor:pointer}.crm-related-row:hover{color:var(--button-purple-deep,var(--button-purple-deep))}.crm-related-row span{font-size:13px;font-weight:550}.crm-related-empty{font-size:12px;color:var(--muted,hsl(220 13.1914893617021% 46.078431372549%));padding:14px 0}.crm-view-error{font-size:12px;color:#ad3131;max-width:100%}.crm-tool-dialog .dialog-body{font-size:13px}.crm-result-list{max-height:350px;overflow:auto;padding-left:20px}.crm-result-list li{margin:10px 0;overflow-wrap:anywhere}.crm-viewbar .button{min-height:34px;padding:7px 11px;font-size:12px}.crm-tool-dialog select{max-width:100%}.crm-related-loading{font-size:12px;color:var(--muted,hsl(220 13.1914893617021% 46.078431372549%))}@media(max-width:600px){.crm-viewbar{align-items:flex-start}.crm-viewtabs{max-width:100%;overflow-x:auto;flex-wrap:nowrap}.crm-viewtabs button{white-space:nowrap}.crm-list-actions{width:100%}.crm-related-grid{grid-template-columns:1fr;gap:12px}.crm-columns{grid-template-columns:1fr}.crm-contact-row{flex-wrap:wrap}.crm-tool-dialog{max-height:calc(100dvh - 20px);width:calc(100vw - 20px)}.crm-selection-cell{min-width:44px;width:44px}.crm-bulkbar{padding:10px;font-size:12px}.crm-viewbar .button{min-height:38px}}

/* Same merchant tools as the core lists; tool dialogs retain native semantics. */
.merchant-viewbar{background:#fff;border:1px solid var(--line);padding:0 12px;margin-bottom:0;min-height:46px;gap:10px}
.merchant-viewbar .crm-viewtabs{gap:0;align-self:stretch}.merchant-viewbar .crm-viewtabs>button,.merchant-viewbar [data-crm-saved-views]>button{min-height:46px;background:transparent;color:#667085;padding:10px 12px;border-bottom:2px solid transparent}
.merchant-viewbar .crm-viewtabs button[aria-pressed=true]{background:transparent;color:#1d2939;border-bottom-color:#475467;font-weight:650}
.merchant-viewbar .crm-view-tools{gap:6px;padding:5px 0}.merchant-viewbar .crm-view-tools .button{min-height:34px;font-size:12px}.merchant-viewbar .crm-view-tools [data-crm-save-view]{border:1px solid var(--line);background:#fff}
.crm-bulkbar{background:#f7f8fa;border-color:var(--line)}.crm-bulkbar [data-crm-selection-count]{font-weight:600;color:#344054}.crm-primary-label{color:#475467;background:#f2f4f7;padding:2px 5px;letter-spacing:0}.crm-related-heading h3>small{color:#667085;font-weight:400;font-size:12px}
@media(max-width:767px){.merchant-viewbar{padding:0 10px;gap:0}.merchant-viewbar .crm-viewtabs{width:100%;max-width:100%;overflow:auto;min-height:44px}.merchant-viewbar .crm-viewtabs>button,.merchant-viewbar [data-crm-saved-views]>button{min-height:44px;padding:10px}.merchant-viewbar .crm-view-tools{gap:6px;padding:6px 0;flex-wrap:nowrap}.merchant-viewbar .crm-view-tools .button{min-height:44px}}
`;

export const CRM_EXPERIENCE_CLIENT='const customerColumnPairs='+JSON.stringify(CUSTOMER_COLUMNS)+';\nconst defaultCustomerColumns='+JSON.stringify(DEFAULT_CUSTOMER_COLUMNS)+';\nconst customerOptionValues='+JSON.stringify(CUSTOMER_OPTIONS)+';\n'+String.raw`
export function createCrmExperienceController(deps){
 const {state,api,esc,t,money,date,navigate,toast,openRecord,confirmAction}=deps;
 const icon=deps.icon||(()=>'');
 const reload=deps.loadPage||deps.reload||(()=>{}),can=deps.can||((key)=>state.permissions?.[key]);
 const words={
 discard:['Discard changes','放弃修改'],views:['Saved views','保存视图'],all:['All records','全部记录'],saveView:['Save view','保存当前视图'],manageView:['Manage view','管理视图'],columns:['Columns','显示列'],advanced:['Advanced filters','高级筛选'],sort:['Sort by','排序字段'],sortDirection:['Sort direction','排序方向'],asc:['Ascending','升序'],desc:['Descending','降序'],createdFrom:['Created from','创建开始日期'],createdTo:['Created through','创建结束日期'],updatedFrom:['Updated from','更新开始日期'],owner:['Owner','负责人'],any:['Any','不限'],currency:['Currency','币种'],min:['Minimum value (minor units)','最低金额（最小货币单位）'],max:['Maximum value (minor units)','最高金额（最小货币单位）'],open:['Open opportunities only','仅未关闭商机'],apply:['Apply','应用'],cancel:['Cancel','取消'],name:['Name','名称'],private:['Only me','仅自己'],team:['Team','团队共享'],scope:['Visibility','可见范围'],saved:['Saved','已保存'],delete:['Delete view','删除视图'],deleteConfirm:['Delete this saved view?','删除这个保存视图？'],selected:['selected on this page','项已选（当前页）'],selectPage:['Select all records on this page for bulk actions','选择当前页记录以批量操作'],selectRow:['Select record for bulk actions','选择记录以批量操作'],clear:['Clear selection','取消选择'],bulk:['Bulk update','批量修改'],archive:['Archive selected','归档所选'],restore:['Restore selected','恢复所选'],field:['Field','修改字段'],value:['Value','新值'],results:['Operation results','操作结果'],success:['Succeeded','成功'],failed:['Failed','失败'],contacts:['Contacts','联系人'],newContact:['Add contact','添加联系人'],editContact:['Edit contact','编辑联系人'],job:['Job title','职位'],primary:['Primary contact','主要联系人'],none:['No linked records','暂无关联记录'],save:['Save','保存'],email:['Email','邮箱'],phone:['Phone','电话'],notes:['Notes','备注'],related:['Related workspace','关联工作区'],opportunities:['Opportunities','商机'],quotes:['Quotations','报价单'],tasks:['Tasks','任务'],limited:['Showing the latest 50 related records. Open the list for more.','最多显示 50 条关联记录，请进入列表查看全部。'],loading:['Loading related records…','正在读取关联记录…'],noContacts:['Add the people involved in this account.','添加与此客户业务往来的联系人。'],emptyColumns:['Select at least one column.','至少选择一列。'],sameScope:['Only the records selected on this page will change.','仅修改当前页明确选中的记录。'],newOnly:['Updates need a current record version.','修改将核对每条记录的当前版本。']};
 Object.assign(words,{"newGroup":["New group","新建分组"],"renameGroup":["Rename","重命名"],"deleteGroup":["Delete group","删除分组"],"noGroups":["No customer groups yet.","暂无客户分组。"],"deleteGroupConfirm":["Delete this group? Its customers will stay in the workspace.","删除分组？组内客户会保留在工作区。"],"groupDeleted":["Group deleted","分组已删除"],"addToGroup":["Add to group","加入分组"],"removeFromGroup":["Remove from group","移出分组"],"manageGroups":["Open customer groups","打开客户分组"],"claimed":["Customer claimed","已领取客户"],"returnOneConfirm":["Return {name} to the pool? Other team members can claim this customer.","将「{name}」退回公海？其他团队成员可领取该客户。"],"returnBatchConfirm":["Return the selection to the pool ({count} selected)? Other team members can claim returned customers.","将选中的 {count} 位客户退回公海？其他团队成员可领取。"],"stageDistribution":["Customer stage distribution","客户阶段分布"],"newCustomersThisMonth":["New customers this month","本月新增客户"],"followupsThisMonth":["Follow-ups this month","本月跟进次数"],"wonCustomersThisMonth":["Customers won this month","本月成交客户数"],"previousMonth":["Last month","上月"],"up":["↑ Up","↑ 上升"],"down":["↓ Down","↓ 下降"],"flat":["— Flat","— 持平"],"customerWork":["Needs attention","待处理"],"availablePool":["Available in customer pool","公海可领取客户"],"exactValues":["Exact stage counts","阶段精确数量"],"stageChartUnavailable":["Chart unavailable. Open the stage counts below.","图表暂不可用，请展开下方阶段数量。"],"noSaleRecorded":["No recorded sale","无成交日期"],"filterError":["The start date must precede the end date.","开始日期不能晚于结束日期。"]});
 const tr=key=>(words[key]||[key,key,key,key])[['en','zh'].indexOf(state.lang)>=0?['en','zh'].indexOf(state.lang):0];
 const unwrap=r=>r?.data??r,attr=esc;
 const discard=()=>({en:'Discard unsaved changes?',zh:'放弃尚未保存的修改？'})[state.lang]||'Discard unsaved changes?';
 const specs={customers:{fields:customerColumnPairs.map(([key])=>key),labels:customerColumnPairs.map(([,label])=>label),defaults:defaultCustomerColumns},opportunities:{fields:['title','customer_id','stage','amount_minor','expected_close_date','owner_id'],labels:['opportunity','customer','stage','amount','expectedClose','owner']},tasks:{fields:['title','status','priority','customer_id','due_date','owner_id'],labels:['title','status','priority','customer','dueDate','owner']},activities:{fields:['subject','type','customer_id','actor_name','occurred_at'],labels:['subject','type','customer','actor','occurredAt']}};
 let countryFocus=null,sortFocus=null,current=null,groupContext=null,seq=0,toolContext=null,tool=document.getElementById('crm-tool-dialog');
 if(!tool){tool=document.createElement('dialog');tool.id='crm-tool-dialog';tool.className='crm-tool-dialog';document.body.append(tool);}tool.setAttribute('aria-labelledby','crm-tool-title');
 tool.addEventListener('cancel',event=>{if(tool.dataset.busy==='true'){event.preventDefault();return;}if(tool.querySelector('form')?.dataset.dirty==='true'){event.preventDefault();const ctx=toolContext;confirmAction(discard(),tr('discard')).then(ok=>{if(ok&&toolContext===ctx&&tool.open)tool.close();});}});
 tool.addEventListener('close',()=>current?.page.querySelector('[data-crm-advanced]')?.setAttribute('aria-expanded','false'));
 const markDirty=()=>{const f=tool.querySelector('form');if(f)f.dataset.dirty='true';};tool.addEventListener('input',markDirty);tool.addEventListener('change',markDirty);
 function toolOpen(title,html,submit,kind,data={}){toolContext={kind,...data};tool.innerHTML='<form data-crm-tool-form="'+kind+'"><div class="dialog-heading"><h2 id="crm-tool-title">'+esc(title)+'</h2></div><div class="dialog-body"><div data-crm-error role="alert" hidden></div>'+html+'</div><div class="dialog-footer"><button type="button" class="button" data-crm-close>'+esc(kind==='result'?t('close'):tr('cancel'))+'</button>'+(submit?'<button class="button button-primary" type="submit">'+esc(submit)+'</button>':'')+'</div></form>';tool.dataset.busy='false';if(!tool.open)tool.showModal();tool.querySelector('input,select,button')?.focus();}
 const input=(label,name,value='',type='text',extra='')=>'<label class="form-field">'+esc(label)+'<input name="'+attr(name)+'" type="'+attr(type)+'" value="'+attr(value??'')+'" '+extra+'></label>';
 const select=(label,name,values,value='')=>'<label class="form-field">'+esc(label)+'<select name="'+attr(name)+'">'+values.map(([k,v])=>'<option value="'+attr(k)+'"'+(String(value)===String(k)?' selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
 function setError(error){const target=tool.querySelector('[data-crm-error]');if(target){target.hidden=false;target.className='error-banner';target.textContent=error.message||String(error);}tool.dataset.busy='false';tool.querySelectorAll('button,input,select,textarea').forEach(el=>el.disabled=false);}
 const sameTool=(ctx,form)=>tool.open&&toolContext===ctx&&(!form||form.isConnected);
 function decimalValue(value,currency){if(value===null||value==='')return '';const n=BigInt(value),digits=currency==='JPY'?0:2;return digits?String(n/100n)+'.'+String(n%100n).padStart(2,'0'):String(n);}
 function minorValue(value,currency){if(!currency)throw Error(({en:'Choose a currency before filtering amounts.',zh:'请先选择币种，再筛选金额。'})[state.lang]||'Select a currency.');const digits=currency==='JPY'?0:2;if(!/^\d+(?:\.\d+)?$/.test(value))throw Error(t('correctDecimals'));const parts=value.split('.');if((parts[1]||'').length>digits)throw Error(t('correctDecimals'));const n=BigInt(parts[0])*10n**BigInt(digits)+BigInt(((parts[1]||'')+'0'.repeat(digits)).slice(0,digits)||'0');if(n>1000000000000n)throw Error(t('correctDecimals'));return String(n);}
 function active(){return current&&current.page.isConnected&&state.tab===current.tab;}
 function columnKey(resource){return 'gyutron.crm.columns.'+state.principal.id+'.'+resource;}
 const demoColumns=new Map();
 function normalizeColumns(resource,values){const {fields,defaults=fields}=specs[resource],valid=Array.isArray(values)&&values.every(value=>fields.includes(value))?values:defaults;return [...new Set([fields[0],...valid])];}
 function storeColumns(resource,values){const columns=normalizeColumns(resource,values);if(state.testMode)demoColumns.set(resource,columns);else localStorage.setItem(columnKey(resource),JSON.stringify(columns));}
 function readColumns(resource){if(state.testMode)return normalizeColumns(resource,demoColumns.get(resource));try{const saved=JSON.parse(localStorage.getItem(columnKey(resource)));if(Array.isArray(saved)&&saved.length&&saved.every(v=>specs[resource].fields.includes(v)))return normalizeColumns(resource,saved);}catch{}return (specs[resource].defaults||specs[resource].fields).slice();}
 function applyColumns(){if(!active())return;const table=current.page.querySelector('.data-panel table');if(!table)return;const fields=specs[current.resource].fields,columns=readColumns(current.resource);table.querySelectorAll('tr').forEach(row=>Array.from(row.children).forEach((cell,index)=>{if(cell.classList.contains('crm-selection-cell'))return;const offset=row.querySelector('.crm-selection-cell')?1:0;const field=fields[index-offset];if(field){cell.classList.toggle('record-list-identity',field===fields[0]);cell.hidden=field!==fields[0]&&!columns.includes(field);}}));}
 function updateBulk(){if(!active())return;const bar=current.page.querySelector('[data-crm-bulkbar]');if(!bar)return;bar.hidden=current.selected.size===0;bar.setAttribute('role','region');bar.setAttribute('aria-label',tr('bulk'));bar.querySelector('[data-crm-selection-count]').setAttribute('role','status');bar.querySelector('[data-crm-selection-count]').textContent=current.selected.size+' '+tr('selected');const all=current.page.querySelector('[data-crm-select-page]');if(all){all.checked=current.rows.length>0&&current.rows.every(r=>current.selected.has(r.public_id));all.indeterminate=current.selected.size>0&&!all.checked;}}
 function addSelection(){if(!active()||!can('write')||!['customers','opportunities','tasks'].includes(current.resource))return;const table=current.page.querySelector('.data-panel table');if(!table)return;
 if(current.resource==='customers'&&state.params.get('pool')==='true')return;
 const head=table.querySelector('thead tr');if(head&&!head.querySelector('.crm-selection-cell'))head.insertAdjacentHTML('afterbegin','<th class="crm-selection-cell"><label class="crm-select-target"><input class="crm-batch-select" type="checkbox" data-crm-select-page aria-label="'+attr(tr('selectPage'))+'"></label></th>');
 table.querySelectorAll('tbody tr').forEach((row,index)=>{const data=current.rows[index];if(data&&!row.querySelector('.crm-selection-cell'))row.insertAdjacentHTML('afterbegin','<td class="crm-selection-cell"><label class="crm-select-target"><input class="crm-batch-select" type="checkbox" data-crm-select="'+attr(data.public_id)+'" aria-label="'+attr(tr('selectRow')+' '+(data.name||data.title))+'"></label></td>');});
 const archived=state.params.get('archived')==='true';
 const customerActions=current.resource==='customers'&&!archived?['group-add','group-remove','pool-return'].map((action,index)=>'<button class="button" type="button" data-customer-bulk="'+action+'">'+esc(index===2?t('customerReturn'):tr(index===0?'addToGroup':'removeFromGroup'))+'</button>').join(''):'';
 const toolbar=document.createElement('div');toolbar.dataset.crmBulkbar='';toolbar.className='crm-bulkbar';toolbar.hidden=true;toolbar.innerHTML='<strong data-crm-selection-count></strong>'+(!archived?'<button class="button" type="button" data-crm-bulk="update">'+esc(tr('bulk'))+'</button>':'')+(can('archive')?'<button class="button" type="button" data-crm-bulk="'+(archived?'restore':'archive')+'">'+esc(tr(archived?'restore':'archive'))+'</button>':'')+customerActions+'<button class="button button-subtle" type="button" data-crm-clear>'+icon('x')+esc(tr('clear'))+'</button>';
 current.page.querySelector('.data-panel')?.before(toolbar);
 }
 function addCountryFilter(page,result){
  const apply=page.querySelector('[data-filter-form] button[type=submit]');if(!apply)return;
  apply.form.querySelector('[data-crm-country]')?.closest('label')?.remove();
  const chosen=state.params.get('country')||'';
  const label=document.createElement('label'),picker=document.createElement('select'),caption=document.createElement('span');
  const text=state.lang==='zh'?'所有国家和地区':'All countries and regions';
  caption.className='sr-only';caption.textContent=t('country');
  picker.className='filter-select';picker.dataset.crmCountry='';picker.title=t('country');
  picker.add(new Option(text,''));
  for(const [value,name] of deps.countryChoices(result.meta?.country_options||[],chosen))picker.add(new Option(name,value));
  picker.value=chosen;label.append(caption,picker);apply.before(label);
  if(countryFocus?.route===location.hash&&countryFocus.lang===state.lang&&(document.activeElement===document.body||document.activeElement===countryFocus.origin))picker.focus({preventScroll:true});
  countryFocus=null;
  picker.addEventListener('change',()=>{
   const params=new URLSearchParams(state.params);
   if(picker.value)params.set('country',picker.value);else params.delete('country');
   for(const key of ['page','record','record_type','view_id'])params.delete(key);
   countryFocus={route:deps.workspaceHash('customers',params),lang:state.lang,origin:picker};navigate('customers',params);
  });
 }
 const customerSorts=[
  ['', 'Default order', '默认排序'],
  ['last_updated_at:desc', 'Last updated', '最近更新'],
  ['updated_at:desc', 'Record edits', '档案编辑时间'],
  ['created_at:desc', 'Newest first', '最新创建'],
  ['created_at:asc', 'Oldest first', '最早创建'],
  ['name:asc', 'Company A–Z', '公司名升序'],
  ['name:desc', 'Company Z–A', '公司名降序']
 ];
 const localeLabel=(en,zh)=>state.lang==='zh'?zh:en;
 function customerSortControl(){
  const sort=state.params.get('sort'),dir=state.params.get('dir')||'desc';
  const selected=sort?sort+':'+dir:(dir==='desc'?'':'id:'+dir);
  const choices=customerSorts.map(([value,en,zh])=>[value,!value&&state.params.has('view_id')?localeLabel('View order','视图排序'):localeLabel(en,zh)]);
  if(!choices.some(([value])=>value===selected)){
   const index=specs.customers.fields.indexOf(sort);
   const name=sort==='updated_at'?t('updatedAt'):index>=0?t(specs.customers.labels[index]):sort||'ID';
   choices.push([selected,name+' · '+tr(dir)]);
  }
  return '<label class="customer-sort"><span class="customer-sort-caption">'+esc(localeLabel('Sort by','排序'))+'</span><select data-customer-sort aria-label="'+attr(localeLabel('Customer list sort order','客户列表排序'))+'">'+choices.map(([value,name])=>'<option value="'+attr(value)+'"'+(selected===value?' selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>';
 }
 function customerTools(bar,page){
  const group=bar.querySelector('.crm-list-actions'),toolsTitle=localeLabel('List tools','列表工具');
  const advanced=group.querySelector('[data-crm-advanced]'),controls=Array.from(group.children).filter(control=>control!==advanced);
  const count=advancedFilterCount(state.params);
  advanced.setAttribute('aria-controls','crm-tool-dialog');
  advanced.setAttribute('aria-expanded','false');
  if(count)advanced.insertAdjacentHTML('beforeend','<span class="customer-filter-count">'+count+'</span>');
  group.innerHTML=customerSortControl()+'<details class="customer-tools"><summary title="'+attr(toolsTitle)+'" aria-label="'+attr(toolsTitle)+'">'+icon('ellipsis')+'<span>'+esc(toolsTitle)+'</span></summary><div class="customer-tools-menu"></div></details>';
  const details=group.querySelector('details'),menu=group.querySelector('.customer-tools-menu'),sort=group.querySelector('[data-customer-sort]');
  menu.append(...controls);
  group.insertBefore(advanced,group.children[0]);
  if(count||['q','status','pinned','churn'].some(key=>state.params.has(key)))group.insertAdjacentHTML('beforeend','<button type="button" class="customer-row-link" data-customer-clear>'+esc(t('clearFilters'))+'</button>');
  for(const [selector,shortLabel] of [['[data-crm-view]',localeLabel('All','全部')],['[data-pin-filter]',localeLabel('Pinned','常用')]]){
   const tab=bar.querySelector(selector);if(!tab)continue;const full=tab.textContent;tab.setAttribute('aria-label',full);tab.innerHTML='<span class="customer-view-full">'+esc(full)+'</span><span class="customer-view-short">'+esc(shortLabel)+'</span>';
  }
  const heading=page.querySelector('.heading-actions'),small=globalThis.matchMedia?.('(max-width:767px)');
  if(small){
   const secondary=Array.from(heading?.querySelectorAll('[data-toggle-archived], [data-demo-action="export"], a[href^="/admin/api/export?"]')||[]);
   const saved=bar.querySelector('[data-crm-saved-views]'),tabs=bar.querySelector('.crm-viewtabs');
   menu.insertAdjacentHTML('beforeend','<div class="customer-saved-view-menu"><span>'+esc(tr('views'))+'</span></div>');
   const savedMenu=menu.querySelector('.customer-saved-view-menu');
   const arrange=()=>{
    (small.matches?savedMenu:tabs).append(saved);
    for(const button of secondary){if(small.matches)menu.insertBefore(button,savedMenu);else heading.insertBefore(button,heading.querySelector('.button-primary')||null);}
   };
   arrange();small.addEventListener('change',arrange);current.releaseViewport=()=>small.removeEventListener('change',arrange);
  }
  if(sortFocus&&sortFocus.route===location.hash&&sortFocus.lang===state.lang&&(document.activeElement===document.body||document.activeElement===sortFocus.origin))sort.focus({preventScroll:true});
  sortFocus=null;
  sort.addEventListener('change',()=>{
   const params=new URLSearchParams(state.params),selected=customerSorts.find(([value])=>value===sort.value);
   if(!selected)return;
   for(const key of ['sort','dir','page','record','record_type'])params.delete(key);
   if(selected[0]){const [field,direction]=selected[0].split(':');params.set('sort',field);params.set('dir',direction);}
   sortFocus={route:deps.workspaceHash('customers',params),lang:state.lang,origin:sort};navigate('customers',params);
  });
  details.addEventListener('keydown',event=>{if(event.key==='Escape'&&details.open){event.preventDefault();details.open=false;details.querySelector('summary').focus();}});
  details.addEventListener('focusout',event=>{if(event.relatedTarget&&!event.relatedTarget.closest?.('dialog')&&!details.contains(event.relatedTarget))details.open=false;});
 }
 document.addEventListener('click',event=>{const open=document.querySelector('.customer-tools[open]');if(open&&!event.target.closest?.('dialog')&&!open.contains(event.target))open.open=false;});
 async function decorateList({tab,resource,result,page}){current?.releaseViewport?.();if(!specs[resource])return;const id=++seq;current={tab,resource,result,page,rows:result.data||[],selected:new Map(),views:[],load:id};page.querySelector('[data-crm-viewbar]')?.remove();page.querySelector('[data-crm-bulkbar]')?.remove();
 const mainCustomerList=resource==='customers'&&state.params.get('pool')!=='true'&&state.params.get('archived')!=='true';
 const pinFilter=mainCustomerList?'<button type="button" data-pin-filter aria-pressed="'+(state.params.get('pinned')==='true')+'">'+esc(state.lang==='zh'?'我的常用客户':'My pinned customers')+'</button>':'';
 const churnFilter=mainCustomerList?'<button type="button" data-customer-churn aria-pressed="'+(state.params.get('churn')==='true')+'" title="'+attr(t('customerChurnRule'))+'">'+esc(t('customerChurn'))+'</button>':'';
 const bar=document.createElement('div');bar.dataset.crmViewbar='';bar.className='crm-viewbar merchant-viewbar';bar.setAttribute('aria-label',tr('views'));bar.innerHTML='<div class="crm-viewtabs" role="group" aria-label="'+attr(tr('views'))+'"><button type="button" data-crm-view="" aria-pressed="'+(!state.params.get('view_id')&&state.params.get('pinned')!=='true'&&state.params.get('churn')!=='true')+'">'+esc(tr('all'))+'</button>'+pinFilter+churnFilter+'<span data-crm-saved-views></span></div><div class="crm-list-actions crm-view-tools" role="group" aria-label="'+attr(tr('columns')+' / '+tr('advanced'))+'"><button class="button button-subtle" type="button" data-crm-advanced title="'+attr(tr('advanced'))+'" aria-label="'+attr(tr('advanced'))+'">'+icon('filter')+'<span class="crm-toolbar-label">'+esc(tr('advanced'))+'</span></button><button class="button button-subtle" type="button" data-crm-columns title="'+attr(tr('columns'))+'" aria-label="'+attr(tr('columns'))+'">'+icon('columns-3')+'<span class="crm-toolbar-label">'+esc(tr('columns'))+'</span></button><button class="button" type="button" data-crm-save-view>'+icon('plus')+esc(tr('saveView'))+'</button></div>';
 const anchor=page.querySelector('.filter-toolbar')||page.querySelector('.data-panel');if(anchor)anchor.before(bar);else page.append(bar);if(resource==='customers'){addCountryFilter(page,result);bar.classList.add('customer-list-viewbar');customerTools(bar,page);}else{countryFocus=null;sortFocus=null;}addSelection();applyColumns();
 const decorated=current;
 const groupsRequest=resource==='customers'&&result.meta?.customer_filter_options?api('workspace/customer-groups').then(response=>{decorated.groups=unwrap(response)||[];}).catch(error=>{if(current===decorated&&active())toast(error.message,true);}):Promise.resolve();
 if(resource==='customers'&&state.params.get('pool')==='true'){
  bar.querySelector('[data-crm-save-view]')?.remove();
  await groupsRequest;
  return;
 }
 try{const views=unwrap(await api('workspace/views?resource='+encodeURIComponent(resource)))||[];if(!active()||current.load!==id)return;current.views=views;const holder=bar.querySelector('[data-crm-saved-views]');holder.innerHTML=views.map(v=>'<button type="button" data-crm-view="'+attr(v.id)+'" title="'+attr(viewName(v)+(v.visibility==='team'?' · '+tr('team'):''))+'" aria-pressed="'+(state.params.get('view_id')===v.id)+'">'+esc(viewName(v))+(v.visibility==='team'?' · '+esc(tr('team')):'')+'</button>').join('');if(views.some(view=>view.id===state.params.get('view_id')&&(view.owner_id===state.principal.id||can('archive'))))(bar.querySelector('.customer-tools-menu')||bar.querySelector('.crm-list-actions')).insertAdjacentHTML('beforeend','<button class="button button-subtle" type="button" data-crm-manage-view>'+icon('pencil')+esc(tr('manageView'))+'</button>');}catch(error){if(current?.load===id)bar.insertAdjacentHTML('beforeend','<span class="crm-view-error">'+esc(error.message)+'</span>');}
 await groupsRequest;
 }
 function config(){const filters={};for(const[key,value]of state.params)if(!['q','sort','dir','page','record','record_type','view_id','limit','view'].includes(key))filters[key]=value;return{q:state.params.get('q')||'',filters,...(state.params.get('limit')?{limit:Number(state.params.get('limit'))}:{}),sort:state.params.get('sort')||'created_at',dir:state.params.get('dir')||'desc',columns:readColumns(current.resource),mode:state.pipelineMode};}
 const viewName=view=>state.testMode&&view?.name_i18n?.[state.lang]||view?.name||'';
 function viewForm(existing=null){toolOpen(existing?tr('manageView'):tr('saveView'),'<div class="form-grid">'+input(tr('name'),'name',viewName(existing),'text','required maxlength="120"')+select(tr('scope'),'visibility',[[ 'private',tr('private')],...(can('archive')?[['team',tr('team')]]:[])],existing?.visibility||'private')+'</div>'+(existing&&(existing.owner_id===state.principal.id||can('archive'))?'<p><button type="button" class="button button-danger" data-crm-delete-view="'+attr(existing.id)+'">'+esc(tr('delete'))+'</button></p>':''),tr('save'),'view',{existing,list:current,config:config()});}
 const customerFilters=["owner_id","country","industry","created_from","created_to","customer_stage","purchase_intent","followup_type","annual_purchase_band","purchase_category","customer_source","last_updated_from","last_updated_to","no_sale_days","group_id"];
 const advancedFilterCount=params=>customerFilters.filter(key=>params.has(key)).length+Number(params.has('updated_from')&&!params.has('last_updated_from'));
 function customerOptions(field){return customerOptionValues[field].map(([value,en,zh])=>[value,localeLabel(en,zh)]);}
 function customerAdvanced(){
  const p=state.params,facets=current.result.meta?.customer_filter_options||{};
  const any=['',tr('any')],owners=(state.assignees||[]).map(v=>[v.id,v.name]);
  const advancedDates=(name,label)=>input(label,name,p.get(name)||(name==='last_updated_from'?p.get('updated_from'):'')||'','date');
  const choices=(title,name,options)=>{
   const selected=p.get(name)||'';
   const values=selected&&!options.some(([value])=>String(value)===selected)?[...options,[selected,selected]]:options;
   return select(title,name,[any,...values],selected);
  };
  const facetsFor=key=>(facets[key]||[]).map(value=>[value,value]);
  const countries=deps.countryChoices?.(current.result.meta?.country_options||[],p.get('country')||'')||[];
  const followups=[['none',t('customerNoFollowup')],...['note','call','email','meeting'].map(value=>[value,t('status.'+value)])];
  const absence=[['never',tr('noSaleRecorded')],...[30,60,90,180,365].map(days=>[String(days),localeLabel(days+' days or more',days+' 天及以上')])];
  const values=choices(t('customerStage'),'customer_stage',customerOptions('customer_stage'))+
   choices(t('customerIntent'),'purchase_intent',customerOptions('purchase_intent'))+
   choices(t('customerFollowup'),'followup_type',followups)+
   choices(t('customerAnnualPurchase'),'annual_purchase_band',customerOptions('annual_purchase_band'))+
   choices(t('industry'),'industry',facetsFor('industries'))+
   choices(t('owner'),'owner_id',owners)+choices(t('country'),'country',countries)+
   choices(t('customerPurchaseCategory'),'purchase_category',facetsFor('purchase_categories'))+
   choices(t('customerSource'),'customer_source',facetsFor('customer_sources'))+
   choices(t('customerGroup'),'group_id',(current.groups||[]).map(group=>[group.id,group.name]))+
   advancedDates('last_updated_from',tr('updatedFrom'))+advancedDates('last_updated_to',t('customerUpdatedThrough'))+
   advancedDates('created_from',tr('createdFrom'))+advancedDates('created_to',tr('createdTo'))+
   choices(t('customerNoSale'),'no_sale_days',absence);
  current.page.querySelector('[data-crm-advanced]')?.setAttribute('aria-expanded','true');
  toolOpen(tr('advanced'),'<div class="form-grid customer-advanced-fields">'+values+'</div><button class="customer-row-link" type="button" data-customer-clear>'+esc(t('clearFilters'))+'</button>',tr('apply'),'filters',{list:current,params:new URLSearchParams(p)});
 }
 function advanced(){if(current.resource==='customers')return customerAdvanced();const s=specs[current.resource],owners=[['',tr('any')],...(state.assignees||[]).map(v=>[v.id,v.name])],p=state.params;
 const fields=[...new Set([...s.fields,'created_at'])];
 if(current.resource==='customers'){
  for(const field of ['updated_at',p.get('sort')])if(field&&!fields.includes(field))fields.push(field);
 }
 const sortOptions=fields.map(field=>[field,field==='created_at'?t('createdAt'):field==='updated_at'?t('updatedAt'):s.fields.includes(field)?t(s.labels[s.fields.indexOf(field)]):field]);
 toolOpen(tr('advanced'),'<div class="form-grid">'+select(tr('sort'),'sort',sortOptions,p.get('sort')||'created_at')+select(tr('sortDirection'),'dir',[['desc',tr('desc')],['asc',tr('asc')]],p.get('dir')||'desc')+select(tr('owner'),'owner_id',owners,p.get('owner_id')||'')+input(tr('createdFrom'),'created_from',p.get('created_from')||'','date')+input(tr('createdTo'),'created_to',p.get('created_to')||'','date')+input(tr('updatedFrom'),'updated_from',p.get('updated_from')||'','date')+(current.resource==='opportunities'?select(tr('currency'),'currency',[['',tr('any')],...['USD','EUR','CNY','JPY','GBP','SGD'].map(v=>[v,v])],p.get('currency')||'')+input(t('amount')+' · '+tr('min').split(' (')[0].split('（')[0],'amount_min',decimalValue(p.get('amount_min'),p.get('currency')),'text','inputmode="decimal" maxlength="20"')+input(t('amount')+' · '+tr('max').split(' (')[0].split('（')[0],'amount_max',decimalValue(p.get('amount_max'),p.get('currency')),'text','inputmode="decimal" maxlength="20"')+'<label class="form-field"><input type="checkbox" name="closed"'+(p.get('closed')==='false'?' checked':'')+'>'+esc(tr('open'))+'</label>':'')+'</div>',tr('apply'),'filters',{list:current,params:new URLSearchParams(state.params)});}
 function columns(){const s=specs[current.resource],selected=readColumns(current.resource);toolOpen(tr('columns'),'<div class="crm-columns">'+s.fields.map((key,i)=>'<label><input type="checkbox" name="column" value="'+attr(key)+'"'+(selected.includes(key)?' checked':'')+(i===0?' disabled':'')+'>'+esc(t(s.labels[i]))+(i===0?' <small class="crm-column-required">'+esc(state.lang==='zh'?'始终显示':'Always visible')+'</small>':'')+'</label>').join('')+'</div>',tr('apply'),'columns',{list:current});}
 function selectedRecords(rows){return rows.map(row=>({id:row.public_id,version:row.version}));}
 function customerBatchForm(action,rows,single=false){
  if(!can('write')||!rows.length)return;
  const group=action==='group-add'||action==='group-remove';
  if(group&&!current.groups?.length){
   toolOpen(t('customerGroups'),'<a class="text-link" href="#customers?view=groups">'+esc(tr('manageGroups'))+'</a>',null,'result');
   return;
  }
  const title=group?tr(action==='group-add'?'addToGroup':'removeFromGroup'):t('customerReturn');
  const prompt=group?String(rows.length)+' '+tr('selected'):single?tr('returnOneConfirm').replace('{name}',()=>rows[0].name):tr('returnBatchConfirm').replace('{count}',String(rows.length));
  const contents='<p>'+esc(prompt)+'</p>'+
   (group?select(t('customerGroup'),'group_id',current.groups.map(group=>[group.id,group.name]),current.groups[0].id):'');
  toolOpen(title,contents,title,'bulk',{list:current,action,records:selectedRecords(rows)});
 }
 async function claimCustomer(button){
  const list=current,row=list?.rows.find(row=>row.public_id===button.dataset.customerClaim);
  if(!row||!can('write')||button.disabled)return;
  button.disabled=true;
  try{
   const results=unwrap(await api('workspace/customer-pool',{method:'POST',body:{action:'claim',records:selectedRecords([row])}}));
   if(!results?.[0]?.ok)throw Error(customerBatchError(results?.[0]||{}));
   if(current!==list||!active())return;
   toast(tr('claimed'));
   await reload();
  }finally{button.disabled=false;}
 }
 async function saveCustomerInline(control){
  const list=current,row=list?.rows.find(row=>row.public_id===control.dataset.customerId),field=control.dataset.customerInline;
  if(!row||!can('write')||control.disabled||!['customer_stage','purchase_intent'].includes(field))return;
  const controls=Array.from(control.closest('tr').querySelectorAll('[data-customer-inline]'));
  controls.forEach(node=>node.disabled=true);
  try{
   const value=field==='purchase_intent'?Number(control.dataset.rating):control.value;
   await api('customers/'+encodeURIComponent(row.public_id),{method:'PATCH',body:{version:row.version,[field]:value}});
   if(current!==list||!active())return;
   toast(tr('saved'));
   await reload();
  }catch(error){
   if(field==='customer_stage')control.value=row.customer_stage||'unset';
   if(current===list&&active())toast(error.message,true);
  }finally{controls.forEach(node=>node.disabled=false);}
 }
 function groupRecord(group){
  return {id:group.id,name:group.name,version:group.version};
 }
 function renderCustomerGroups(groups){
  const create=can('write')?'<button class="button button-primary" type="button" data-customer-group-new>'+icon('plus')+esc(tr('newGroup'))+'</button>':'';
  const rows=groups.map(group=>'<tr><td><a class="record-link" data-customer-group-link href="#customers?group_id='+attr(encodeURIComponent(group.id))+'">'+esc(group.name)+'</a></td><td>'+esc(group.customer_count)+'</td><td><div class="customer-group-actions">'+(can('write')?'<button type="button" class="customer-row-link" data-customer-group-edit="'+attr(group.id)+'">'+esc(tr('renameGroup'))+'</button><button type="button" class="customer-row-link" data-customer-group-delete="'+attr(group.id)+'">'+esc(tr('deleteGroup'))+'</button>':'')+'</div></td></tr>').join('');
  return deps.customerHeading(create)+(rows?'<div class="table-wrap customer-groups-table"><table><thead><tr><th scope="col">'+esc(tr('name'))+'</th><th scope="col">'+esc(t('nav.customers'))+'</th><th scope="col">'+esc(t('action'))+'</th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<p class="empty-state">'+esc(tr('noGroups'))+'</p>');
 }
 async function loadCustomerView({page,params,signal}){
  current?.releaseViewport?.();
  current=null;
  groupContext=null;
  if(params.get('view')==='groups'){
   const groups=unwrap(await api('workspace/customer-groups',{signal}));
   if(signal.aborted)return;
   groupContext={groups,page,signal};
   page.innerHTML=renderCustomerGroups(groups);
   return;
  }
  const data=unwrap(await api('workspace/customer-overview',{signal}));
  if(signal.aborted)return;
  const number=value=>new Intl.NumberFormat(state.lang==='zh'?'zh-CN':'en-GB').format(Number(value)||0);
  const stageChoices=customerOptions('customer_stage');
  const counts=stageChoices.map(([key,label])=>({key,label,value_exact:data.stage_counts?.[key]??0,drill:{stage:key}}));
  const heading=tr('stageDistribution');
  const cards=[['new_customers','newCustomersThisMonth'],['followups','followupsThisMonth'],['won_customers','wonCustomersThisMonth']].map(([key,caption])=>{
   const {current,previous,direction}=data[key]||{},tone=['up','down','flat'].includes(direction)?direction:'flat';
   return '<section class="customer-overview-kpi" data-customer-kpi="'+key+'"><h2>'+esc(tr(caption))+'</h2><strong>'+number(current)+'</strong><p>'+esc(tr('previousMonth'))+' '+number(previous)+' <b data-direction="'+tone+'">'+esc(tr(tone))+'</b></p></section>';
  }).join('');
  const tasks=[['#customers?churn=true',t('customerChurn'),data.churn_count],['#customers?pool=true',tr('availablePool'),data.pool_count]].map(([href,label,value])=>'<a href="'+href+'"><span>'+esc(label)+'</span><strong>'+number(value)+'</strong>'+icon('chevron-right')+'</a>').join('');
  const values=counts.map(point=>'<tr><th scope="row"><a class="record-link" href="#customers?customer_stage='+attr(encodeURIComponent(point.key))+'">'+esc(point.label)+'</a></th><td>'+number(point.value_exact)+'</td></tr>').join('');
  const exact='<details class="analytics-chart-data customer-stage-exact"><summary>'+esc(tr('exactValues'))+'</summary><table><thead><tr><th scope="col">'+esc(t('customerStage'))+'</th><th scope="col">'+esc(t('nav.customers'))+'</th></tr></thead><tbody>'+values+'</tbody></table></details>';
  page.innerHTML=deps.customerHeading()+'<div class="customer-overview-numbers">'+cards+'</div><div class="customer-overview-body"><section><h2>'+esc(heading)+'</h2><div class="analytics-panel-body"><div class="customer-stage-plot" data-customer-stage-plot></div></div>'+exact+'</section><section class="customer-work-links"><h2>'+esc(tr('customerWork'))+'</h2>'+tasks+'</section></div>';
  const chartHost=page.querySelector('[data-customer-stage-plot]');
  try{
   const {createAnalyticsCharts}=await deps.loadCustomerCharts();
   if(signal.aborted)return;
   const chart=createAnalyticsCharts({loadRuntime:deps.loadChartsRuntime,lang:()=>state.lang,onDrill:({stage})=>navigate('customers',new URLSearchParams({customer_stage:stage}))});
   signal.addEventListener('abort',()=>chart.destroy(),{once:true});
   await chart.mount(chartHost,{id:'customer-stages',title:heading,type:'bar',orientation:'horizontal',unit:'count',categories:counts,series:[{id:'customers',name:t('nav.customers'),data:counts}]});
  }catch(error){
   if(!signal.aborted)chartHost.innerHTML='<p data-chart-fallback role="status">'+esc(tr('stageChartUnavailable'))+'</p>';
  }
 }
 function groupForm(group){
  toolOpen(tr(group?'renameGroup':'newGroup'),'<div class="form-grid">'+input(tr('name'),'name',group?.name||'','text','required maxlength="120"')+'</div>',tr('save'),'customer-group',{group:group&&groupRecord(group),groupContext});
 }
 function groupForControl(id){
  return groupContext&&state.tab==='customers'&&state.params.get('view')==='groups'&&!groupContext.signal.aborted?groupContext.groups.find(group=>group.id===id):null;
 }
 async function removeGroup(button){
  const group=groupForControl(button.dataset.customerGroupDelete),view=groupContext;
  if(!group||!(await confirmAction(tr('deleteGroupConfirm'),tr('deleteGroup')))||groupContext!==view||view.signal.aborted||button.disabled)return;
  button.disabled=true;
  try{
   await api('workspace/customer-groups/'+encodeURIComponent(group.id),{method:'DELETE',body:{version:group.version}});
   if(view.signal.aborted)return;
   toast(tr('groupDeleted'));
   await reload();
  }finally{button.disabled=false;}
 }
 function customerBatchError(result){
  const map={VERSION_CONFLICT:state.lang==='zh'?'记录已更新，请刷新后重试。':'This record changed. Refresh and retry.',POOL_STATE_CONFLICT:state.lang==='zh'?'公海状态已变化。':'The customer pool state changed.',FORBIDDEN:t('readOnly'),NOT_FOUND:state.lang==='zh'?'找不到记录。':'Record not found.',ARCHIVED_RECORD:state.lang==='zh'?'请先恢复归档记录。':'Restore the archived record first.'};
  return map[result.error?.code]||(state.lang==='zh'?tr('failed'):result.error?.message||tr('failed'));
 }
 function bulkForm(action){if(!current?.selected.size)return;const fields=current.resource==='opportunities'?['stage','owner_id']:current.resource==='tasks'?['status','priority','owner_id']:['status','owner_id'];toolOpen(tr(action==='update'?'bulk':action),'<p>'+current.selected.size+' '+esc(tr('selected'))+'</p><p class="section-note">'+esc(tr('sameScope'))+' '+esc(tr('newOnly'))+'</p>'+(action==='update'?select(tr('field'),'field',fields.map(v=>[v,v==='owner_id'?tr('owner'):t(v)]),fields[0])+'<div data-crm-bulk-value></div>':''),tr('apply'),'bulk',{list:current,action,records:Array.from(current.selected.values()).map(v=>({id:v.public_id,version:v.version}))});if(action==='update')bulkValues();}
 function bulkValues(){const field=tool.querySelector('[name=field]').value,values=field==='owner_id'?(state.assignees||[]).map(v=>[v.id,v.name]):(field==='stage'?['qualification','discovery','proposal','negotiation','won','lost']:field==='priority'?['low','normal','high','urgent']:toolContext.list.resource==='tasks'?['open','in_progress','done']:['prospect','active','inactive']).map(v=>[v,t('status.'+v)]);tool.querySelector('[data-crm-bulk-value]').innerHTML=select(tr('value'),'value',values);}
 async function decorateRecord({resource,row,dialog,context,archivedContacts=false}){if(!['customers','opportunities','tasks','activities'].includes(resource))return;const ownsRecord=()=>dialog.open&&(!context||state.modal===context);if(!ownsRecord())return;const body=dialog.querySelector('.dialog-body');if(!body)return;body.querySelector('[data-crm-record-workspace]')?.remove();const panel=document.createElement('section');panel.dataset.crmRecordWorkspace='';panel.className='crm-record-workspace';panel.innerHTML='<p class="crm-related-loading">'+esc(tr('loading'))+'</p>';const history=body.querySelector('.detail-activities');if(history)history.before(panel);else body.append(panel);
 const valid=()=>ownsRecord()&&panel.isConnected&&dialog.querySelector('.dialog-body')===body;try{const data=unwrap(await api('workspace/record/'+resource+'/'+encodeURIComponent(row.public_id)));if(!valid())return;const rel=data.related||{};for(const term of body.querySelectorAll('.detail-grid dt')){if([t('contactName'),t('email'),t('phone')].includes(term.textContent.trim())&&term.nextElementSibling?.textContent.trim()==='—'){term.hidden=true;term.nextElementSibling.hidden=true;if(term.parentElement?.parentElement?.classList.contains('detail-grid'))term.parentElement.hidden=true;}}const customerId=resource==='customers'?row.public_id:row.customer_id;const contactRows=archivedContacts&&customerId?(unwrap(await api('workspace/contacts?customer_id='+encodeURIComponent(customerId)+'&archived=true'))||[]):rel.contacts||[];if(!valid())return;panel._crmContext={resource,row,dialog,context,archivedContacts};panel._crmContacts=contactRows;panel._crmCustomerId=customerId;
 const contactBlock=customerId?'<div class="crm-related-heading"><h3>'+esc(tr('contacts'))+'</h3>'+'<div class="crm-list-actions"><button type="button" class="button button-subtle" data-crm-toggle-contacts>'+esc(t(archivedContacts?'activeRecords':'archivedRecords'))+'</button>'+(can('write')&&!row.archived_at&&!data.meta?.customer_archived_at?'<button type="button" class="button button-subtle" data-crm-new-contact>'+icon('plus')+esc(tr('newContact'))+'</button>':'')+'</div></div>'+(contactRows.length?contactRows.map((r,index)=>'<div class="crm-contact-row"'+(index>=4?' hidden':'')+'><div><strong>'+esc(r.name)+(r.is_primary?'<span class="crm-primary-label">'+esc(tr('primary'))+'</span>':'')+'</strong><small>'+esc(r.job_title||'')+'</small><small>'+(r.email?(state.testMode?'<span>'+esc(r.email)+'</span>':'<a href="mailto:'+attr(r.email)+'">'+esc(r.email)+'</a>'):'')+(r.phone?' · '+esc(r.phone):'')+'</small></div>'+(r.archived_at?(can('archive')&&!data.meta?.customer_archived_at?'<button type="button" class="button button-subtle" data-crm-restore-contact="'+attr(r.public_id)+'">'+esc(t('restore'))+'</button>':''):(can('write')&&!data.meta?.customer_archived_at?'<button type="button" class="button button-subtle" data-crm-edit-contact="'+attr(r.public_id)+'">'+esc(t('edit'))+'</button>':''))+'</div>').join(''):'<p class="crm-related-empty">'+esc(archivedContacts?tr('none'):tr('noContacts'))+'</p>')+(contactRows.length>4?'<button class="button button-subtle" type="button" data-crm-more-contacts>'+esc(t('viewAll'))+' ('+contactRows.length+')</button>':''):'';
 const sections=[['opportunities',rel.opportunities||[]],['quotes',rel.quotes||[]],['tasks',rel.tasks||[]]].map(([type,rows])=>'<section class="crm-related-section"><div class="crm-related-heading"><h3>'+esc(tr(type))+' <small>'+rows.length+'</small></h3><button class="button button-subtle" type="button" data-crm-related-list="'+type+'">'+esc(t('viewAll'))+'</button></div>'+(rows.length?rows.slice(0,6).map(r=>'<button class="crm-related-row" type="button" data-crm-open="'+attr(type)+'" data-crm-id="'+attr(r.public_id)+'"><span>'+esc(r.quote_number||r.title)+'</span><small>'+esc(type==='quotes'?r.title+' · '+money(r.total_minor,r.currency):type==='opportunities'?t('status.'+r.stage)+' · '+money(r.amount_minor,r.currency):t('status.'+r.status)+' · '+date(r.due_date))+'</small></button>').join(''):'<p class="crm-related-empty">'+esc(tr('none'))+'</p>')+'</section>').join('');panel.innerHTML=contactBlock+'<div class="crm-related-grid">'+sections+'</div>'+(data.meta?.capped?'<p class="section-note">'+esc(tr('limited'))+'</p>':'');
 }catch(error){if(valid())panel.innerHTML='<p class="crm-view-error">'+esc(error.message)+'</p>';}}
 function contactForm(panel,row=null){toolOpen(row?tr('editContact'):tr('newContact'),'<div class="form-grid">'+input(tr('name'),'name',row?.name||'','text','required maxlength="200"')+input(tr('job'),'job_title',row?.job_title||'','text','maxlength="200"')+input(tr('email'),'email',row?.email||'','email','maxlength="320"')+input(tr('phone'),'phone',row?.phone||'','text','maxlength="80"')+'<label class="form-field"><input type="checkbox" name="is_primary"'+(row?.is_primary?' checked':'')+'>'+esc(tr('primary'))+'</label><label class="form-field form-field-wide">'+esc(tr('notes'))+'<textarea name="notes" maxlength="10000">'+esc(row?.notes||'')+'</textarea></label></div>'+(row&&can('archive')?'<p><button type="button" class="button button-danger" data-crm-archive-contact>'+esc(t('archive'))+'</button></p>':''),tr('save'),'contact',{row,panel,customerId:panel._crmCustomerId,recordContext:panel._crmContext});}
 document.addEventListener('click',async event=>{const el=event.target.closest('[data-crm-close],[data-crm-columns],[data-crm-advanced],[data-crm-save-view],[data-crm-manage-view],[data-crm-view],[data-crm-bulk],[data-crm-clear],[data-crm-delete-view],[data-crm-new-contact],[data-crm-more-contacts],[data-crm-related-list],[data-crm-toggle-contacts],[data-crm-restore-contact],[data-crm-edit-contact],[data-crm-archive-contact],[data-crm-open],[data-customer-churn],[data-customer-clear],[data-customer-bulk],[data-customer-return],[data-customer-claim],[data-customer-inline=purchase_intent],[data-customer-group-new],[data-customer-group-edit],[data-customer-group-delete]');if(!el)return;
 try{
 if(el.hasAttribute('data-crm-close')){const ctx=toolContext;if(tool.dataset.busy==='true')return;if(tool.querySelector('form')?.dataset.dirty==='true'&&!(await confirmAction(discard(),tr('discard'))))return;if(sameTool(ctx))tool.close();return;}
 if(el.hasAttribute('data-customer-churn')){
  const next=new URLSearchParams(state.params);
  if(next.get('churn')==='true')next.delete('churn');else next.set('churn','true');
  for(const key of ['page','view_id','record','record_type'])next.delete(key);
  return navigate('customers',next);
 }
 if(el.hasAttribute('data-customer-clear')){if(tool.open)tool.close();return navigate('customers',deps.customerFilterScope());}
 if(el.hasAttribute('data-customer-bulk'))return customerBatchForm(el.dataset.customerBulk,Array.from(current.selected.values()));
 if(el.hasAttribute('data-customer-return'))return customerBatchForm('pool-return',current.rows.filter(row=>row.public_id===el.dataset.customerReturn),true);
 if(el.hasAttribute('data-customer-claim'))return await claimCustomer(el);
 if(el.dataset.customerInline==='purchase_intent')return await saveCustomerInline(el);
 if(el.hasAttribute('data-customer-group-new')&&groupContext&&!groupContext.signal.aborted&&can('write'))return groupForm();
 if(el.hasAttribute('data-customer-group-edit')){const group=groupForControl(el.dataset.customerGroupEdit);if(group&&can('write'))return groupForm(group);return;}
 if(el.hasAttribute('data-customer-group-delete')&&can('write'))return await removeGroup(el);
 if(el.hasAttribute('data-crm-columns'))return columns();if(el.hasAttribute('data-crm-advanced'))return advanced();if(el.hasAttribute('data-crm-save-view'))return viewForm();if(el.hasAttribute('data-crm-manage-view'))return viewForm(current.views.find(v=>v.id===state.params.get('view_id')));
 if(el.dataset.crmView===''&&current?.resource==='customers'){
  const params=deps.customerFilterScope?deps.customerFilterScope():new URLSearchParams();
  navigate('customers',params);return;
 }
 if(el.hasAttribute('data-crm-view')){const view=current.views.find(v=>v.id===el.dataset.crmView),params=new URLSearchParams();if(view){for(const[k,v]of Object.entries(view.config.filters||{}))params.set(k,v);if(view.config.q)params.set('q',view.config.q);if(view.config.sort)params.set('sort',view.config.sort);if(view.config.dir)params.set('dir',view.config.dir);if(view.config.limit)params.set('limit',view.config.limit);params.set('view_id',view.id);if(view.config.columns)storeColumns(current.resource,view.config.columns);if(view.config.mode)state.pipelineMode=view.config.mode;}return navigate(current.tab,params);}
 if(el.hasAttribute('data-crm-clear')){current.selected.clear();current.page.querySelectorAll('[data-crm-select]').forEach(v=>v.checked=false);return updateBulk();}
 if(el.hasAttribute('data-crm-bulk'))return bulkForm(el.dataset.crmBulk);
 if(el.hasAttribute('data-crm-delete-view')){const ctx=toolContext,view=ctx.existing;if(await confirmAction(tr('deleteConfirm'),tr('delete'))){if(!sameTool(ctx))return;await api('workspace/views/'+encodeURIComponent(view.id),{method:'DELETE',body:{version:view.version}});if(!sameTool(ctx))return;tool.close();const params=new URLSearchParams(state.params);params.delete('view_id');navigate(current.tab,params);}return;}
 if(el.hasAttribute('data-crm-more-contacts')){const panel=el.closest('[data-crm-record-workspace]');panel.querySelectorAll('.crm-contact-row[hidden]').forEach(row=>row.hidden=false);el.remove();return;}
 if(el.hasAttribute('data-crm-related-list')){const panel=el.closest('[data-crm-record-workspace]'),ctx=panel._crmContext,type=el.dataset.crmRelatedList,params=new URLSearchParams();if(type!=='opportunities'&&(ctx.resource==='opportunities'||ctx.row.opportunity_id))params.set('opportunity_id',ctx.resource==='opportunities'?ctx.row.public_id:ctx.row.opportunity_id);else if(panel._crmCustomerId)params.set('customer_id',panel._crmCustomerId);if(deps.closeRecordDialog){await deps.closeRecordDialog();if(ctx.dialog.open)return;}else ctx.dialog.close();navigate(type==='opportunities'?'pipeline':type,params);return;}
 if(el.hasAttribute('data-crm-toggle-contacts')){const panel=el.closest('[data-crm-record-workspace]');return decorateRecord({...panel._crmContext,archivedContacts:!panel._crmContext.archivedContacts});}
 if(el.hasAttribute('data-crm-restore-contact')){const panel=el.closest('[data-crm-record-workspace]'),row=panel._crmContacts.find(r=>r.public_id===el.dataset.crmRestoreContact),ctx=panel._crmContext,ownsRecord=()=>panel.isConnected&&ctx.dialog.open&&(!ctx.context||state.modal===ctx.context);el.disabled=true;try{await api('workspace/contacts/'+encodeURIComponent(row.public_id)+'/restore',{method:'POST',body:{version:row.version}});if(!ownsRecord())return;toast(t('restored'));await decorateRecord(ctx);}catch(error){if(!ownsRecord())return;el.disabled=false;throw error;}return;}
 if(el.hasAttribute('data-crm-new-contact'))return contactForm(el.closest('[data-crm-record-workspace]'));
 if(el.hasAttribute('data-crm-edit-contact')){const panel=el.closest('[data-crm-record-workspace]');return contactForm(panel,panel._crmContacts.find(r=>r.public_id===el.dataset.crmEditContact));}
 if(el.hasAttribute('data-crm-archive-contact')){const ctx=toolContext;if(await confirmAction(t('archiveConfirm'),t('archive'))){if(!sameTool(ctx))return;await api('workspace/contacts/'+encodeURIComponent(ctx.row.public_id),{method:'DELETE',body:{version:ctx.row.version}});if(!sameTool(ctx))return;tool.close();await decorateRecord(ctx.recordContext);}return;}
 if(el.hasAttribute('data-crm-open')){if(el.dataset.crmOpen==='quotes'){if(deps.closeRecordDialog){await deps.closeRecordDialog();if(document.getElementById('record-dialog')?.open)return;}else document.getElementById('record-dialog')?.close();navigate('quotes',new URLSearchParams({id:el.dataset.crmId}));}else await openRecord(el.dataset.crmOpen,el.dataset.crmId);return;}
 }catch(error){if(tool.open)setError(error);else toast(error.message,true);}});
 document.addEventListener('change',event=>{const el=event.target;if(el.matches('[data-customer-inline=customer_stage]'))return saveCustomerInline(el);if(el.matches('[data-crm-select-page]')){current.selected.clear();current.page.querySelectorAll('[data-crm-select]').forEach(cb=>{cb.checked=el.checked;if(cb.checked){const r=current.rows.find(v=>v.public_id===cb.dataset.crmSelect);if(r)current.selected.set(r.public_id,r);}});updateBulk();}else if(el.matches('[data-crm-select]')){const row=current.rows.find(v=>v.public_id===el.dataset.crmSelect);if(el.checked&&row)current.selected.set(row.public_id,row);else current.selected.delete(el.dataset.crmSelect);updateBulk();}else if(el.name==='field'&&el.closest('#crm-tool-dialog'))bulkValues();});
 tool.addEventListener('submit',async event=>{if(!event.target.matches('[data-crm-tool-form]'))return;event.preventDefault();if(tool.dataset.busy==='true')return;const ctx=toolContext,form=event.target,fd=new FormData(form);tool.dataset.busy='true';tool.querySelectorAll('button,input,select,textarea').forEach(v=>v.disabled=true);
 try{
 if(ctx.kind==='columns'){const values=normalizeColumns(ctx.list.resource,fd.getAll('column'));storeColumns(ctx.list.resource,values);tool.close();applyColumns();}
 if(ctx.kind==='filters'&&ctx.list.resource==='customers'){
  const params=new URLSearchParams(ctx.params);
  for(const [from,to] of [['created_from','created_to'],['last_updated_from','last_updated_to']])if(fd.get(from)&&fd.get(to)&&fd.get(from)>fd.get(to))throw Error(tr('filterError'));
  params.delete('updated_from');
  for(const key of customerFilters){params.delete(key);const value=fd.get(key);if(value!==null&&value!=='')params.set(key,value);}
  params.delete('page');params.delete('view_id');tool.close();navigate(ctx.list.tab,params);
 }
 if(ctx.kind==='filters'&&ctx.list.resource!=='customers'){const params=new URLSearchParams(ctx.params);for(const key of ['sort','dir','owner_id','created_from','created_to','updated_from','currency','amount_min','amount_max','closed']){params.delete(key);if(fd.get(key))params.set(key,key==='closed'?'false':['amount_min','amount_max'].includes(key)?minorValue(String(fd.get(key)),fd.get('currency')):fd.get(key));}params.delete('page');params.delete('view_id');tool.close();navigate(ctx.list.tab,params);}
 if(ctx.kind==='view'){const payload={name:fd.get('name'),visibility:fd.get('visibility'),resource:ctx.list.resource,config:ctx.config};if(ctx.existing)payload.version=ctx.existing.version;const result=unwrap(await api('workspace/views'+(ctx.existing?'/'+encodeURIComponent(ctx.existing.id):''),{method:ctx.existing?'PATCH':'POST',body:payload}));if(!sameTool(ctx,form))return;tool.close();toast(tr('saved'));const params=new URLSearchParams(state.params);params.set('view_id',result.id);navigate(ctx.list.tab,params);}
 if(ctx.kind==='customer-group'){
  const group=ctx.group,body={name:String(fd.get('name')||'').trim()};
  if(group)body.version=group.version;
  await api('workspace/customer-groups'+(group?'/'+encodeURIComponent(group.id):''),{method:group?'PATCH':'POST',body});
  if(!sameTool(ctx,form)||ctx.groupContext.signal.aborted)return;
  tool.close();toast(tr('saved'));await reload();
 }
 if(ctx.kind==='bulk'){
 const groupId=fd.get('group_id');
 const groupAction=ctx.action==='group-add'||ctx.action==='group-remove';
 const poolAction=ctx.action==='pool-return';
 const results=[],progress=document.createElement('p');progress.className='section-note';progress.setAttribute('role','status');form.querySelector('.dialog-body').append(progress);
 for(let offset=0;offset<ctx.records.length;offset+=5){
  const records=ctx.records.slice(offset,offset+5);
  const path=groupAction?'workspace/customer-groups/'+encodeURIComponent(groupId)+'/members':poolAction?'workspace/customer-pool':'workspace/bulk';
  const payload=groupAction?{action:ctx.action==='group-add'?'add':'remove',records}:poolAction?{action:'return',records}:{resource:ctx.list.resource,action:ctx.action,records};
  if(ctx.action==='update')payload.changes={[fd.get('field')]:fd.get('value')};
  try{const response=unwrap(await api(path,{method:'POST',body:payload}));if(!sameTool(ctx,form))return;results.push(...(Array.isArray(response)?response:response.results));progress.textContent=Math.min(offset+5,ctx.records.length)+' / '+ctx.records.length;}
  catch(error){if(!sameTool(ctx,form))return;results.push(...records.map(record=>({id:record.id,ok:false,error:{code:'OUTCOME_UNCONFIRMED',message:({en:'This request could not be confirmed. Reload these records before retrying.',zh:'无法确认本次请求的结果，请重新读取这些记录后再重试。'})[state.lang]||error.message}})));results.push(...ctx.records.slice(offset+records.length).map(record=>({id:record.id,ok:false,error:{code:'NOT_ATTEMPTED',message:({en:'Not attempted after a preceding request failed.',zh:'前一个请求失败后尚未执行。'})[state.lang]}})));break;}
 }
 if(!sameTool(ctx,form))return;const succeeded=results.filter(r=>r.ok).length;tool.dataset.busy='false';toolOpen(tr('results'),'<p>'+esc(tr('success'))+': '+succeeded+' · '+esc(tr('failed'))+': '+(results.length-succeeded)+'</p><ul class="crm-result-list">'+results.map(r=>'<li><strong>'+esc(ctx.list.rows.find(v=>v.public_id===r.id)?.name||ctx.list.rows.find(v=>v.public_id===r.id)?.title||(ctx.list.resource==='customers'?t('customer'):r.id))+'</strong> — '+esc(r.ok?tr('success'):groupAction||poolAction?customerBatchError(r):r.error?.message||tr('failed'))+'</li>').join('')+'</ul>',null,'result');await reload();}
 if(ctx.kind==='contact'){const payload=Object.fromEntries(fd);payload.is_primary=fd.get('is_primary')==='on';payload.customer_id=ctx.customerId;if(ctx.row)payload.version=ctx.row.version;await api('workspace/contacts'+(ctx.row?'/'+encodeURIComponent(ctx.row.public_id):''),{method:ctx.row?'PATCH':'POST',body:payload});if(!sameTool(ctx,form))return;tool.close();toast(tr('saved'));await decorateRecord(ctx.recordContext);}
 tool.dataset.busy='false';
 }catch(error){if(sameTool(ctx,form))setError(error);}});
 async function canLeave(){if(!tool.open)return true;const ctx=toolContext;if(tool.dataset.busy==='true'){toast(({en:'Wait for this operation to finish.',zh:'请等待当前操作完成。'})[state.lang]||'Wait for this operation to finish.');return false;}if(tool.querySelector('form')?.dataset.dirty==='true'&&!(await confirmAction(discard(),tr('discard'))))return false;if(toolContext!==ctx)return false;tool.close();toolContext=null;return true;}return{decorateList,decorateRecord,loadCustomerView,canLeave,isBusy:()=>tool.open&&tool.dataset.busy==='true',hasUnsavedChanges:()=>tool.open&&tool.querySelector('form')?.dataset.dirty==='true',discardChanges:()=>{if(tool.dataset.busy!=='true'){tool.close();toolContext=null;}},owns:()=>false};
}

`;
