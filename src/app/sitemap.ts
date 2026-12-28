import { MetadataRoute } from 'next';
import { portfolioData } from '@/data/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioData.profile.websiteUrl || 'https://saramurtaza.dev';
  // Use a stable build date so the sitemap doesn't change on every request
  const buildDate = new Date('2026-09-12');

  const projectUrls = portfolioData.projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: buildDate,
    changeFrequency: 'monthly' as const,
    priority: project.isFeatured ? 0.8 : 0.6,
    alternates: {
      languages: { 'en-US': `${baseUrl}/projects/${project.slug}` },
    },
  }));

  return [
    {
      url: baseUrl,
      lastModified: buildDate,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: { 'en-US': baseUrl },
      },
    },
    ...projectUrls,
    {
      url: `${baseUrl}/privacy`,
      lastModified: buildDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: buildDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];
}
