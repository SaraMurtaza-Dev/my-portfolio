import type { Metadata, Viewport } from 'next';
import { Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { portfolioData } from '@/data/portfolio';
import CookieConsent from '@/components/CookieConsent';
import Analytics from '@/components/Analytics';
import { getRootPageSchemas } from '@/lib/structured-data';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const BASE_URL = portfolioData.profile.websiteUrl || 'https://saramurtaza.dev';

export const viewport: Viewport = {
  themeColor: '#F9FAF4',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    template: `%s | ${portfolioData.profile.name}`,
  },
  description: `${portfolioData.profile.name} is an ${portfolioData.profile.role} based in ${portfolioData.profile.location}, specializing in ${portfolioData.profile.specialty.toLowerCase()}. Building intelligent autonomous agents, RAG knowledge engines, and production AI applications with Python, FastAPI, LangGraph, and Next.js.`,
  alternates: {
    canonical: '/',
    languages: { 'en-US': '/' },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/icon.svg' }],
  },
  manifest: '/manifest.webmanifest',
  keywords: [
    // Core identity
    'Sara Murtaza',
    'AI Developer',
    'AI Engineer',
    // Specialties
    'Agentic AI Applications',
    'Autonomous AI Agents',
    'Multi-Agent Systems',
    'AI Agent Development',
    // RAG
    'Retrieval-Augmented Generation',
    'RAG Pipeline',
    'Vector Search',
    'pgvector',
    // Frameworks
    'LangChain',
    'LangGraph',
    'OpenAI Agents SDK',
    'OpenAI API',
    'Gemini API',
    // Stack
    'FastAPI',
    'Next.js',
    'Python',
    'TypeScript',
    'PostgreSQL',
    'Docker',
    // Broader
    'Full-Stack AI Developer',
    'Generative AI',
    'Prompt Engineering',
    'AI Consulting',
    'Freelance AI Developer',
    'Pakistan AI Developer',
    'Islamabad Developer',
  ],
  authors: [{ name: portfolioData.profile.name, url: BASE_URL }],
  creator: portfolioData.profile.name,
  publisher: portfolioData.profile.name,
  category: 'Technology',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description: `AI Developer building autonomous agents, RAG knowledge engines, and production full-stack AI applications. Available for freelance AI consulting.`,
    siteName: `${portfolioData.profile.name} Portfolio`,
    images: [
      {
        url: '/portrait.jpg',
        width: 800,
        height: 1000,
        alt: `${portfolioData.profile.name} — ${portfolioData.profile.role} based in Islamabad, Pakistan`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description: `Building AI agents, RAG pipelines, and production AI applications. Available for freelance consulting.`,
    images: [{ url: '/portrait.jpg', alt: `${portfolioData.profile.name} — AI Developer` }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Geographic metadata for local/regional SEO
  other: {
    'geo.region': 'PK-IS',
    'geo.placename': 'Islamabad, Pakistan',
    'geo.position': '33.6844;73.0479',
    'ICBM': '33.6844, 73.0479',
  },
};

// Render JSON-LD schemas as a script tag
function StructuredData() {
  const schemas = getRootPageSchemas();
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
        {/* Structured Data */}
        <StructuredData />
      </head>
      <body className="min-h-screen bg-[#F9FAF4] text-[#18181B] font-sans antialiased selection:bg-[#F9A66C] selection:text-[#18181B]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
