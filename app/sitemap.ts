import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap { return ['', '/aviso-legal', '/privacidad', '/cookies'].map(path => ({ url: `${site.url}${path}/`, changeFrequency: 'monthly', priority: path ? .2 : 1 })); }
