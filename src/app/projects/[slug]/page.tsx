import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { portfolioData } from '@/data/portfolio';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Wrench,
  Layers,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — Case Study | ${portfolioData.profile.name}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      type: 'article',
      url: `${portfolioData.profile.websiteUrl || 'https://saramurtaza.dev'}/projects/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Case Study`,
      description: project.summary,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const { caseStudy } = project;

  return (
    <div className="min-h-screen bg-[#F9FAF4] text-[#18181B] selection:bg-[#F9A66C] selection:text-[#18181B]">
      {/* Sticky Top Header Navigation */}
      <header className="sticky top-0 z-40 bg-[#F9FAF4]/90 backdrop-blur-md border-b border-[#E4E4E7]">
        <div className="content-container py-3.5 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#52525B] hover:text-[#4A6163] transition-colors focus-visible:outline-none"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Featured Work
          </Link>

          <div className="flex items-center gap-3">
            {project.isSample && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F9A66C]/20 text-[#4A6163] border border-[#F9A66C]/40 font-medium">
                Sample Case Study
              </span>
            )}
            <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded bg-[#F9A66C] text-[#18181B]">
              {project.status}
            </span>
          </div>
        </div>
      </header>

      {/* Main Case Study Article */}
      <main id="main-content" tabIndex={-1} className="py-12 sm:py-20 focus-visible:outline-none">
        <article className="content-container max-w-[920px] mx-auto space-y-16">
          {/* 1. Header & Title Block */}
          <header className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4A6163] font-semibold">
                {project.category} · Case Study
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#18181B] leading-[1.1] text-balance">
                {project.title}
              </h1>
              <p className="text-lg sm:text-xl text-[#52525B] leading-relaxed text-pretty">
                {project.tagline}
              </p>
            </div>

            {/* Metadata Bar */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-[#52525B] block font-mono">Role</span>
                <span className="font-semibold text-[#18181B]">{project.role}</span>
              </div>
              <div>
                <span className="text-[#52525B] block font-mono">Status</span>
                <span className="font-semibold text-[#18181B]">{project.status}</span>
              </div>
              <div>
                <span className="text-[#52525B] block font-mono">Stack</span>
                <span className="font-semibold text-[#18181B] truncate block">
                  {project.technologies.slice(0, 3).join(', ')}
                </span>
              </div>
              <div>
                <span className="text-[#52525B] block font-mono">Links</span>
                <div className="flex items-center gap-2 pt-0.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4A6163] font-medium hover:underline inline-flex items-center gap-1"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4A6163] font-medium hover:underline inline-flex items-center gap-1 ml-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Demo
                    </a>
                  )}
                  {!project.githubUrl && !project.liveUrl && (
                    <span className="text-[#52525B]">Proprietary</span>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* 2. Overview & Users */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#18181B]">
              Project Overview & Intended Users
            </h2>
            <div className="prose-max space-y-4 text-base text-[#52525B] leading-relaxed">
              <p>{caseStudy.overview}</p>
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7]">
                <span className="text-xs font-mono font-semibold text-[#18181B] block mb-1">
                  Target Audience:
                </span>
                <p className="text-sm text-[#52525B]">{caseStudy.intendedUsers}</p>
              </div>
            </div>
          </section>

          {/* 3. The Problem & Constraints */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#18181B]">
              The Problem & Constraints
            </h2>
            <p className="prose-max text-base text-[#52525B] leading-relaxed">
              {caseStudy.problem}
            </p>
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#52525B] font-semibold">
                Technical Constraints
              </h3>
              <ul className="space-y-2 text-sm text-[#52525B] list-disc list-outside ml-5">
                {caseStudy.constraints.map((constraint, i) => (
                  <li key={i}>{constraint}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. Responsibilities & Team Context */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#18181B]">
              Responsibilities & Contributions
            </h2>
            <ul className="space-y-2.5 text-sm text-[#52525B] list-disc list-outside ml-5">
              {caseStudy.responsibilities.map((resp, i) => (
                <li key={i}>{resp}</li>
              ))}
            </ul>
          </section>

          {/* 5. Solution & Architecture */}
          <section className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-[#18181B]">
                Solution & Technology Choices
              </h2>
              <p className="prose-max text-base text-[#52525B] leading-relaxed">
                {caseStudy.solutionRationale}
              </p>
            </div>

            {/* Architecture Card */}
            <div className="surface-card p-6 sm:p-8 border border-[#E4E4E7] bg-[#FFFFFF] space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E4E4E7]">
                <Layers className="w-4 h-4 text-[#4A6163]" />
                <h3 className="text-base font-bold text-[#18181B]">
                  System Architecture Breakdown
                </h3>
              </div>
              <p className="text-sm text-[#52525B]">
                {caseStudy.architecture.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {caseStudy.architecture.components.map((comp) => (
                  <div
                    key={comp.name}
                    className="p-4 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] space-y-1.5"
                  >
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A6163] font-medium">
                      {comp.role}
                    </span>
                    <h4 className="text-sm font-bold text-[#18181B]">{comp.name}</h4>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      {comp.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. AI Implementation Details */}
          {caseStudy.aiImplementation && (
            <section className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-[#18181B]">
                  AI & Agent Implementation Specification
                </h2>
                <p className="text-sm text-[#52525B]">
                  Detailed breakdown of model roles, tool calling protocols, orchestration pipelines, and guardrail controls.
                </p>
              </div>

              <div className="surface-card p-6 sm:p-8 border border-[#E4E4E7] bg-[#FFFFFF] space-y-6">
                {/* Model Role */}
                <div className="space-y-1">
                  <span className="text-xs font-mono font-semibold text-[#4A6163]">
                    Model Role & Prompt Strategy
                  </span>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {caseStudy.aiImplementation.modelRole}
                  </p>
                </div>

                {/* Tools & APIs */}
                <div className="space-y-2 pt-2 border-t border-[#E4E4E7]">
                  <span className="text-xs font-mono font-semibold text-[#4A6163]">
                    Tools & API Contracts
                  </span>
                  <div className="space-y-1.5">
                    {caseStudy.aiImplementation.toolsAndApis.map((tool, i) => (
                      <div
                        key={i}
                        className="p-2 rounded bg-[#F9FAF4] border border-[#E4E4E7] font-mono text-xs text-[#18181B]"
                      >
                        {tool}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Orchestration & Memory */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E4E4E7]">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-semibold text-[#4A6163]">
                      Workflow Orchestration
                    </span>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      {caseStudy.aiImplementation.orchestration}
                    </p>
                  </div>

                  {caseStudy.aiImplementation.stateAndMemory && (
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-semibold text-[#4A6163]">
                        State & Thread Memory
                      </span>
                      <p className="text-xs text-[#52525B] leading-relaxed">
                        {caseStudy.aiImplementation.stateAndMemory}
                      </p>
                    </div>
                  )}
                </div>

                {/* Evaluation & Failure Handling */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E4E4E7]">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-semibold text-[#4A6163]">
                      Evaluation Metrics
                    </span>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      {caseStudy.aiImplementation.evaluation}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-mono font-semibold text-[#4A6163]">
                      Failure & Fallback Handling
                    </span>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      {caseStudy.aiImplementation.failureHandling}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 7. Key Features */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#18181B]">
              Key Features & Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {caseStudy.keyFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="surface-card p-5 border border-[#E4E4E7] bg-[#FFFFFF] space-y-2"
                >
                  <h3 className="text-sm font-bold text-[#18181B]">{feat.title}</h3>
                  <p className="text-xs text-[#52525B] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Technical Challenge & How Handled */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#18181B]">
              Core Technical Challenge & Resolution
            </h2>
            <div className="surface-card p-6 sm:p-8 border border-[#E4E4E7] bg-[#FFFFFF] space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-700 font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  The Challenge
                </span>
                <p className="text-sm text-[#18181B] leading-relaxed">
                  {caseStudy.technicalChallenge.challenge}
                </p>
              </div>

              <div className="space-y-1 pt-3 border-t border-[#E4E4E7]">
                <span className="text-xs font-mono uppercase tracking-wider text-[#4A6163] font-semibold flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  The Solution
                </span>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {caseStudy.technicalChallenge.solution}
                </p>
              </div>

              <div className="space-y-1 pt-3 border-t border-[#E4E4E7]">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  The Outcome
                </span>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {caseStudy.technicalChallenge.outcome}
                </p>
              </div>
            </div>
          </section>

          {/* 9. Testing & Real Results */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#18181B]">
              Testing & Measured Results
            </h2>

            {/* Results Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {caseStudy.results.map((res, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-[#F9A66C]/15 border border-[#F9A66C]/30 space-y-1"
                >
                  <span className="text-xl sm:text-2xl font-bold text-[#4A6163] block">
                    {res.metricOrOutcome}
                  </span>
                  <p className="text-xs sm:text-sm text-[#52525B]">{res.context}</p>
                </div>
              ))}
            </div>

            {/* Testing methodology */}
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#52525B] font-semibold">
                Evaluation Protocols
              </h3>
              <ul className="space-y-2 text-sm text-[#52525B] list-disc list-outside ml-5">
                {caseStudy.testingAndEvaluation.map((method, i) => (
                  <li key={i}>{method}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 10. Lessons & Future Improvements */}
          <section className="space-y-6 pt-4 border-t border-[#E4E4E7]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-base font-bold text-[#18181B]">
                  Lessons Learned
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#52525B] list-disc list-outside ml-5">
                  {caseStudy.lessonsLearned.map((lesson, i) => (
                    <li key={i}>{lesson}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-bold text-[#18181B]">
                  Planned Improvements & Roadmap
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#52525B] list-disc list-outside ml-5">
                  {caseStudy.plannedImprovements.map((imp, i) => (
                    <li key={i}>{imp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Return Footer */}
          <footer className="pt-8 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F9A66C] text-[#18181B] text-xs font-semibold hover:bg-[#F17A7E] hover:text-white transition-colors shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Featured Work
            </Link>
            <Link
              href="/#contact"
              className="text-xs font-medium text-[#52525B] hover:text-[#18181B] transition-colors"
            >
              Have a question about this architecture? Contact me →
            </Link>
          </footer>
        </article>
      </main>
    </div>
  );
}
