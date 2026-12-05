import { useEffect } from 'react';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, PAGE_META, buildSchemaForPath } from '../seo/seoData';

function upsert(selector, create, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

const meta = (key, value, attr = 'name') =>
  upsert(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  }, { content: value || '' });

/**
 * Sets title, description, canonical, robots, Open Graph and JSON-LD for the page.
 * Pass `path` to pull defaults from seoData; explicit props override them.
 * The build-time prerender writes the same tags into static HTML for crawlers.
 */
export default function Seo({ path, title, description, image, noindex = false, schema }) {
  const defaults = (path && PAGE_META[path]) || {};
  const finalTitle = title || defaults.title || SITE_NAME;
  const finalDesc = description || defaults.description || '';
  const url = path ? `${SITE_URL}${path}` : `${SITE_URL}${window.location.pathname}`;
  const img = `${SITE_URL}${image || DEFAULT_OG_IMAGE}`;

  useEffect(() => {
    document.title = finalTitle;
    meta('description', finalDesc);
    meta('robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsert('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    }, { href: url });
    meta('og:type', 'website', 'property');
    meta('og:site_name', SITE_NAME, 'property');
    meta('og:title', finalTitle, 'property');
    meta('og:description', finalDesc, 'property');
    meta('og:url', url, 'property');
    meta('og:image', img, 'property');
    meta('og:locale', 'en_CA', 'property');
    meta('twitter:card', 'summary_large_image');

    const ld = schema || (path ? buildSchemaForPath(path) : null);
    let tag = document.head.querySelector('script[data-seo-ld]');
    if (ld) {
      if (!tag) {
        tag = document.createElement('script');
        tag.type = 'application/ld+json';
        tag.setAttribute('data-seo-ld', '');
        document.head.appendChild(tag);
      }
      tag.textContent = JSON.stringify(ld);
    } else if (tag) {
      tag.remove();
    }
  }, [finalTitle, finalDesc, url, img, noindex, schema, path]);

  return null;
}
