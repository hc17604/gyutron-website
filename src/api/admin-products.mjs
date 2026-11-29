/** Read-only workspace catalogue over the existing, committed product source. */
import { readLocalProductCatalogue } from './products.mjs';
import { workspaceJson, assertWorkspaceOrigin } from './admin-api.mjs';
import { WorkspaceError, requirePermission } from '../platform/crm/schema.mjs';
import { rateLimit } from '../platform/security/ratelimit.mjs';

const PREFIX = '/admin/api/catalog';
const CAPABILITIES = Object.freeze({ read: true, write: false, publish: false, inventory: false });
const SEARCH_COLUMNS = { name: 'title', product_id: 'id', model: 'model' };
const fail = (code, message, fields, status = 422) => { throw new WorkspaceError(status, code, message, fields); };
function json(request, value, status = 200, headers = {}) {
  const response = workspaceJson(value, status, headers);
  return request.method === 'HEAD' ? new Response(null, { status: response.status, headers: response.headers }) : response;
}
function integer(params, key, fallback, max) {
  const raw = params.get(key);
  if (raw === null) return fallback;
  if (!/^[1-9]\d*$/.test(raw) || !Number.isSafeInteger(Number(raw)) || Number(raw) > max) {
    fail('INVALID_PAGE', 'Use a valid page and page size.', { [key]: `Use a whole number from 1 to ${max}.` });
  }
  return Number(raw);
}

/** Parent router supplies the session principal; this module also enforces read RBAC. */
export async function handleAdminProducts(request, env, principal, url = new URL(request.url)) {
  if (url.pathname !== PREFIX && !url.pathname.startsWith(PREFIX + '/')) return null;
  try {
    requirePermission(principal);
    assertWorkspaceOrigin(request);
    if (!['GET', 'HEAD'].includes(request.method)) return json(request, { error: { code: 'METHOD_NOT_ALLOWED', message: 'The product catalogue is read-only.' } }, 405, { allow: 'GET, HEAD' });
    const throttle = await rateLimit(env, 'workspace-catalogue:read:' + principal.id, { limit: 240, windowSeconds: 60 });
    if (!throttle.ok) return json(request, { error: { code: 'RATE_LIMITED', message: 'Please wait before trying again.' } }, 429, { 'retry-after': String(throttle.retryAfter || 60) });
    const path = url.pathname.slice(PREFIX.length).split('/').filter(Boolean).map(decodeURIComponent);
    if (path.length > 1) fail('NOT_FOUND', 'This catalogue route could not be found.', null, 404);
    const allowed = path.length ? ['locale'] : ['q', 'category', 'page', 'limit', 'locale', ...Object.keys(SEARCH_COLUMNS)];
    for (const key of url.searchParams.keys()) if (!allowed.includes(key) || url.searchParams.getAll(key).length !== 1) {
      fail('INVALID_FILTER', 'Use supported catalogue filters.', { [key]: 'This query option is not supported.' });
    }
    const locale = url.searchParams.get('locale') || 'en';
    if (!['en', 'zh'].includes(locale)) fail('INVALID_LOCALE', 'Choose English or Chinese for the workspace.', { locale: 'Use en or zh.' });
    // Both workspace languages read the real English catalogue; no Chinese source exists.
    const catalogue = await readLocalProductCatalogue('en');
    const imageMode = env?.ADMIN_CATALOG_IMAGES === 'none' ? 'none' : 'local';
    const catalogueProducts = imageMode === 'none' ? catalogue.products.map(row => ({ ...row, image: null })) : catalogue.products;
    const source = { source: 'local_catalogue', content_locale: catalogue.locale, ui_locale: locale, image_mode: imageMode, status_available: catalogue.products.some(row => row.status !== null) };
    if (path[0] === 'categories') return json(request, { data: imageMode === 'none' ? catalogue.categories.map(row => ({ ...row, hero_image: null })) : catalogue.categories, meta: { ...source, total: catalogue.categories.length }, capabilities: CAPABILITIES });
    if (path.length) {
      const product = catalogueProducts.find(row => row.id === path[0]);
      if (!product) fail('NOT_FOUND', 'This product could not be found in the catalogue.', null, 404);
      return json(request, { data: product, meta: source, capabilities: CAPABILITIES });
    }
    const q = (url.searchParams.get('q') || '').trim();
    if (q.length > 200) fail('INVALID_SEARCH', 'Use at most 200 characters for the search.', { q: 'Use at most 200 characters.' });
    const fields = {};
    for (const key of Object.keys(SEARCH_COLUMNS)) {
      const value = (url.searchParams.get(key) || '').trim();
      if (value.length > 200) fail('INVALID_SEARCH', 'Use at most 200 characters per search field.', { [key]: 'Use at most 200 characters.' });
      if (value) fields[key] = value;
    }
    const filters = Object.entries(fields).map(([key, value]) => [SEARCH_COLUMNS[key], value.toLowerCase()]);
    const category = url.searchParams.get('category') || '';
    if (category && !catalogue.categories.some(row => row.id === category)) fail('INVALID_CATEGORY', 'Choose a category in the current catalogue.', { category: 'This category is unavailable.' });
    const page = integer(url.searchParams, 'page', 1, 100000), limit = integer(url.searchParams, 'limit', 25, 100), needle = q.toLowerCase();
    const contains = (value, part) => String(value || '').toLowerCase().includes(part);
    const products = catalogueProducts.filter(row => (!category || row.category === category)
      && filters.every(([column, part]) => contains(row[column], part))
      && (!needle || [row.id, row.model, row.title, row.short_description, row.category, row.category_title, ...row.tags, ...Object.entries(row.specs || {}).flat()].some(value => contains(value, needle))));
    const total = products.length;
    return json(request, { data: products.slice((page - 1) * limit, page * limit), meta: { ...source, total, page, limit, pages: Math.ceil(total / limit), q, category, ...fields }, capabilities: CAPABILITIES });
  } catch (error) {
    if (error instanceof WorkspaceError) return json(request, { error: { code: error.code, message: error.message, ...(error.fields ? { fields: error.fields } : {}) } }, error.status);
    if (error instanceof URIError) return json(request, { error: { code: 'INVALID_PATH', message: 'Use a valid product address.' } }, 400);
    console.error('workspace catalogue request failed', error?.name || 'Error');
    return json(request, { error: { code: 'SERVICE_UNAVAILABLE', message: 'The product catalogue could not be loaded. Try again.' } }, 503);
  }
}
