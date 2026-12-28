/**
 * Structured Data (JSON-LD) helpers
 *
 * Generates Schema.org JSON-LD objects for:
 *  - Person (Google Knowledge Panel + AI citations)
 *  - WebSite (Sitelinks Search Box)
 *  - FAQPage (Google People Also Ask + AI overviews)
 *  - ItemList (projects list for rich results)
 *
 * Usage: import and render via <script type="application/ld+json"> in layout or page.
 */

import { portfolioData } from '@/data/portfolio';

const BASE_URL = portfolioData.profile.websiteUrl || 'https://saramurtaza.dev';

// ── Person Schema ──────────────────────────────────────────────────────────────
export function getPersonSchema() {
  const { profile } = portfolioData;

  const sameAs: string[] = [];
  if (profile.github) sameAs.push(profile.github);
  if (profile.linkedin) sameAs.push(profile.linkedin);
  sameAs.push(BASE_URL);

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: profile.name,
    url: BASE_URL,
    image: `${BASE_URL}/portrait.jpg`,
    jobTitle: profile.role,
    description: `${profile.role} specializing in ${profile.specialty}. Building autonomous AI agents, RAG pipelines, and production full-stack applications.`,
    email: `mailto:${profile.email}`,
    ...(profile.location && { address: { '@type': 'PostalAddress', addressLocality: profile.location } }),
    sameAs,
    knowsAbout: [
      'Artificial Intelligence',
      'Autonomous AI Agents',
      'Retrieval-Augmented Generation',
      'LangChain',
      'LangGraph',
      'OpenAI API',
      'FastAPI',
      'Next.js',
      'Python',
      'TypeScript',
      'Vector Databases',
      'Prompt Engineering',
      'Full-Stack Web Development',
    ],
    ...(profile.availability?.status === 'available' && {
      availableFor: 'Freelance AI consulting, agentic application development, and AI engineering contracts',
    }),
    worksFor: {
      '@type': 'Organization',
      name: 'FISTA Solutions',
    },
  };
}

// ── WebSite Schema (enables Sitelinks Search Box in Google) ────────────────────
export function getWebSiteSchema() {
  const { profile } = portfolioData;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: BASE_URL,
    name: `${profile.name} — ${profile.role}`,
    description: `Portfolio of ${profile.name}, an ${profile.role} specializing in agentic AI applications and full-stack web development.`,
    author: { '@id': `${BASE_URL}/#person` },
    inLanguage: 'en-US',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// ── FAQPage Schema ─────────────────────────────────────────────────────────────
export function getFAQSchema(
  items: { question: string; answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

// ── ItemList Schema (Projects) ─────────────────────────────────────────────────
export function getProjectsListSchema() {
  const featuredProjects = portfolioData.projects.filter((p) => p.isFeatured);

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${portfolioData.profile.name}'s AI Projects`,
    description: 'Featured AI development projects including autonomous agents, RAG systems, and full-stack applications.',
    url: BASE_URL,
    numberOfItems: featuredProjects.length,
    itemListElement: featuredProjects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      description: project.summary,
      url: `${BASE_URL}/projects/${project.slug}`,
    })),
  };
}

// ── Combined root page schemas array ──────────────────────────────────────────
export function getRootPageSchemas() {
  return [getPersonSchema(), getWebSiteSchema(), getProjectsListSchema()];
}
