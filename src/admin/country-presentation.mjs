import {COUNTRY_NAMES} from './country-data.mjs';

/** Display only: never canonicalizes stored values, filters, drill keys or currencies. */
export const COUNTRY_CLIENT_SOURCE = String.raw`
  const countryNames=${JSON.stringify(COUNTRY_NAMES)};
  const countryAliases=new Map();
  const normalizeCountry=value=>String(value||'').normalize('NFKC').trim().toLocaleLowerCase('en').replace(/[.]/g,'').replace(/\s+/g,' ');
  const countryDisplays={};
  for(const lang of ['en','zh']){try{countryDisplays[lang]=new Intl.DisplayNames([lang],{type:'region'});}catch(_){}}
  for(const [code,name] of Object.entries(countryNames)){countryAliases.set(normalizeCountry(code),code);countryAliases.set(normalizeCountry(name),code);for(const names of Object.values(countryDisplays)){const label=names.of(code);if(label)countryAliases.set(normalizeCountry(label),code);}}
  for(const [name,code] of Object.entries({'UK':'GB','U.K.':'GB','Great Britain':'GB','United States':'US','USA':'US','U.S.A.':'US','United States of America':'US','PRC':'CN','People\'s Republic of China':'CN','Türkiye':'TR','Turkey':'TR','Russian Federation':'RU','Republic of Korea':'KR','Viet Nam':'VN'}))countryAliases.set(normalizeCountry(name),code);
  function countryName(value){
   const raw=String(value??'').trim();if(!raw||raw==='__missing__')return '—';
   const code=countryAliases.get(normalizeCountry(raw)),lang=state.lang==='zh'?'zh':'en';
   return code?(countryDisplays[lang]?.of(code)||countryNames[code]):raw;
  }
  function countryLabel(value){
   const raw=String(value??'').trim(),escape=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
   if(!raw||raw==='__missing__')return '<span class="country-label country-unrecorded">—</span>';
   const code=countryAliases.get(normalizeCountry(raw)),label=escape(countryName(raw));
   if(!code)return '<span class="country-label">'+label+'</span>';
   return '<span class="country-label" data-country-code="'+code+'" title="'+escape(raw)+'"><img class="country-flag" src="/workspace-assets/flags/'+code.toLowerCase()+'.svg" width="24" height="18" alt="" aria-hidden="true" loading="lazy" decoding="async"><span>'+label+'</span></span>';
  }
  function countryChoices(options,selected){
   const values=new Set(options);
   if(selected)values.add(selected);
   const names=new Map(),choices=Array.from(values,value=>{
    const name=countryName(value);names.set(name,(names.get(name)||0)+1);return [value,name];
   });
   return choices.sort((a,b)=>a[1].localeCompare(b[1],state.lang)).map(([value,name])=>[value,names.get(name)>1?name+' · '+value:name]);
  }
`;
