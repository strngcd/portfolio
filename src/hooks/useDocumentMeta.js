import { useEffect } from 'react';
import { site } from '../config/site';

function setTag(selector, create, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!value) {
    element?.remove();
    return;
  }
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

const meta = (key, name) => () => {
  const element = document.createElement('meta');
  element.setAttribute(key, name);
  return element;
};

const link = (rel) => () => {
  const element = document.createElement('link');
  element.rel = rel;
  return element;
};

// Keeps title, description, canonical URL and Open Graph tags in step with the
// route during client-side navigation. The prerendered HTML already carries
// the same tags (scripts/prerender.js) for crawlers.
export function useDocumentMeta({ title, description, path = '/', noindex = false }) {
  useEffect(() => {
    const url = noindex ? '' : new URL(path, site.url).href;
    document.title = title;
    setTag('meta[name="description"]', meta('name', 'description'), 'content', description);
    setTag('link[rel="canonical"]', link('canonical'), 'href', url);
    setTag('meta[name="robots"]', meta('name', 'robots'), 'content', noindex ? 'noindex' : '');
    setTag('meta[property="og:title"]', meta('property', 'og:title'), 'content', title);
    setTag('meta[property="og:description"]', meta('property', 'og:description'), 'content', description);
    setTag('meta[property="og:url"]', meta('property', 'og:url'), 'content', url);
    setTag('meta[name="twitter:title"]', meta('name', 'twitter:title'), 'content', title);
    setTag('meta[name="twitter:description"]', meta('name', 'twitter:description'), 'content', description);
  }, [title, description, path, noindex]);
}
