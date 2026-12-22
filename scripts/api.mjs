import { DatabaseSync } from 'node:sqlite';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { makeTextRepresentations, sendText } from './http-compression.mjs';

const pageSize = 50;
const analyticsLimit = 10000;
const cacheControl = 'public, no-cache';

// Seed from the canonical deterministic records once. Derived fixture JSON
// is used only by the static comparison mode.
async function openCatalog(directory) {
  const read = async file => JSON.parse(await readFile(join(directory, file), 'utf8'));
  const [products, orders] = await Promise.all([read('products.json'), read('orders.json')]);
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(`
      CREATE TABLE products (
        ordinal INTEGER PRIMARY KEY, id TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
        category TEXT NOT NULL, price INTEGER NOT NULL, stock INTEGER NOT NULL,
        image TEXT NOT NULL, description TEXT NOT NULL,
        name_search TEXT NOT NULL, category_search TEXT NOT NULL, description_search TEXT NOT NULL
      );
      CREATE TABLE orders (
        id INTEGER PRIMARY KEY, product TEXT NOT NULL, quantity INTEGER NOT NULL,
        total INTEGER NOT NULL
      );
      CREATE INDEX products_category ON products(category);
      BEGIN;
    `);
    const productInsert = db.prepare('INSERT INTO products VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    const orderInsert = db.prepare('INSERT INTO orders VALUES (?, ?, ?, ?)');
    products.forEach((product, index) => {
      productInsert.run(index + 1, product.id, product.name, product.category, product.price,
        product.stock, JSON.stringify(product.image), product.description,
        product.name.toLowerCase(), product.category.toLowerCase(), product.description.toLowerCase());
    });
    for (const order of orders) orderInsert.run(order.id, order.product, order.quantity, order.total);
    db.exec('COMMIT');
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}

function createQueries(db) {
  const products = db.prepare('SELECT id, name, category, price, stock, image, description FROM products ORDER BY ordinal LIMIT ? OFFSET ?');
  const filterClause = `WHERE (? = 'all' OR category = ?)
    AND (instr(name_search, ?) > 0 OR instr(category_search, ?) > 0 OR instr(description_search, ?) > 0)`;
  const filteredProducts = db.prepare(`
    SELECT id, name, category, price, stock, image, description FROM products
    ${filterClause} ORDER BY ordinal LIMIT ? OFFSET ?
  `);
  const filteredCount = db.prepare(`SELECT COUNT(*) AS count FROM products ${filterClause}`);
  const categories = db.prepare('SELECT DISTINCT category FROM products ORDER BY category');
  const productCount = db.prepare('SELECT COUNT(*) AS count FROM products');
  const orderCount = db.prepare('SELECT COUNT(*) AS count FROM orders');
  const orderPage = db.prepare('SELECT id, product, quantity, total FROM orders ORDER BY id LIMIT ? OFFSET ?');
  const totals = db.prepare('SELECT total FROM orders ORDER BY id LIMIT ?');
  const categoryCounts = db.prepare('SELECT category AS name, COUNT(*) AS count FROM products GROUP BY category ORDER BY count DESC, name LIMIT 5');
  const orderSummary = db.prepare('SELECT COUNT(*) AS count, COALESCE(SUM(total), 0) AS value FROM orders');

  const decodeProducts = rows => rows.map(row => ({ ...row, image: JSON.parse(row.image) }));
  const selectProducts = (limit, offset = 0) => decodeProducts(products.all(limit, offset));
  const filterArguments = filters => [filters.category, filters.category, filters.query, filters.query, filters.query];
  const selectFiltered = (filters, limit, offset = 0) =>
    decodeProducts(filteredProducts.all(...filterArguments(filters), limit, offset));
  return {
    preview: () => ({
      total: productCount.get().count,
      categories: categories.all().map(row => row.category),
      products: selectProducts(pageSize),
    }),
    products: filters => filters
      ? selectFiltered(filters, -1)
      : selectProducts(-1),
    productPage: ({ filters, page }) => {
      const isFiltering = filters.query !== '' || filters.category !== 'all';
      const total = isFiltering ? filteredCount.get(...filterArguments(filters)).count : productCount.get().count;
      const offset = (page - 1) * pageSize;
      if (page > 1 && offset >= total) return undefined;
      const products = isFiltering ? selectFiltered(filters, pageSize, offset) : selectProducts(pageSize, offset);
      return { total, page, pageSize, products };
    },
    orders: page => {
      const total = orderCount.get().count;
      const pageCount = Math.ceil(total / pageSize);
      if (page > pageCount && !(page === 1 && total === 0)) return undefined;
      return { total, pageCount, orders: orderPage.all(pageSize, (page - 1) * pageSize) };
    },
    analytics: () => totals.all(analyticsLimit).map(row => row.total),
    dashboard: () => {
      const { count, value } = orderSummary.get();
      return {
        productCount: productCount.get().count,
        orderCount: count,
        totalOrderValue: value,
        averageOrderValue: count ? value / count : 0,
        topCategories: categoryCounts.all(),
      };
    },
  };
}

const routes = new Map([
  ['/api/v1/products/preview', { query: 'preview', fixture: 'products-preview.json' }],
  ['/api/v1/products', { query: 'products', fixture: 'products.json' }],
  ['/api/v1/products/pages', { query: 'productPage', fixture: 'products.json' }],
  ['/api/v1/orders', { query: 'orders' }],
  ['/api/v1/analytics/order-totals', { query: 'analytics', fixture: 'analytics-order-totals.json' }],
  ['/api/v1/dashboard/summary', { query: 'dashboard', fixture: 'dashboard-summary.json' }],
]);

function errorResponse(request, response, status, message) {
  const body = JSON.stringify({ error: message });
  response.writeHead(status, {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
  }).end(request.method === 'HEAD' ? undefined : body);
}

export async function createApi({ directory, dataSource = 'api', lookupFixture, compression = 'auto', observeProductSearch }) {
  if (!['api', 'fixtures'].includes(dataSource)) throw new Error('Invalid data source');
  if (dataSource === 'fixtures' && !lookupFixture) throw new Error('Fixture lookup is required');
  const db = dataSource === 'api' ? await openCatalog(directory) : undefined;
  const queries = db ? createQueries(db) : undefined;

  async function handle(request, response) {
    const url = new URL(request.url, 'http://localhost');
    if (!url.pathname.startsWith('/api/') && url.pathname !== '/api') return false;
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD');
      errorResponse(request, response, 405, 'Method not allowed');
      return true;
    }
    const route = routes.get(url.pathname);
    if (!route) {
      errorResponse(request, response, 404, 'Unknown API endpoint');
      return true;
    }

    let page;
    let filters;
    if (route.query === 'orders') {
      const values = url.searchParams.getAll('page');
      const value = values[0] ?? '1';
      page = Number(value);
      if (values.length > 1 || !/^[1-9]\d*$/.test(value) ||
          !Number.isSafeInteger(page) || !Number.isSafeInteger((page - 1) * pageSize) ||
          [...url.searchParams.keys()].some(key => key !== 'page')) {
        errorResponse(request, response, 400, 'Invalid page');
        return true;
      }
    } else if ((route.query === 'products' && url.search) || route.query === 'productPage') {
      const paged = route.query === 'productPage';
      if (paged) {
        const values = url.searchParams.getAll('page');
        const value = values[0] ?? '1';
        page = Number(value);
        if (values.length > 1 || !/^[1-9]\d*$/.test(value) ||
            !Number.isSafeInteger(page) || !Number.isSafeInteger((page - 1) * pageSize)) {
          errorResponse(request, response, 400, 'Invalid page');
          return true;
        }
      }
      const query = url.searchParams.getAll('q');
      const category = url.searchParams.getAll('category');
      if (query.length > 1 || category.length > 1 ||
          [...url.searchParams.keys()].some(key => key !== 'q' && key !== 'category' && !(paged && key === 'page')) ||
          category[0] === '') {
        errorResponse(request, response, 400, 'Invalid product filters');
        return true;
      }
      filters = { query: (query[0] ?? '').trim().toLowerCase(), category: category[0] ?? 'all' };
    } else if (url.search) {
      errorResponse(request, response, 400, 'Unexpected query parameters');
      return true;
    }

    const started = performance.now();
    let text;
    let queryMs;
    let encodeMs;
    if (queries) {
      const parameters = route.query === 'productPage' ? { filters, page } : route.query === 'products' ? filters : page;
      const result = queries[route.query](parameters);
      queryMs = performance.now() - started;
      if (result === undefined) {
        errorResponse(request, response, 404, 'Page not found');
        return true;
      }
      const encodingStarted = performance.now();
      text = await makeTextRepresentations(Buffer.from(JSON.stringify(result)));
      encodeMs = performance.now() - encodingStarted;
      const actionId = request.headers['x-search-benchmark-action'];
      if (observeProductSearch && filters && typeof actionId === 'string') {
        observeProductSearch({ actionId, ...filters, queryMs, encodeMs, matches: Array.isArray(result) ? result.length : result.total });
      }
    } else {
      const file = route.fixture ?? `orders-pages/${page}.json`;
      text = await lookupFixture('/fixtures/' + file);
      if (text && filters) {
        const products = JSON.parse(text.representations.get('identity').body);
        const matches = products.filter(product =>
          (filters.category === 'all' || product.category === filters.category) &&
          [product.name, product.category, product.description].some(value =>
            value.toLowerCase().includes(filters.query)));
        if (route.query === 'productPage') {
          const offset = (page - 1) * pageSize;
          if (page > 1 && offset >= matches.length) {
            errorResponse(request, response, 404, 'Page not found');
            return true;
          }
          text = await makeTextRepresentations(Buffer.from(JSON.stringify({
            total: matches.length, page, pageSize, products: matches.slice(offset, offset + pageSize),
          })));
        } else {
          text = await makeTextRepresentations(Buffer.from(JSON.stringify(matches)));
        }
      }
      if (!text) {
        errorResponse(request, response, 404, 'Page not found');
        return true;
      }
    }
    const timings = [`data;dur=${(performance.now() - started).toFixed(2)}`];
    if (queryMs !== undefined) timings.push(`sql;dur=${queryMs.toFixed(2)}`, `encode;dur=${encodeMs.toFixed(2)}`);
    response.setHeader('Server-Timing', timings.join(', '));
    response.setHeader('X-Data-Source', dataSource);
    sendText(request, response, text, { compression, cacheControl });
    return true;
  }

  return { handle, close: () => db?.close() };
}
