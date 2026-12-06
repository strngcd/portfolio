// Turns the client build into one static HTML file per route, so crawlers,
// link previews, and visitors without JavaScript get the real content. Runs
// after `vite build` (client) and `vite build --ssr` (server entry); see the
// "build" script in package.json.
//
// Output: dist/index.html, dist/work/<slug>.html, dist/404.html,
// dist/sitemap.xml and dist/robots.txt.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const ssrDir = resolve(root, '.ssr');

const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const headBlock = /<!--head:start-->[\s\S]*?<!--head:end-->/;
const rootElement = '<div id="root"></div>';
if (!headBlock.test(template) || !template.includes(rootElement)) {
  throw new Error('index.html is missing the <!--head:start--> … <!--head:end--> block or an empty #root.');
}

const { render, getRouteMeta, prerenderRoutes, site } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
);

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function renderHead(meta) {
  const url = new URL(meta.path, site.url).href;
  const image = new URL(site.ogImage, site.url).href;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    meta.noindex ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

// React puts <link rel="preload"> tags for eager images at the start of its
// output; they belong in <head>, where the browser finds them first.
const leadingLinks = /^(?:<link [^>]*\/?>)+/;

for (const route of prerenderRoutes) {
  const key = route.notFound ? '404' : route.path;
  const rendered = render(route.path);
  const preloads = rendered.match(leadingLinks)?.[0] ?? '';
  const body = rendered.slice(preloads.length);
  const page = template
    .replace(headBlock, `${renderHead(getRouteMeta(route.path))}${preloads ? `\n    ${preloads}` : ''}`)
    .replace(rootElement, `<div id="root" data-route="${key}">${body}</div>`);

  const file = resolve(dist, route.file);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
  console.log(`prerendered ${route.path.padEnd(16)} → dist/${route.file}`);
}

const pages = prerenderRoutes.filter((route) => !route.notFound);
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((route) => `  <url><loc>${new URL(route.path, site.url).href}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n'),
);
writeFileSync(
  resolve(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site.url).href}\n`,
);
console.log('wrote dist/sitemap.xml and dist/robots.txt');

rmSync(ssrDir, { recursive: true, force: true });
