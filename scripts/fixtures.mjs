import { mkdir, writeFile } from 'node:fs/promises';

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
    image: `fixtures/${category.toLowerCase()}.bmp`,
    description: `${category} catalog item ${number}`,
  };
});

const orders = Array.from({ length: 20000 }, (_, index) => {
  const product = products[next(products.length)];
  const quantity = 1 + next(5);
  return { id: index + 1, product: product.name, quantity, total: quantity * product.price };
});

await Promise.all([
  writeFile('generated/products.json', JSON.stringify(products)),
  writeFile('generated/orders.json', JSON.stringify(orders)),
  ...categories.map(async (category, index) => {
    // Uncompressed artwork is deliberate. Cards display it at 120 by 120.
    const width = 1024;
    const height = 768;
    const bitmap = Buffer.alloc(54 + width * height * 3);
    bitmap.write('BM');
    bitmap.writeUInt32LE(bitmap.length, 2);
    bitmap.writeUInt32LE(54, 10);
    bitmap.writeUInt32LE(40, 14);
    bitmap.writeInt32LE(width, 18);
    bitmap.writeInt32LE(height, 22);
    bitmap.writeUInt16LE(1, 26);
    bitmap.writeUInt16LE(24, 28);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const offset = 54 + (y * width + x) * 3;
        const stripe = ((x >> 6) + (y >> 6)) % 2;
        bitmap[offset] = 45 + stripe * 110;
        bitmap[offset + 1] = 50 + index * 36;
        bitmap[offset + 2] = 180 - index * 26 + stripe * 55;
      }
    }
    await writeFile(`generated/${category.toLowerCase()}.bmp`, bitmap);
  }),
]);
