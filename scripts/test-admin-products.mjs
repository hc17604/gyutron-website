/** Local catalogue/API contract checks. No browser, production data or network. */
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { createHash } from 'node:crypto';
import { readLocalProductCatalogue, handleProductsApi } from '../src/api/products.mjs';
import { handleAdminProducts } from '../src/api/admin-products.mjs';
import { handleAdmin } from '../src/api/admin.mjs';
import { createWorkspaceSession, SESSION_COOKIE } from '../src/platform/security/workspace-auth.mjs';
import { DEMO_CLIENT } from '../src/admin/demo-client.mjs';
import { CATALOG_DEMO_ASSETS, CATALOG_DEMO_IMAGE_PATHS } from '../src/admin/catalog-demo-assets.mjs';
import { GYUTRON_PRODUCTS } from '../astro/src/data/products.en.js';

const owner = { id: 'owner', name: 'Synthetic owner', role: 'owner' };
const viewer = { id: 'viewer', name: 'Synthetic viewer', role: 'viewer' };
const attempts = [], failures = []; let passed = 0;
const previousFetch = globalThis.fetch;
globalThis.fetch = (...args) => { attempts.push(String(args[0])); throw Error('Network is forbidden in catalogue tests.'); };
const env = { get DB() { throw Error('The local catalogue must not read or write a database.'); } };
async function api(path = '', { method = 'GET', actor = owner } = {}) {
  const url = new URL('https://catalogue.synthetic.example/admin/api/catalog' + path);
  const response = await handleAdminProducts(new Request(url, { method, headers: { origin: url.origin } }), env, actor, url);
  return { response, packet: response && method !== 'HEAD' ? await response.json() : null };
}
async function test(name, run) { try { await run(); passed++; } catch (error) { failures.push({ name, error: error.message }); } }
try {
  const sourceCategories = Object.entries(GYUTRON_PRODUCTS).filter(([, category]) => !category.redirectTo);
  const sourceProducts = sourceCategories.flatMap(([category, data]) => (data.products || []).map(product => ({ category, product })));
  await test('all real canonical catalogue rows and categories are reused, with no invented lifecycle status', async () => {
    const { response, packet } = await api('?limit=100');
    assert.equal(response.status, 200); assert.equal(packet.meta.total, sourceProducts.length); assert.equal(packet.data.length, sourceProducts.length);
    assert.equal(new Set(packet.data.map(row => row.id)).size, sourceProducts.length);
    for (const { category, product } of sourceProducts) {
      const row = packet.data.find(row => row.model === product.name); assert.ok(row, product.name);
      assert.equal(row.title, product.type || null); assert.equal(row.category, category); assert.deepEqual(row.specs, product.specs || {});
      assert.equal(row.image, product.image ? '/' + product.image.replace(/^\/+/, '') : null);
      assert.equal(row.status, typeof product.status === 'string' && product.status.trim() ? product.status : null);
    }
    assert.equal(packet.meta.status_available, false); assert.deepEqual(packet.capabilities, { read: true, write: false, publish: false, inventory: false });
    assert.equal(response.headers.get('cache-control'), 'no-store, private');
    const categories = (await api('/categories')).packet;
    assert.equal(categories.meta.total, sourceCategories.length);
    assert.equal(categories.data.reduce((sum, row) => sum + row.product_count, 0), packet.meta.total);
    assert.ok(categories.data.every(row => !row.redirect_to));
  });
  await test('English and Chinese workspace requests disclose the actual English catalogue content', async () => {
    const en = (await api('?locale=en&limit=100')).packet, zh = (await api('?locale=zh&limit=100')).packet;
    assert.deepEqual(zh.data, en.data); assert.equal(zh.meta.ui_locale, 'zh'); assert.equal(zh.meta.content_locale, 'en');
    assert.equal(en.meta.source, 'local_catalogue'); assert.equal((await api('?locale=de')).response.status, 422);
  });
  await test('literal case-insensitive search and category filtering precede pagination and preserve exact totals', async () => {
    const all = (await api('?limit=100')).packet, q = 'GY-A', category = all.data[0].category;
    const expected = all.data.filter(row => row.category === category && [row.model, row.title, row.short_description, row.category, row.category_title, ...row.tags].some(value => String(value || '').toLowerCase().includes(q.toLowerCase())));
    const one = (await api('?q=' + q.toLowerCase() + '&category=' + category + '&limit=2&page=1')).packet;
    const two = (await api('?q=' + q + '&category=' + category + '&limit=2&page=2')).packet;
    assert.equal(one.meta.total, expected.length); assert.equal(two.meta.total, expected.length); assert.deepEqual(one.data, expected.slice(0, 2)); assert.deepEqual(two.data, expected.slice(2, 4));
    assert.equal(one.meta.pages, Math.ceil(expected.length / 2));
    assert.equal((await api('?q=%25_%27%20OR%201%3D1&limit=100')).packet.meta.total, 0);
    assert.equal((await api('?page=100000')).packet.data.length, 0);
    assert.equal((await api('?q=' + encodeURIComponent('客户'.repeat(100)))).response.status, 200);
  });
  await test('dedicated product filters use the right fields and compose before pagination in Live and Test mode', async () => {
    const { createDemoWorkspace } = await import('data:text/javascript;base64,' + Buffer.from(DEMO_CLIENT).toString('base64'));
    const demo = createDemoWorkspace();
    const readLive = async params => (await api('?' + params)).packet;
    const readDemo = async params => demo.api('catalog?' + params);
    for (const read of [readLive, readDemo]) {
      const { data: rows } = await read('limit=100');
      const row = rows[0];
      const productQuery = new URLSearchParams({
        name: ' ' + row.title.toUpperCase() + ' ',
        product_id: row.id.toUpperCase(),
        model: row.model.toLowerCase(),
        category: row.category,
        limit: '1'
      });
      const found = await read(productQuery);
      assert.equal(found.meta.total, 1);
      assert.equal(found.data[0].id, row.id);
      productQuery.set('page', '2');
      assert.equal((await read(productQuery)).data.length, 0);
      productQuery.set('model', 'no-matching-model');
      assert.equal((await read(productQuery)).meta.total, 0);
      assert.equal((await read(new URLSearchParams({ product_id: 'no-matching-product-id' }))).meta.total, 0);
    }
    for (const key of ['name', 'product_id', 'model']) {
      assert.equal((await api('?' + key + '=' + 'a'.repeat(201))).packet.error.code, 'INVALID_SEARCH');
      await assert.rejects(() => demo.api('catalog?' + key + '=' + 'a'.repeat(201)), error => error.status === 422);
    }
  });
  await test('broad search matches visible IDs and specification labels and values in both modes', async () => {
    const { createDemoWorkspace } = await import('data:text/javascript;base64,' + Buffer.from(DEMO_CLIENT).toString('base64'));
    const demo = createDemoWorkspace();
    for (const read of [async q => (await api('?' + q)).packet, async q => demo.api('catalog?' + q)]) {
      const { data: rows } = await read('limit=100');
      const row = rows.find(product => product.id !== product.model.toLowerCase()) || rows[0];
      const entries = Object.entries(row.specs);
      const [label, value] = entries.find(([key]) => key === 'Display' || key === 'Demo signal');
      for (const term of [row.id, label, value]) {
        const result = await read(new URLSearchParams({ q: term.toUpperCase(), product_id: row.id, limit: '100' }));
        assert.ok(result.data.some(product => product.id === row.id), term);
      }
    }
  });
  await test('details return the same source row and do not invent a public product, price or inventory link', async () => {
    const row = (await api('?limit=1')).packet.data[0], detail = (await api('/' + encodeURIComponent(row.id))).packet;
    assert.deepEqual(detail.data, row); assert.equal(detail.data.shop_url, null); assert.equal(detail.data.shop_sku, null);
    assert.equal(Object.hasOwn(detail.data, 'price'), false); assert.equal(Object.hasOwn(detail.data, 'inventory'), false);
    assert.equal((await api('/not-a-real-product')).response.status, 404);
  });
  await test('anonymous and unknown roles are rejected while every existing workspace role can read', async () => {
    assert.equal((await api('', { actor: null })).response.status, 401);
    assert.equal((await api('', { actor: { ...owner, role: 'unrecognized' } })).response.status, 401);
    for (const role of ['owner', 'manager', 'sales', 'viewer']) assert.equal((await api('', { actor: { ...viewer, role } })).response.status, 200);
  });
  await test('writes are rejected and HEAD returns headers without a response body', async () => {
    for (const method of ['POST', 'PATCH', 'DELETE', 'PUT']) { const result = await api('', { method }); assert.equal(result.response.status, 405); assert.equal(result.response.headers.get('allow'), 'GET, HEAD'); }
    const head = await api('', { method: 'HEAD' }); assert.equal(head.response.status, 200); assert.equal(await head.response.text(), '');
  });
  await test('unsupported, duplicate and malformed query options fail explicitly without truncating search', async () => {
    for (const query of ['page=0', 'page=1.5', 'page=100001', 'limit=0', 'limit=101', 'page=NaN', 'sort=model', 'status=published', 'category=unknown', 'q=one&q=two', 'q=' + 'a'.repeat(201)]) {
      const { response, packet } = await api('?' + query); assert.equal(response.status, 422, query); assert.equal(typeof packet.error.code, 'string');
    }
    assert.equal((await api('/categories?page=1')).response.status, 422);
    assert.equal((await api('/%E0%A4%A')).response.status, 400);
    assert.equal((await api('/a/b')).response.status, 404);
    assert.equal(await handleAdminProducts(new Request('https://synthetic.example/admin/api/elsewhere'), env, owner), null);
  });
  await test('local read models are isolated from callers and the existing public API keeps its original semantics', async () => {
    const first = await readLocalProductCatalogue('en'); first.products[0].model = 'Tampered'; first.products[0].specs.mutated = true; first.categories.length = 0;
    const second = await readLocalProductCatalogue('en'); assert.notEqual(second.products[0].model, 'Tampered'); assert.equal(second.products[0].specs.mutated, undefined); assert.ok(second.categories.length);
    for (const locale of ['en', 'de', 'ja']) {
      const url = new URL('https://synthetic.example/api/v1/products?locale=' + locale), response = await handleProductsApi(new Request(url), {}, url, '/products'), packet = await response.json();
      assert.equal(response.status, 200); assert.equal(packet.data.length, sourceProducts.length); assert.ok(packet.data.every(row => row.status === 'active')); assert.ok(packet.data.every(row => !row.image || !row.image.startsWith('/')));
    }
  });
  await test('standalone instances explicitly suppress unbundled images in list and detail without changing catalogue identity', async () => {
    const baseUrl = 'https://catalogue.synthetic.example/admin/api/catalog';
    const normal = (await api('?limit=1')).packet;
    for (const path of ['?limit=1', '/' + normal.data[0].id, '/categories']) {
      const url = new URL(baseUrl + path), response = await handleAdminProducts(new Request(url), { ADMIN_CATALOG_IMAGES: 'none' }, owner, url), packet = await response.json();
      assert.equal(response.status, 200); assert.equal(packet.meta.image_mode, 'none');
      if (path === '?limit=1') { assert.equal(packet.data[0].image, null); assert.equal(packet.data[0].id, normal.data[0].id); assert.equal(packet.meta.total, normal.meta.total); }
      else if (path !== '/categories') assert.equal(packet.data.image, null);
      else assert.ok(packet.data.every(row => row.hero_image === null));
    }
    assert.equal(normal.meta.image_mode, 'local'); assert.match(normal.data[0].image, /^\/product-library\//);
  });
  await test('the actual admin router requires revocable sessions and preserves read access for every staff role', async () => {
    const h = authFixture();
    try {
      assert.equal((await h.request('/admin/api/catalog')).status, 401);
      assert.equal((await h.request('/admin/api/catalog/categories')).status, 401);
      for (const role of ['owner', 'manager', 'sales', 'viewer']) {
        const response = await h.request('/admin/api/catalog?limit=1&locale=zh', { role }), packet = await response.json();
        assert.equal(response.status, 200); assert.equal(packet.meta.total, sourceProducts.length); assert.equal(packet.meta.ui_locale, 'zh'); assert.ok(packet.data[0].image.startsWith('/'));
      }
      h.sqlite.prepare('UPDATE admin_users SET active=0 WHERE id=?').run('catalog-viewer');
      assert.equal((await h.request('/admin/api/catalog', { role: 'viewer' })).status, 401);
    } finally { h.close(); }
  });
  await test('router CSRF and catalogue method checks reject writes without creating business records', async () => {
    const h = authFixture();
    try {
      assert.equal((await h.request('/admin/api/catalog', { role: 'owner', method: 'POST' })).status, 403);
      const valid = await h.request('/admin/api/catalog', { role: 'owner', method: 'POST', csrf: true });
      assert.equal(valid.status, 405); assert.equal((await valid.json()).error.code, 'METHOD_NOT_ALLOWED');
      assert.equal((await h.request('/admin/api/catalog', { role: 'owner', method: 'POST', csrf: true, origin: 'https://outside.synthetic.example' })).status, 403);
      assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM crm_customers').get().n, 0);
      assert.equal(h.sqlite.prepare('SELECT COUNT(*) n FROM crm_audit').get().n, 0);
    } finally { h.close(); }
  });
  await test('the actual standalone entry forces image suppression and blocks public catalogue, Shop and product asset routes', async () => {
    const template = new URL('../template/operations-workspace/worker.mjs', import.meta.url), entry = existsSync(template) ? template : new URL('../src/worker.mjs', import.meta.url);
    const source = readFileSync(entry, 'utf8'); assert.ok(source.includes('Dedicated Operations instance.'), 'Use the actual isolated entry, never the brand/Shop worker.');
    const code = source.replace(/from '(\.\/[^']+)'/g, (_, specifier) => "from '" + new URL(specifier, new URL('../src/worker.mjs', import.meta.url)).href + "'");
    const { default: standalone } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
    const h = authFixture(); let assetCalls = 0;
    try {
      const response = await h.request('/admin/api/catalog?limit=1', { role: 'owner', fetcher: standalone.fetch, extraEnv: { ADMIN_CATALOG_IMAGES: 'local' } }), packet = await response.json();
      assert.equal(response.status, 200); assert.equal(packet.meta.image_mode, 'none'); assert.equal(packet.data[0].image, null);
      const categories = await h.request('/admin/api/catalog/categories', { role: 'viewer', fetcher: standalone.fetch }); assert.ok((await categories.json()).data.every(row => row.hero_image === null));
      for (const pathname of ['/api/v1/products', '/api/order-intents', '/shop/', '/product-library/transparent/gy-a50.png']) {
        const response = await standalone.fetch(new Request('https://catalogue.synthetic.example' + pathname), { ASSETS: { fetch() { assetCalls++; throw Error('Forbidden asset fallback.'); } } }, {});
        assert.equal(response.status, 404, pathname);
      }
      assert.equal(assetCalls, 0);
    } finally { h.close(); }
  });
  await test('the actual in-memory Demo catalogue has coherent list/detail/category filters and never falls back to live data', async () => {
    const { createDemoWorkspace } = await import('data:text/javascript;base64,' + Buffer.from(DEMO_CLIENT).toString('base64'));
    const demo = createDemoWorkspace({ now: () => Date.parse('2026-11-28T00:00:00Z'), language: () => 'zh' });
    const all = await demo.api('catalog?limit=100&locale=zh'), categories = await demo.api('catalog/categories?locale=zh');
    assert.ok(demo.modules.includes('catalog')); assert.equal(all.meta.source, 'demo_catalogue'); assert.equal(all.meta.content_locale, 'en'); assert.equal(all.meta.ui_locale, 'zh');
    assert.equal(all.meta.image_mode, 'local'); assert.equal(all.meta.status_available, false); assert.ok(all.data.every(row => row.status === null && CATALOG_DEMO_IMAGE_PATHS.includes(row.image)));
    assert.equal(categories.data.reduce((sum, row) => sum + row.product_count, 0), all.meta.total);
    const category = categories.data[0].id, expected = all.data.filter(row => row.category === category), first = await demo.api('catalog?category=' + category + '&page=1&limit=5'), second = await demo.api('catalog?category=' + category + '&page=2&limit=5');
    assert.deepEqual(first.data, expected.slice(0, 5)); assert.deepEqual(second.data, expected.slice(5, 10)); assert.equal(first.meta.total, expected.length);
    const row = all.data[0], detail = await demo.api('catalog/' + row.id); assert.deepEqual(detail.data, row); detail.data.model = 'Client mutation'; assert.notEqual((await demo.api('catalog/' + row.id)).data.model, 'Client mutation');
    assert.equal((await demo.api('catalog?q=' + encodeURIComponent(row.model.toLowerCase()))).meta.total, 1);
    for (const path of ['catalog?status=published', 'catalog?category=unknown', 'catalog?page=0', 'catalog?limit=101', 'catalog?locale=de', 'catalog?q=a&q=b']) await assert.rejects(() => demo.api(path), error => error.status === 422);
    await assert.rejects(() => demo.api('catalog', { method: 'POST', body: {} }), error => error.status === 405);
    await assert.rejects(() => demo.api('catalog/not-an-existing-product'), error => error.status === 404);
  });
  await test('the exact nine local Demo illustrations retain their hashes and standalone GET/HEAD routes without a directory fallback', async () => {
    assert.equal(CATALOG_DEMO_ASSETS.length, 9); assert.equal(new Set(CATALOG_DEMO_IMAGE_PATHS).size, 9);
    const template = new URL('../template/operations-workspace/worker.mjs', import.meta.url), entry = existsSync(template) ? template : new URL('../src/worker.mjs', import.meta.url), source = readFileSync(entry, 'utf8');
    const code = source.replace(/from '(\.\/[^']+)'/g, (_, specifier) => "from '" + new URL(specifier, new URL('../src/worker.mjs', import.meta.url)).href + "'");
    const { default: standalone } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
    let assetCalls = 0;
    const env = { ASSETS: { async fetch(request) {
      assetCalls++; const pathname = new URL(request.url).pathname; assert.ok(CATALOG_DEMO_IMAGE_PATHS.includes(pathname));
      const bytes = readFileSync(new URL('../public' + pathname, import.meta.url));
      return new Response(request.method === 'HEAD' ? null : bytes, { headers: { 'content-type': 'image/webp' } });
    } } };
    for (const asset of CATALOG_DEMO_ASSETS) {
      assert.match(asset.path, /^\/workspace-assets\/catalog-demo\/[a-z0-9-]+\.webp$/); assert.ok(asset.width <= 320 && asset.height <= 320); assert.ok(asset.bytes < 50000);
      const bytes = readFileSync(new URL('../public' + asset.path, import.meta.url)); assert.equal(bytes.length, asset.bytes); assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256); assert.equal(bytes.toString('ascii', 0, 4), 'RIFF'); assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
      for (const method of ['GET', 'HEAD', 'POST']) { const response = await standalone.fetch(new Request('https://catalogue.synthetic.example' + asset.path, { method }), env, {}); assert.equal(response.status, method === 'POST' ? 404 : 200); if (method === 'GET') assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes); if (method === 'HEAD') assert.equal(await response.text(), ''); }
    }
    const validCalls = assetCalls;
    for (const pathname of ['/workspace-assets/catalog-demo/unknown.webp', '/workspace-assets/catalog-demo/GY-v240-color.webp', '/workspace-assets/catalog-demo/%67y-v240-color.webp', '/workspace-assets/catalog-demo/gy-v240-color.webp/extra', '/workspace-assets/catalog-demo/gy-v240-color.png']) for (const method of ['GET', 'HEAD', 'POST']) assert.equal((await standalone.fetch(new Request('https://catalogue.synthetic.example' + pathname, { method }), env, {})).status, 404);
    assert.equal(assetCalls, validCalls); assert.equal(validCalls, 18);
  });
  await test('all catalogue and session integration requests remained offline', () => assert.deepEqual(attempts, []));
} finally { globalThis.fetch = previousFetch; }
console.log(JSON.stringify({ suite: 'admin-products-local-read-only', passed, failed: failures.length, network_attempts: attempts, catalogue_database_accessed: false, auth_database: 'isolated SQLite', browser_used: false, failures }, null, 2));
if (failures.length) process.exitCode = 1;

function authFixture() {
  const sqlite = new DatabaseSync(':memory:');
  for (const name of ['0001_init', '0002_order_intents', '0003_admin_workspace', '0004_admin_identity', '0005_crm_relation_guards']) sqlite.exec(readFileSync(new URL('../migrations/' + name + '.sql', import.meta.url), 'utf8'));
  const db = { prepare(sql) { return { sql, values: [], bind(...values) { this.values = values; return this; }, async first() { return sqlite.prepare(sql).get(...this.values) || null; }, async all() { return { results: sqlite.prepare(sql).all(...this.values) }; }, async run() { return { meta: { changes: Number(sqlite.prepare(sql).run(...this.values).changes) } }; } }; }, async batch(statements) { sqlite.exec('BEGIN'); try { const result = []; for (const statement of statements) result.push(/^\s*SELECT\b/i.test(statement.sql) ? await statement.all() : await statement.run()); sqlite.exec('COMMIT'); return result; } catch (error) { sqlite.exec('ROLLBACK'); throw error; } } };
  const env = { DB: db, ADMIN_PASSWORD: 'synthetic-local-only', ADMIN_SECRET: 'synthetic-local-only-secret', IP_HASH_SALT: 'synthetic-local-only-salt' }, sessions = new Map();
  return { sqlite, async request(path, { role, method = 'GET', csrf = false, origin = 'https://catalogue.synthetic.example', fetcher, extraEnv = {} } = {}) {
    let session;
    if (role) {
      if (!sessions.has(role)) {
        let user = null;
        if (role !== 'owner') { const now = new Date().toISOString(); user = { id: 'catalog-' + role, email: role + '@synthetic.example', name: 'Synthetic ' + role, role, password_hash: 'synthetic-fingerprint-only', active: 1 }; sqlite.prepare('INSERT INTO admin_users(id,email,name,role,password_hash,active,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?)').run(user.id, user.email, user.name, role, user.password_hash, 1, now, now); }
        sessions.set(role, await createWorkspaceSession(db, env, user));
      }
      session = sessions.get(role);
    }
    const request = new Request('https://catalogue.synthetic.example' + path, { method, headers: { origin, ...(session ? { cookie: SESSION_COOKIE + '=' + session.token } : {}), ...(csrf ? { 'x-csrf-token': session.csrfToken } : {}) } });
    return fetcher ? fetcher(request, { ...env, ...extraEnv }, {}) : handleAdmin(request, { ...env, ...extraEnv }, {}, new URL(request.url));
  }, close() { sqlite.close(); } };
}
