'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface JourneyEntry {
  id: string;
  chapter: string;
  organization: string;
  role: string;
  period: string;
  focus: string;
  narrative: string;
  deliverables: string[];
  technologies: string[];
  side: 'left' | 'right';
  connectedProject?: {
    slug: string;
    label: string;
  };
}

const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    id: 'the-first-line-of-code',
    chapter: 'CHAPTER 01',
    organization: 'The First Line of Code',
    role: 'From Pre-Med to Lifelong Coder',
    period: '2022 · The Defining Catalyst',
    focus: 'The Pivot from Medicine to Computing',
    narrative:
      'Having completed my FSc Pre-Medical studies on track to become a doctor, I found myself with unexpected break time and casually enrolled in a government-backed digital skills workshop. During the very first lecture, a deep curiosity sparked. By the next class, when I typed and executed my first computer program, my entire worldview shifted. The thrill of deterministic logic and building software in real-time was electrifying. That afternoon, I abandoned medical ambitions for good: coding was no longer a hobby, it was my life’s obsession.',
    deliverables: [
      'Pivoted from medical sciences to Computer Science on day one of writing code.',
      'Replaced rote memorization with deterministic problem-solving and immediate feedback loops.',
      'Enrolled in BS Computer Science with total focus on computational theory and software construction.',
    ],
    technologies: ['Python', 'C++', 'Computational Logic', 'Algorithms', 'Data Structures'],
    side: 'left',
  },
  {
    id: 'the-breakthrough-benchmark',
    chapter: 'CHAPTER 02',
    organization: 'The Breakthrough',
    role: 'Unshakeable Conviction in AI',
    period: '2023 · The Turning Point',
    focus: 'Competitive Technical Evaluation',
    narrative:
      'As I plunged headfirst into Artificial Intelligence and machine learning, I carried the quiet imposter syndrome that often visits self-driven newcomers. That doubt evaporated during a competitive, high-stakes technical AI examination. When the results were published, I had earned the highest score in the cohort—surpassing even our course instructor. That pivotal afternoon changed my psychology forever: I wasn’t just an enthusiast in the audience; I had authentic, intuitive technical aptitude for AI.',
    deliverables: [
      'Achieved top ranking in a competitive AI technical assessment, outscoring the course instructor.',
      'Replaced imposter syndrome with permanent confidence to tackle complex algorithmic systems.',
      'Transitioned into autonomous research on machine learning models and neural representations.',
    ],
    technologies: ['Machine Learning', 'Neural Networks', 'PyTorch', 'Linear Algebra', 'Python'],
    side: 'right',
  },
  {
    id: 'beyond-static-software',
    chapter: 'CHAPTER 03',
    organization: 'Beyond Static Software',
    role: 'Dense Retrieval & Semantic Memory',
    period: '2024 · Systems Architecture',
    focus: 'Vector Databases & Hybrid Search',
    narrative:
      'Recognizing that traditional software is rigid while Large Language Models reason across language, I focused on high-precision Retrieval-Augmented Generation (RAG). I engineered semantic chunking algorithms with dynamic boundary detection, implemented dense vector representations using pgvector and ChromaDB, and designed hybrid search combining keyword BM25 with reciprocal rank fusion to eliminate hallucinations and give models reliable factual recall.',
    deliverables: [
      'Engineered hybrid retrieval pipelines combining BM25 keyword matching with dense semantic embeddings.',
      'Solved tabular data extraction and context preservation across complex enterprise PDF manuals.',
      'Implemented token budgeting, prompt caching, and reciprocal rank fusion reranking algorithms.',
    ],
    technologies: ['LangChain', 'pgvector', 'ChromaDB', 'HuggingFace', 'OpenAI Embeddings', 'Hybrid Search'],
    side: 'left',
  },
  {
    id: 'the-agentic-frontier',
    chapter: 'CHAPTER 04',
    organization: 'The Agentic Frontier',
    role: 'Multi-Agent Systems & State Graphs',
    period: '2024 — 2025 · Agent Engineering',
    focus: 'Cyclic State Graphs & Tool Orchestration',
    narrative:
      'Simple one-shot prompt wrappers fail on complex, non-linear workflows. I ventured into the frontier of autonomous agent architectures: designing cyclic state graphs with LangGraph, dynamic tool dispatchers with automated JSON schema parameter validation, and persistent thread memory across user sessions. I built systems where agents can autonomously formulate plans, invoke external tools, inspect outputs, and self-correct.',
    deliverables: [
      'Constructed cyclic LangGraph execution loops with conditional routing and checkpoint persistence.',
      'Engineered dynamic tool dispatchers with automated parameter validation and error repair.',
      'Shipped the AI YouTube Video Understanding Agent featuring multi-modal reasoning and transcript search.',
    ],
    technologies: ['LangGraph', 'LangChain', 'OpenAI Agents SDK', 'Next.js', 'ChromaDB', 'DeepEval'],
    side: 'right',
    connectedProject: {
      slug: 'youtube-video-agent',
      label: 'YouTube Video Agent',
    },
  },
  {
    id: 'production-scale',
    chapter: 'CHAPTER 05',
    organization: 'Engineering at Scale',
    role: 'AI Developer · FISTA Solutions',
    period: 'Sep 2025 — Present · Enterprise Production',
    focus: 'Reliable Autonomous Systems in Production',
    narrative:
      'At FISTA Solutions, I brought research-grade AI concepts directly to client-facing enterprise production. I engineered autonomous agent workflows, high-throughput FastAPI streaming services, and scalable vector pipelines deployed with Docker. My core philosophy became deterministic control: wrapping probabilistic models in strict validation schemas, comprehensive evaluation benchmarks, and automated recovery to deliver software businesses can trust.',
    deliverables: [
      'Developed production AI applications and autonomous agent pipelines powering client software.',
      'Integrated streaming LLM backends (FastAPI) with real-time reactive user interfaces (Next.js).',
      'Established empirical evaluation benchmarks (Ragas/DeepEval) achieving 94%+ faithfulness ratings.',
      'Containerized multi-service AI stacks using Docker and deployed with PostgreSQL vector stores.',
    ],
    technologies: ['Python', 'FastAPI', 'Docker', 'PostgreSQL', 'LangChain', 'OpenAI SDK', 'Next.js'],
    side: 'left',
    connectedProject: {
      slug: 'enterprise-document-engine',
      label: 'Enterprise Document Engine',
    },
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const lineContainerRef = useRef<HTMLDivElement>(null);
  const activeBeamRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [expandedDeliverables, setExpandedDeliverables] = useState<{ [key: string]: boolean }>({
    'the-first-line-of-code': true,
  });

  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Update glowing line and waypoint indicator based on active entry
  useEffect(() => {
    const activeNode = nodeRefs.current[activeIdx];
    const lineContainer = lineContainerRef.current;
    const activeBeam = activeBeamRef.current;

    if (activeNode && lineContainer && activeBeam) {
      const containerRect = lineContainer.getBoundingClientRect();
      const nodeRect = activeNode.getBoundingClientRect();
      const topOffset = nodeRect.top - containerRect.top + nodeRect.height / 2;

      gsap.to(activeBeam, {
        height: Math.max(20, topOffset),
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  }, [activeIdx]);

  // Smooth Scroll-Driven Background Color Transition: White -> Black -> White
  useGSAP(
    () => {
      const section = sectionRef.current;
      const header = headerRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Entrance Color Transition: Cream (#F9FAF4) to Black (#121214) as user scrolls into Journey
        gsap.fromTo(
          section,
          {
            backgroundColor: '#F9FAF4',
          },
          {
            backgroundColor: '#121214',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 95%',
              end: 'top 30%',
              scrub: 0.5,
            },
          }
        );

        // Header text color transition: Dark (#18181B) -> Bright White (#FFFFFF)
        if (header) {
          gsap.fromTo(
            header,
            {
              color: '#18181B',
            },
            {
              color: '#FFFFFF',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 95%',
                end: 'top 35%',
                scrub: 0.5,
              },
            }
          );
        }

        // 2. Exit Color Transition: Black (#121214) back to Cream (#F9FAF4) as user scrolls out to Skills
        gsap.fromTo(
          section,
          {
            backgroundColor: '#121214',
          },
          {
            backgroundColor: '#F9FAF4',
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: section,
              start: 'bottom 85%',
              end: 'bottom 20%',
              scrub: 0.5,
            },
          }
        );

        // Milestone scroll tracking
        JOURNEY_ENTRIES.forEach((entry, idx) => {
          const el = document.getElementById(`journey-row-${idx}`);
          if (!el) return;

          ScrollTrigger.create({
            trigger: el,
            start: 'top 60%',
            end: 'bottom 60%',
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          });
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(section, { backgroundColor: '#121214' });
        if (header) gsap.set(header, { color: '#FFFFFF' });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const toggleDeliverables = (id: string) => {
    setExpandedDeliverables((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-label="Journey and Experience"
      className="relative w-full text-white py-24 sm:py-32 lg:py-40 overflow-hidden select-none transition-colors duration-300"
      style={{ backgroundColor: '#121214' }}
    >
      {/* Top transition gradient curtain for silky smooth visual blend from Projects */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-32 sm:h-44 bg-gradient-to-b from-[#F9FAF4] via-transparent to-transparent pointer-events-none opacity-40"
      />

      {/* Bottom transition gradient curtain for silky smooth visual blend into Skills */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-32 sm:h-44 bg-gradient-to-t from-[#F9FAF4] via-transparent to-transparent pointer-events-none opacity-40"
      />

      {/* Subtle ambient back-glow behind center */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#F9A66C]/[0.035] rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header with dynamic color transition */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-28 lg:mb-32 space-y-3">
          {/* <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F9A66C] bg-[#F9A66C]/10 px-3 py-1 rounded-full border border-[#F9A66C]/30 font-semibold">
            <span>✦ My Story &amp; Evolution</span>
          </div> */}
          <h2
            ref={headerRef}
            className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-pretty leading-snug transition-colors duration-300"
          >
            From the first line of code to autonomous AI systems.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-mono max-w-xl mx-auto">
            The pivotal moments, mindset shifts, and technical breakthroughs that define my craft.
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={lineContainerRef} className="relative w-full">
          {/* Center Vertical Timeline Track Line */}
          {/* Desktop: Exactly Centered (left-1/2). Mobile: Left-aligned (left-6) */}
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-8 left-6 md:left-1/2 -translate-x-1/2 w-[2px] bg-zinc-800 pointer-events-none"
          />

          {/* Active Glowing Warm Apricot Beam */}
          <div
            ref={activeBeamRef}
            aria-hidden="true"
            className="absolute top-4 left-6 md:left-1/2 -translate-x-1/2 w-[2px] bg-[#F9A66C] shadow-[0_0_12px_#F9A66C,0_0_24px_rgba(249,166,108,0.5)] pointer-events-none transition-all duration-300"
            style={{ height: '40px' }}
          />

          {/* Milestone Entries */}
          <div className="space-y-20 sm:space-y-28 lg:space-y-36">
            {JOURNEY_ENTRIES.map((entry, idx) => {
              const isLeft = entry.side === 'left';
              const isActive = activeIdx === idx;

              return (
                <div
                  key={entry.id}
                  id={`journey-row-${idx}`}
                  onClick={() => setActiveIdx(idx)}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-start cursor-pointer group"
                >
                  {/* Left Column (Desktop) */}
                  <div
                    className={`pl-14 md:pl-0 col-span-12 md:col-span-6 ${isLeft
                      ? 'md:text-right md:pr-12 lg:pr-16'
                      : 'hidden md:block md:invisible'
                      }`}
                  >
                    {isLeft && (
                      <EntryContent
                        entry={entry}
                        isActive={isActive}
                        align="right"
                        isExpanded={Boolean(expandedDeliverables[entry.id])}
                        onToggleExpand={() => toggleDeliverables(entry.id)}
                      />
                    )}
                  </div>

                  {/* Waypoint Dot & Hollow Ring on Center Line */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    className="absolute left-6 md:left-1/2 -translate-x-1/2 top-1.5 flex items-center justify-center z-20"
                  >
                    {/* Center Dot */}
                    <div
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${isActive
                        ? 'bg-black border-[#F9A66C] scale-125 shadow-[0_0_12px_#F9A66C]'
                        : 'bg-[#121214] border-zinc-600 group-hover:border-[#F9A66C]'
                        }`}
                    />

                    {/* Subtle Floating Ring right next to active node (Exactly from Screenshot!) */}
                    {isActive && (
                      <div
                        aria-hidden="true"
                        className="absolute w-7 h-7 rounded-full border border-white/40 left-4 -top-2 animate-pulse pointer-events-none"
                      />
                    )}
                  </div>

                  {/* Right Column (Desktop) */}
                  <div
                    className={`pl-14 md:pl-0 col-span-12 md:col-span-6 ${!isLeft
                      ? 'md:text-left md:pl-12 lg:pl-16'
                      : 'md:hidden'
                      }`}
                  >
                    {!isLeft && (
                      <EntryContent
                        entry={entry}
                        isActive={isActive}
                        align="left"
                        isExpanded={Boolean(expandedDeliverables[entry.id])}
                        onToggleExpand={() => toggleDeliverables(entry.id)}
                      />
                    )}

                    {/* Mobile fallback for left entries */}
                    {isLeft && (
                      <div className="md:hidden">
                        <EntryContent
                          entry={entry}
                          isActive={isActive}
                          align="left"
                          isExpanded={Boolean(expandedDeliverables[entry.id])}
                          onToggleExpand={() => toggleDeliverables(entry.id)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Subcomponent: Content Block with exact typography and styling from user screenshot
interface EntryContentProps {
  entry: JourneyEntry;
  isActive: boolean;
  align: 'left' | 'right';
  isExpanded: boolean;
  onToggleExpand: () => void;
}

function EntryContent({
  entry,
  isActive,
  align,
  isExpanded,
  onToggleExpand,
}: EntryContentProps) {
  const isRightAlign = align === 'right';

  return (
    <div className={`space-y-3 ${isRightAlign ? 'md:items-end' : 'md:items-start'}`}>
      {/* Chapter Badge */}
      {entry.chapter && (
        <span
          className={`text-[11px] font-mono uppercase tracking-widest text-[#F9A66C] font-semibold block ${isRightAlign ? 'md:text-right' : 'md:text-left'
            }`}
        >
          {`// ${entry.chapter}`}
        </span>
      )}

      {/* Big Headline */}
      <h3
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white transition-colors duration-200 ${isActive ? 'text-white' : 'text-zinc-200 group-hover:text-white'
          }`}
      >
        {entry.organization}
      </h3>

      {/* Role Title (matches "Full Stack Developer (Part-time)" in screenshot) */}
      <div
        className={`text-lg sm:text-xl font-light transition-colors duration-200 ${isActive ? 'text-zinc-300' : 'text-zinc-400 group-hover:text-zinc-300'
          }`}
      >
        <span>{entry.role}</span>
        {entry.focus && (
          <span className="block text-xs font-mono text-[#F9A66C] mt-1 font-normal tracking-wide">
            {entry.focus}
          </span>
        )}
      </div>

      {/* Narrative Description (matches paragraph under Techivation in screenshot) */}
      <p
        className={`text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal max-w-lg transition-colors duration-200 ${isRightAlign ? 'md:ml-auto md:text-right' : 'md:mr-auto md:text-left'
          } ${isActive ? 'text-zinc-300' : 'text-zinc-400'}`}
      >
        {entry.narrative}
      </p>

      {/* Date Range (matches "May 2025 – Present" in screenshot) */}
      <div
        className={`text-xs sm:text-sm font-mono text-zinc-500 pt-1 ${isRightAlign ? 'md:text-right' : 'md:text-left'
          }`}
      >
        {entry.period}
      </div>

      {/* Technologies Chips ("technologies that define my craft") */}
      <div
        className={`pt-3 flex flex-wrap gap-1.5 ${isRightAlign ? 'md:justify-end' : 'md:justify-start'
          }`}
      >
        {entry.technologies.map((tech) => (
          <span
            key={tech}
            className={`inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full border transition-all duration-200 ${isActive
              ? 'bg-zinc-900 text-zinc-200 border-zinc-700 hover:border-[#F9A66C] hover:text-white'
              : 'bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-300'
              }`}
          >
            <Terminal className="w-2.5 h-2.5 text-[#F9A66C]" />
            <span>{tech}</span>
          </span>
        ))}
      </div>

      {/* Core Key Milestones & Insights (Clean Accordion / Expandable) */}
      {entry.deliverables && entry.deliverables.length > 0 && (
        <div className={`pt-3 ${isRightAlign ? 'md:text-right' : 'md:text-left'}`}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F9A66C] hover:text-white transition-colors cursor-pointer"
          >
            <span>{isExpanded ? 'Hide Key Milestones & Insights ▲' : 'View Key Milestones & Insights ▼'}</span>
          </button>

          {isExpanded && (
            <div
              className={`mt-3 space-y-2 p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-left max-w-lg ${isRightAlign ? 'md:ml-auto' : 'md:mr-auto'
                }`}
            >
              {entry.deliverables.map((item, dIdx) => (
                <div key={dIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                  <div className="w-4 h-4 rounded-full bg-[#F9A66C]/15 text-[#F9A66C] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}

              {entry.connectedProject && (
                <div className="pt-2 mt-2 border-t border-zinc-800/80">
                  <Link
                    href={`/projects/${entry.connectedProject.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#F9A66C] hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Inspect {entry.connectedProject.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
