// Run after npm run build. Checks the output available without a browser or JS.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { demos, origin, pages } from '../src/seo.js';

const read = name => readFileSync('dist/' + name, 'utf8');
const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const paths = [...Object.keys(pages), ...Object.keys(demos)];
assert.deepEqual(urls, paths.map(path => origin + path));
const html = new Map(paths.map(path => [path, read(path === '/' ? 'index.html' : path.slice(1) + '.html')]));
const titles = new Set();
const descriptions = new Set();
const links = new Set();
for (const [path, text] of html) {
  const head = text.split('</head>')[0];
  const one = pattern => {
    const matches = [...head.matchAll(pattern)];
    assert.equal(matches.length, 1, path + ' ' + pattern);
    assert(matches[0][1]);
    return matches[0][1];
  };
  titles.add(one(/<title[^>]*>([^<]+)<\/title>/g));
  descriptions.add(one(/name="description" content="([^"]+)"/g));
  assert.equal(one(/rel="canonical" href="([^"]+)"/g), origin + path);
  assert.equal(one(/property="og:url" content="([^"]+)"/g), origin + path);
  assert.match(one(/name="robots" content="([^"]+)"/g), /^index,follow/);
  assert(existsSync('dist' + new URL(one(/property="og:image" content="([^"]+)"/g)).pathname));
  const schema = JSON.parse(one(/type="application\/ld\+json">([^<]+)<\/script>/g));
  assert.equal(schema['@context'], 'https://schema.org');
  const [org, page] = schema['@graph'];
  assert.equal(org['@type'], 'Organization');
  assert.equal(page.publisher['@id'], org['@id']);
  assert.equal(page.url, origin + path);
  if (path !== '/') {
    const crumbs = page.breadcrumb.itemListElement;
    assert.equal(crumbs.at(-1).item, page.url);
    crumbs.forEach((x, i) => assert(x.position === i + 1 && urls.includes(x.item)));
  }
  const markup = text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  if (demos[path]) {
    assert.match(markup, /DEMO — SIMULATED DATA/);
    const scripts = source => [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
    assert.deepEqual(scripts(text), scripts(readFileSync('public/' + path.slice(1) + '.html', 'utf8')));
  } else {
    assert.equal(markup.match(/<h1\b/g)?.length, 1, path);
    assert(!markup.includes('Loading…'));
  }
  for (const match of markup.matchAll(/<(?:a|img|link)\b[^>]*?(?:href|src)="([^"]+)"/g)) {
    const url = new URL(match[1], origin + path);
    if (url.origin !== origin) continue;
    links.add(url.href);
    assert(html.has(url.pathname) || existsSync('dist' + url.pathname), path + ' links to ' + url);
    if (url.hash) assert(html.get(url.pathname)?.includes('id="' + url.hash.slice(1) + '"'), url.href);
  }
}
assert.equal(titles.size, paths.length);
assert.equal(descriptions.size, paths.length);
assert.match(read('404.html'), /content="noindex"/);
assert.equal(html.get('/portfolio').match(/DEMO — SIMULATED DATA/g)?.length, 8);
console.log('Validated', paths.length, 'pages and', links.size, 'distinct internal destinations.');
