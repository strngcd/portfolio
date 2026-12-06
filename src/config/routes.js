import { projects } from '../data/projects';
import { homeMeta, site } from './site';

// Every route that exists. scripts/prerender.js builds one HTML file per entry,
// and the client uses the same list to decide whether it can hydrate the HTML
// it was served (see main.jsx).
const caseStudyRoutes = projects
  .filter((project) => project.caseStudy)
  .map((project) => ({ path: `/work/${project.slug}`, file: `work/${project.slug}.html` }));

export const prerenderRoutes = [
  { path: '/', file: 'index.html' },
  ...caseStudyRoutes,
  // Served by Vercel (and `npm run preview`) with a 404 status for any unknown path.
  { path: '/404', file: '404.html', notFound: true },
];

function normalize(pathname) {
  return pathname.replace(/\/+$/, '') || '/';
}

// The key of the prerendered page that matches a pathname: the path itself
// for a known route, otherwise '404'.
export function routeKey(pathname) {
  const path = normalize(pathname);
  return prerenderRoutes.some((route) => !route.notFound && route.path === path) ? path : '404';
}

export function getRouteMeta(pathname) {
  const path = normalize(pathname);

  if (path === '/') return { ...homeMeta, path: '/' };

  const slug = path.match(/^\/work\/([^/]+)$/)?.[1];
  const project = slug && projects.find((p) => p.slug === slug && p.caseStudy);
  if (project) {
    return {
      title: `${project.name} case study · ${site.name}`,
      description: project.summary,
      path,
    };
  }

  return {
    title: `Page not found · ${site.name}`,
    description: 'This page does not exist.',
    path,
    noindex: true,
  };
}
