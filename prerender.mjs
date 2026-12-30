import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { render } from './dist/ssr/entry-server.js';

const origin = 'https://divingneptune.com';
const template = readFileSync('dist/client/index.html', 'utf8');
for (const [url, file, canonical] of [['/', 'index.html', true], ['/not-found', '404.html', false]]) {
  const { html, head } = await render(url, origin);
  const extra = canonical && !head.includes('rel="canonical"') ? `<link rel="canonical" href="${origin}/">` : '';
  writeFileSync(`dist/client/${file}`, template.replace('<!--app-head-->', () => extra + head).replace('<!--app-html-->', () => html));
}
rmSync('dist/ssr', { recursive: true });
