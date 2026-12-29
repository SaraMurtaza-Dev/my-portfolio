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
  focus?: string;
  narrative: string;
  deliverables: string[];
  deliverablesLabel?: string;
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
    role: 'From Pre-Med to Computer Science',
    period: '2022 · A new direction',
    narrative:
      'After completing my FSc in Pre-Medical, I joined a government-backed digital skills workshop during a break. I went in out of curiosity. By the time I ran my first program, I wanted to understand how software worked and what else I could build with it.\n\nThat experience led me to pursue a BS in Computer Science. What began as a short workshop became a new career direction.',
    deliverables: [
      'Completed my FSc in Pre-Medical.',
      'Wrote and executed my first computer program.',
      'Enrolled in a BS in Computer Science.',
    ],
    technologies: ['Python', 'C++', 'Computational Logic', 'Data Structures'],
    side: 'left',
  },
  {
    id: 'the-ai-awakening',
    chapter: 'CHAPTER 02',
    organization: 'The AI Awakening',
    role: 'Finding my direction in machine learning',
    period: '2023 · A turning point',
    narrative:
      'As I explored machine learning, I wanted to know whether I could put what I was learning into practice. A competitive technical assessment gave me an answer: I earned the highest score in my cohort.\n\nThat result gave me the confidence to study machine learning and neural networks more deeply. I became interested in how models learn and how to turn that knowledge into useful software.',
    deliverables: [
      'Ranked first in my cohort’s AI technical assessment.',
      'Built foundations in machine learning and neural networks.',
      'Began exploring models through independent study.',
    ],
    technologies: ['Machine Learning', 'Neural Networks', 'Python', 'PyTorch'],
    side: 'right',
  },
  {
    id: 'beyond-static-software',
    chapter: 'CHAPTER 03',
    organization: 'Beyond Static Software',
    role: 'Giving AI access to relevant knowledge',
    period: '2024 · Retrieval systems',
    narrative:
      'As I moved into large language models, I encountered a practical problem: a model could produce a convincing answer without having the information it needed.\n\nI started exploring retrieval-augmented generation (RAG) to ground answers in source documents. I worked on document chunking, vector search, and hybrid retrieval, learning how much the quality of an answer depends on the information the system retrieves.',
    deliverables: [
      'Built retrieval pipelines combining keyword and semantic search.',
      'Worked on preserving context when extracting information from documents.',
      'Explored token budgeting and retrieval ranking.',
    ],
    technologies: ['RAG', 'LangChain', 'pgvector', 'ChromaDB', 'Hybrid Search'],
    side: 'left',
  },
  {
    id: 'the-agentic-frontier',
    chapter: 'CHAPTER 04',
    organization: 'The Agentic Frontier',
    role: 'From answering questions to taking action',
    period: '2024–2025 · Agent engineering',
    narrative:
      'Retrieval helped AI systems find information. My next question was how to make them act on it.\n\nI began building agents that could call tools, maintain state, and work through multi-step tasks. As the workflows grew more complex, I focused on making their behavior easier to control through structured outputs, validation, and checkpoints.\n\nOne project from this chapter was my YouTube Video Understanding Agent, which lets users explore video content through transcripts and AI-generated answers.',
    deliverables: [
      'Built multi-step agent workflows with conditional routing.',
      'Integrated external tools with structured inputs and outputs.',
      'Developed a full-stack YouTube video understanding application.',
    ],
    technologies: ['OpenAI Agents SDK', 'LangGraph', 'FastAPI', 'Next.js'],
    side: 'right',
    connectedProject: {
      slug: 'youtube-video-agent',
      label: 'YouTube Video Understanding Agent',
    },
  },
  {
    id: 'engineering-for-the-business',
    chapter: 'CHAPTER 05',
    organization: 'Engineering for the Business',
    role: 'AI Developer · FISTA Solutions',
    period: 'Sep 2025 – Feb 2026 · Full-time experience',
    narrative:
      'At FISTA Solutions, I applied agentic AI to business workflows. I built multi-agent automation platforms, AI sales development agents, email and influencer outreach systems, and conversational sales coaches.\n\nMy work spanned the full stack, from backend orchestration and third-party integrations to the interfaces people used to review and manage automated tasks. Human approval was an important part of that design, especially when agents drafted messages or acted on business data.',
    deliverables: [
      'Built multi-agent workflows for email classification, extraction, and reply drafting.',
      'Developed AI sales development and influencer outreach systems.',
      'Integrated voice AI into conversational sales coaching.',
      'Connected AI workflows with business tools and human review interfaces.',
    ],
    technologies: ['Python', 'FastAPI', 'OpenAI Agents SDK', 'Next.js', 'PostgreSQL', 'Docker'],
    side: 'left',
    connectedProject: {
      slug: 'email-business-automation',
      label: 'Email & Business Automation Platform',
    },
  },
  {
    id: 'forward-deployed-ai',
    chapter: 'CHAPTER 06',
    organization: 'Forward Deployed AI',
    role: 'Independent AI Engineering',
    period: 'Present · Business solutions',
    narrative:
      'Today, I’m bringing these experiences together through forward deployed AI engineering. I start with the business problem, identify where AI can help, and build the application around the people and workflows it needs to support.\n\nMy focus is on owning the path from requirements and architecture to integration, deployment, and improvement. I’m also offering custom AI agent and business automation services through Fiverr.',
    deliverables: [
      'Custom AI agents and multi-agent workflows.',
      'Full-stack AI applications and business tool integrations.',
      'Human-in-the-loop automation.',
      'Deployment and ongoing improvement.',
    ],
    deliverablesLabel: 'Current Focus',
    technologies: ['Agentic AI', 'Python', 'FastAPI', 'Next.js', 'Docker', 'MCP'],
    side: 'right',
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
            From my first line of code to building AI solutions for real business problems.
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

      {/* Narrative Description */}
      <div
        className={`space-y-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal max-w-lg transition-colors duration-200 ${isRightAlign ? 'md:ml-auto md:text-right' : 'md:mr-auto md:text-left'
          } ${isActive ? 'text-zinc-300' : 'text-zinc-400'}`}
      >
        {entry.narrative.split('\n\n').map((paragraph, pIdx) => (
          <p key={pIdx}>{paragraph}</p>
        ))}
      </div>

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
            <span>
              {isExpanded
                ? `Hide ${entry.deliverablesLabel || 'Key Milestones'} ▲`
                : `View ${entry.deliverablesLabel || 'Key Milestones'} ▼`}
            </span>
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
