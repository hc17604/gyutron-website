import {GYUTRON_PRODUCTS} from '../../astro/src/data/products.en.js';

export const DRAFT_MEDIA_LIMIT = 6;
export const DRAFT_MEDIA = [];
const seen=new Set();
for(const category of Object.values(GYUTRON_PRODUCTS)){
  if(category.redirectTo) continue;
  for(const product of category.products||[]){
    const match=/^\/?(product-library\/(?:transparent|secondary)\/([a-z0-9-]+)\.png)$/.exec(product.image||'');
    if(!match||seen.has(match[2])) continue;
    seen.add(match[2]);
    DRAFT_MEDIA.push({id:match[2],model:product.name,source:'/'+match[1],src:'/workspace-assets/catalog-media/'+match[2]+'.webp'});
  }
}
export const isDraftMediaList = value => Array.isArray(value)&&value.length<=DRAFT_MEDIA_LIMIT&&new Set(value).size===value.length&&value.every(id=>typeof id==='string'&&seen.has(id));
