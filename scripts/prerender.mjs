import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'vite';
import { approved, id } from './ga4-config.mjs';
import { pages, demos, head, origin } from '../src/seo.js';
import { projects } from '../src/projects.js';

const read = path => readFileSync('dist' + path, 'utf8');
const save = (path, html) => writeFileSync('dist' + path, html);
let measurement = '';
let demoPolicy = "script-src 'unsafe-inline';";
if (approved) {
  if (!/^G-[A-Z0-9]{6,20}$/.test(id || '')) throw Error('Missing or invalid GA4 measurement ID');
  const config = {
    id,origin,framePath:'/am-metrics',
    pages:Object.fromEntries(Object.entries(pages).map(([path,[title]])=>[path,title])),
    demos:Object.fromEntries(Object.entries(demos).map(([path,demo])=>[path,demo.title]))
  };
  Object.assign(config.pages,config.demos);
  const module = readFileSync('src/tracking.js','utf8') + '\nstart(' + JSON.stringify(config) + ');\n';
  const digest = createHash('sha256').update(module).digest('hex').slice(0,16);
  const file = '/assets/measurement-'+digest+'.js';
  // Authorise only these two exact first-party paths. Demos retain default-src 'none'.
  demoPolicy = "script-src 'unsafe-inline' " + origin + file + "; frame-src " + origin + config.framePath + ";";
  save(file,module);
  save(config.framePath+'.html','<!doctype html><html lang="en"><head><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>Analytics</title></head><body></body></html>');
  measurement = '<script type="module" src="'+file+'"></script>';
}
const template = read('/index.html');
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom', optimizeDeps: { noDiscovery: true }
});
try {
  const { render } = await server.ssrLoadModule('/src/render.jsx');
  for (const path of [...Object.keys(pages), '/404']) {
    const content = await render(path);
    if (content.includes('<!--$?-->') || !content.includes('<h1')) throw Error('Incomplete HTML for ' + path);
    const preload = path === '/portfolio'
      ? `<link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/demos/${projects[0].image}-1440.webp">`
      : '';
    const tags = preload + head(path).replace(/<(title|link|meta|script)\b/g, '<$1 data-seo');
    save((path === '/' ? '/index' : path) + '.html', template
      .replace('</head>', () => tags + (path === '/404' ? '' : measurement) + '</head>')
      .replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>'));
  }
} finally {
  await server.close();
}

// Enhance built copies without touching the original terminal scripts.
// Standalone demos permit only data: images. Keep the existing CSP intact.
const icon = readFileSync('dist/favicon.svg').toString('base64');
const demoIcon = '<link rel="icon" type="image/svg+xml" sizes="any" href="data:image/svg+xml;base64,' + icon + '">';
for (const [path, demo] of Object.entries(demos)) {
  const file = '/demos/' + demo.file;
  const html = read(file);
  if (!html.includes('DEMO — SIMULATED DATA') || !html.includes('<title>')) throw Error(file);
  const body = html.replace("script-src 'unsafe-inline';",demoPolicy)
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<title>.*?<\/title>/, () => demoIcon + head(path) + measurement)
    .replace(/<div class="brand">(ORDER FLOW .*?Trading Terminal)<\/div>/,
      '<h1 class="brand" style="margin:0">$1</h1>')
    .replace('<div>VBT Garuda<small>TRADING TERMINAL</small></div>',
      '<h1 style="font:inherit;margin:0">VBT Garuda<small>TRADING TERMINAL</small></h1>');
  const summary = '<div role="region" aria-label="About this demonstration" style="position:static;display:block;width:100%;height:auto;padding:16px;box-sizing:border-box;background:#131722;color:#e2e8f0;font:14px/1.6 system-ui;text-align:center">' +
    '<strong>' + demo.title + '</strong> · ' + demo.description +
    ' <a style="color:#93c5fd;text-decoration:underline" href="/portfolio">Browse all software demos</a></div>';
  const settings = measurement ? ' <button type="button" style="display:none" data-analytics-settings>Analytics settings</button>' : '';
  save(file, body.replace('</body>', () => summary.replace('</div>',settings+'</div>') + '</body>'));
  readFileSync('dist/demos/' + demo.image + '.png');
  readFileSync('dist/demos/' + demo.image + '-1440.webp');
}
const urls = [...Object.keys(pages), ...Object.keys(demos)];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(path => '  <url><loc>' + origin + path + '</loc></url>').join('\n') + '\n</urlset>\n';
if (read('/sitemap.xml').replaceAll('\r', '') !== sitemap) throw Error('Update public/sitemap.xml to match canonical routes.');
save('/llms.txt', '# AlgoMarketplace.in\n\n> Custom trading software development. Public demonstrations use simulated data only.\n\n## Services and customer information\n\n' +
  Object.entries(pages).map(([path,[name]]) => '- [' + name + '](' + origin + path + ')').join('\n') +
  '\n\n## Simulated interfaces\n\n' + Object.entries(demos).map(([path,item]) => '- [' + item.title + '](' + origin + path + ')').join('\n') + '\n');
