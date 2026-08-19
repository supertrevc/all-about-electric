import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { IS_INDEXABLE } from '@/lib/search-visibility.mjs';

export default function sitemap(): MetadataRoute.Sitemap {
  // A sitemap is a direct request to index every URL in it, so a prospect demo
  // publishes an empty one. Restored automatically by SITE_SEARCH_VISIBILITY=
  // public — see src/lib/search-visibility.mjs.
  if (!IS_INDEXABLE) return [];

  const lastModified = new Date();
  const routes = ['', '/services', '/about', '/contact', '/privacy', '/terms'];
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/contact' ? 0.9 : 0.7,
  }));
}
