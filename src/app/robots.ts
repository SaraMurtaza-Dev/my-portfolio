import { MetadataRoute } from 'next';
import { portfolioData } from '@/data/portfolio';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = portfolioData.profile.websiteUrl || 'https://saramurtaza.dev';

  return {
    rules: [
      // Default: allow all legitimate bots
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      // Explicitly allow major AI crawlers for GEO (Generative Engine Optimization)
      // This ensures content is indexed by AI-powered search surfaces
      {
        userAgent: 'GPTBot',
        allow: '/',
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
      },
      {
        userAgent: 'Applebot-Extended',
        allow: '/',
      },
      {
        userAgent: 'Bytespider',
        allow: '/',
      },
      {
        userAgent: 'cohere-ai',
        allow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
