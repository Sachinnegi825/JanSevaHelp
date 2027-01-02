import { MetadataRoute } from 'next';
import { getAllServices } from '@/app/actions/serviceActions';
import { IService } from '@/lib/types';

export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.jansevahelp.com'; // Change to your actual domain when deploying
  
  // Fetch all live items from MongoDB
  const allItems = await getAllServices();

  // Automatically sort URLs into /schemes or /services based on their database type
  const dynamicUrls = allItems.flatMap((item: IService) => {
    const folderPath = item.type === 'scheme' ? 'schemes' : 'services';
    const baseEntry = {
      url: `${baseUrl}/${folderPath}/${item.slug}`,
      lastModified: new Date(item.lastUpdated || Date.now()),
      changeFrequency: 'weekly' as const,
      priority: item.type === 'scheme' ? 0.9 : 0.8,
    };

    if (item.hi?.name) {
      return [
        baseEntry,
        {
          ...baseEntry,
          url: `${baseUrl}/hi/${folderPath}/${item.slug}`,
          priority: item.type === 'scheme' ? 0.85 : 0.75,
        },
      ];
    }

    return [baseEntry];
  });

  // Add your main static routes
  return[
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/hi`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/schemes`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/check-eligibility`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...dynamicUrls,
  ];
}