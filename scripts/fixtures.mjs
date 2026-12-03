import { mkdir, rm, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

await mkdir('generated', { recursive: true });

let seed = 20261203;
function next(max) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return Math.floor((seed / 2 ** 32) * max);
}

const categories = ['Electronics', 'Clothing', 'Home', 'Sports', 'Books'];
const products = Array.from({ length: 5000 }, (_, index) => {
  const number = index + 1;
  const category = categories[index % categories.length];
  return {
    id: `prod-${number}`,
    name: `Product ${number}`,
    category,
    price: 10 + next(990),
    stock: next(100),
    image: {
      src: `fixtures/${category.toLowerCase()}-120.jpg`,
      webpSrcset: `fixtures/${category.toLowerCase()}-120.webp 1x, fixtures/${category.toLowerCase()}-240.webp 2x`,
    },
    description: `${category} catalog item ${number}`,
  };
});

const orders = Array.from({ length: 20000 }, (_, index) => {
  const product = products[next(products.length)];
  const quantity = 1 + next(5);
  return { id: index + 1, product: product.name, quantity, total: quantity * product.price };
});

const productCountByCategory = new Map();
for (const product of products) {
  const count = productCountByCategory.get(product.category) ?? 0;
  productCountByCategory.set(product.category, count + 1);
}
const topCategories = [...productCountByCategory.entries()]
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'en'))
  .slice(0, 5);

// Assign reproducible demo statuses for the dashboard without changing order payloads.
const statusCycle = [
  ...Array(7).fill('Delivered'),
  'Shipped',
  'Pending',
  'Cancelled',
];
const orderCountByStatus = new Map([...new Set(statusCycle)].map(status => [status, 0]));
let deliveredRevenue = 0;
for (const order of orders) {
  const status = statusCycle[(order.id - 1) % statusCycle.length];
  orderCountByStatus.set(status, orderCountByStatus.get(status) + 1);
  if (status === 'Delivered') deliveredRevenue += order.total;
}
const dashboardSummary = {
  productCount: products.length,
  orderCount: orders.length,
  deliveredRevenue,
  topCategories,
  orderStatuses: [...orderCountByStatus.entries()].map(([name, count]) => ({ name, count })),
};

const ordersPerPage = 50;
const orderPageCount = Math.ceil(orders.length / ordersPerPage);
await mkdir('generated/orders-pages', { recursive: true });

await Promise.all(categories.map(category =>
  rm(`generated/${category.toLowerCase()}.bmp`, { force: true })));

await Promise.all([
  writeFile('generated/dashboard-summary.json', JSON.stringify(dashboardSummary)),
  writeFile('generated/products.json', JSON.stringify(products)),
  writeFile('generated/products-preview.json', JSON.stringify({
    total: products.length,
    categories: [...categories].sort(),
    products: products.slice(0, 50),
  })),
  writeFile('generated/orders.json', JSON.stringify(orders)),
  ...Array.from({ length: orderPageCount }, (_, index) =>
    writeFile(`generated/orders-pages/${index + 1}.json`, JSON.stringify({
      total: orders.length,
      pageCount: orderPageCount,
      orders: orders.slice(index * ordersPerPage, (index + 1) * ordersPerPage),
    })),
  ),
  ...categories.map(async (category, index) => {
    const width = 1024;
    const height = 768;
    const pixels = Buffer.alloc(width * height * 3);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const offset = (y * width + x) * 3;
        const stripe = ((x >> 6) + (y >> 6)) % 2;
        pixels[offset] = 180 - index * 26 + stripe * 55;
        pixels[offset + 1] = 50 + index * 36;
        pixels[offset + 2] = 45 + stripe * 110;
      }
    }
    const base = `generated/${category.toLowerCase()}`;
    const source = sharp(pixels, { raw: { width, height, channels: 3 } });
    const encode = size => source.clone().resize(size, size, { fit: 'cover' });
    await Promise.all([
      encode(120).webp({ quality: 80 }).toFile(`${base}-120.webp`),
      encode(240).webp({ quality: 80 }).toFile(`${base}-240.webp`),
      encode(120).jpeg({ quality: 80 }).toFile(`${base}-120.jpg`),
      encode(240).jpeg({ quality: 80 }).toFile(`${base}-240.jpg`),
    ]);
  }),
]);
