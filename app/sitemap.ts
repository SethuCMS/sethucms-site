import type { MetadataRoute } from 'next';
import { allDocs } from '@/lib/docs';
import { SITE_URL } from '@/lib/site';

/** Every public page: the fixed pages and one entry per guide. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = ['', '/docs', '/packages', '/demos', '/open-source', '/terms', '/privacy'].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
  const guides = (await allDocs()).map((doc) => ({
    url: `${SITE_URL}/docs/${doc.slug}`,
  }));
  return [...fixed, ...guides];
}
