// Post-build SEO step (runs after `vite build`):
//  1. Writes dist/<route>/index.html for every public route with its own title,
//     description, canonical, Open Graph, JSON-LD and readable static content
//     (H1, intro, FAQs, links) inside #root so crawlers get real HTML.
//     React replaces that static content as soon as the app loads.
//  2. Fetches published blog posts (read-only GET) and does the same for /blog/:slug.
//  3. Writes dist/sitemap.xml and dist/robots.txt.
// It never writes to the API or database. If the API is unreachable, blog posts
// are simply skipped and the build still succeeds.

import { readFile, writeFile, mkdir, copyFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// Load the shared SEO data (copied to .mjs so Node treats it as ESM on any version).
const tmp = path.join(root, 'scripts', '.seoData.tmp.mjs');
await copyFile(path.join(root, 'src', 'seo', 'seoData.js'), tmp);
const seo = await import(pathToFileURL(tmp).href);
await rm(tmp, { force: true });
const { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, PAGE_META, PUBLIC_ROUTES, CITY_PAGES, CATEGORY_PAGES, buildSchemaForPath } = seo;

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripHtml = (s = '') => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const today = new Date().toISOString().slice(0, 10);

// Read VITE_API_URL from .env files when it is not already in the environment.
for (const f of ['.env.production.local', '.env.local', '.env.production', '.env']) {
  try {
    for (const line of (await readFile(path.join(root, f), 'utf8')).split(String.fromCharCode(10)).map((l) => l.trim())) {
      const m = line.match(/^\s*(VITE_API_URL|SEO_API_URL)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
  } catch { /* file not present */ }
}

// Keep a clean copy of the built SPA shell. Rewrites (admin, uncached blog posts)
// point at /app.html so they never inherit the homepage's canonical/meta.
const shellPath = path.join(dist, 'app.html');
let template;
try { template = await readFile(shellPath, 'utf8'); } catch {
  template = await readFile(path.join(dist, 'index.html'), 'utf8');
  await writeFile(shellPath, template, 'utf8');
}

function headTags({ title, description, url, image, schema, noindex }) {
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:locale" content="en_CA" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    schema ? `<script type="application/ld+json" data-seo-ld>${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>` : '',
  ].filter(Boolean).join('\n    ');
}

const navLinks = () => {
  const links = [
    ['/', 'Home'], ['/shop', 'Shop'], ['/pricing', 'Pricing'], ['/services', 'Services'], ['/faq', 'FAQ'], ['/blog', 'Blog'], ['/contact', 'Contact'],
    ...CITY_PAGES.map((c) => [c.path, `Alcohol delivery ${c.label}`]),
    ...CATEGORY_PAGES.map((c) => [c.path, c.label]),
  ];
  return `<nav>${links.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join(' | ')}</nav>`;
};

function staticBody({ h1, body, faqs, extra = '' }) {
  const faqHtml = faqs?.length
    ? `<h2>Frequently asked questions</h2>${faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
    : '';
  return `<div class="seo-static">${navLinks()}<main><h1>${esc(h1)}</h1>${body ? `<p>${esc(body)}</p>` : ''}${extra}${faqHtml}<p>19+ valid government photo ID required at delivery. Serving Mississauga, Oakville, Milton and Etobicoke.</p></main></div>`;
}

function render({ title, description, urlPath, image, schema, noindex, h1, body, faqs, extra }) {
  const url = `${SITE_URL}${urlPath}`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '')
    .replace('</head>', `    ${headTags({ title, description, url, image: image || `${SITE_URL}${DEFAULT_OG_IMAGE}`, schema, noindex })}\n  </head>`);
  if (h1) html = html.replace('<div id="root"></div>', `<div id="root">${staticBody({ h1, body, faqs, extra })}</div>`);
  return html;
}

async function writeRoute(urlPath, html) {
  const dir = urlPath === '/' ? dist : path.join(dist, ...urlPath.split('/').filter(Boolean));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html, 'utf8');
}

// ---------- Public routes ----------
for (const route of PUBLIC_ROUTES) {
  const m = PAGE_META[route];
  await writeRoute(route, render({
    title: m.title, description: m.description, urlPath: route,
    schema: buildSchemaForPath(route), h1: m.h1, body: m.body || m.description, faqs: m.faqs,
  }));
}

// ---------- Blog posts (read-only fetch) ----------
let posts = [];
const apiBase = process.env.SEO_API_URL || (process.env.VITE_API_URL?.startsWith('http') ? process.env.VITE_API_URL : '');
if (apiBase) {
  try {
    const res = await fetch(`${apiBase.replace(/\/$/, '')}/blogs`, { signal: AbortSignal.timeout(10000) });
    const json = await res.json();
    posts = Array.isArray(json?.data) ? json.data.filter((p) => p.slug) : [];
  } catch (err) {
    console.warn(`[prerender] Blog posts skipped (API not reachable): ${err.message}`);
  }
} else {
  console.warn('[prerender] No absolute VITE_API_URL / SEO_API_URL set; blog posts skipped.');
}

for (const p of posts) {
  const urlPath = `/blog/${p.slug}`;
  const published = p.publishedAt || p.createdAt;
  const description = p.metaDescription || p.excerpt || stripHtml(p.content).slice(0, 155);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description,
    datePublished: published,
    dateModified: p.updatedAt || published,
    author: { '@type': 'Person', name: p.author || SITE_NAME },
    publisher: { '@id': `${SITE_URL}/#business` },
    ...(p.coverImage ? { image: p.coverImage } : {}),
    mainEntityOfPage: `${SITE_URL}${urlPath}`,
  };
  await writeRoute(urlPath, render({
    title: `${String(p.metaTitle || p.title).replace(/(\s*\|\s*Bottle Route)+\s*$/i, '').trim()} | ${SITE_NAME}`, description, urlPath,
    image: p.coverImage?.startsWith('http') ? p.coverImage : undefined,
    schema, h1: p.title, body: stripHtml(p.content).slice(0, 4000),
  }));
}

// Blog index lists post links in its static HTML too.
if (posts.length) {
  const m = PAGE_META['/blog'];
  const extra = `<h2>Latest guides</h2><ul>${posts.map((p) => `<li><a href="/blog/${esc(p.slug)}">${esc(p.title)}</a></li>`).join('')}</ul>`;
  await writeRoute('/blog', render({ title: m.title, description: m.description, urlPath: '/blog', schema: buildSchemaForPath('/blog'), h1: m.h1, body: m.description, extra }));
}

// ---------- sitemap.xml ----------
const urls = [
  ...PUBLIC_ROUTES.map((r) => ({ loc: `${SITE_URL}${r}`, lastmod: today })),
  ...posts.map((p) => ({ loc: `${SITE_URL}/blog/${p.slug}`, lastmod: String(p.updatedAt || p.publishedAt || p.createdAt || today).slice(0, 10) })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');

// ---------- robots.txt ----------
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, 'utf8');

// ---------- 404 page (noindex) ----------
await writeFile(path.join(dist, '404.html'), render({
  title: `Page Not Found | ${SITE_NAME}`, description: 'This page could not be found.', urlPath: '/404', noindex: true,
}), 'utf8');

console.log(`[prerender] ${PUBLIC_ROUTES.length} pages + ${posts.length} blog posts, sitemap.xml (${urls.length} URLs), robots.txt written.`);
