export type Route =
  | { view: 'home'; section?: string }
  | { view: 'blog' }
  | { view: 'post'; slug: string };

const SECTIONS = ['about', 'research', 'publications', 'engagements', 'contact'];

export function routeFromHash(): Route {
  const hash = window.location.hash;
  if (hash === '#/blog') return { view: 'blog' };
  if (hash.startsWith('#/blog/')) {
    const slug = decodeURIComponent(hash.slice('#/blog/'.length));
    return slug ? { view: 'post', slug } : { view: 'blog' };
  }
  if (hash.startsWith('#')) {
    const id = hash.slice(1);
    if (SECTIONS.includes(id)) return { view: 'home', section: id };
  }
  return { view: 'home' };
}

export function routeToHash(route: Route): string {
  if (route.view === 'blog') return '#/blog';
  if (route.view === 'post') return `#/blog/${route.slug}`;
  return route.section ? `#${route.section}` : '';
}
