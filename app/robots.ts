import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'], // Protect your admin routes from Google
    },
    sitemap: 'https://www.jansevahelp.com/sitemap.xml',
  };
}