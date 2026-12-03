import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import sirv from 'sirv';

export const buildDirectory = 'dist/angular-performance-showcase';

export async function serve(port = 0) {
  const assets = sirv(`${buildDirectory}/browser`, { single: true, dev: true });
  const server = createServer((request, response) => assets(request, response, () => {
    response.writeHead(404).end('Not found');
  }));
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  return { server, url: `http://127.0.0.1:${server.address().port}` };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { url } = await serve(4300);
  console.log(`Preview listening at ${url}`);
}
