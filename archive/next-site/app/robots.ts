import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', allow: ['/', '/es/', '/en/'], disallow: ['/es/gracias/', '/en/gracias/'] }, sitemap: `${site.url}/sitemap.xml` }; }
