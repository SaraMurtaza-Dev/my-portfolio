import { MetadataRoute } from 'next';
import { portfolioData } from '@/data/portfolio';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    short_name: portfolioData.profile.name,
    description: `Portfolio of ${portfolioData.profile.name}, specializing in agentic AI architectures and production web applications.`,
    start_url: '/',
    display: 'standalone',
    background_color: '#F9FAF4',
    theme_color: '#4A6163',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
