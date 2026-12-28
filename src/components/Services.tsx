'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Bot,
  Layers,
  FileSearch,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ServiceCardData {
  id: string;
  number: string;
  actionTitle: string;
  tagline: string;
  category: string;
  icon: typeof Bot;
  description: string;
  problemSolved: string;
  deliverables: string[];
  ctaText: string;
}

const SERVICES_DATA: ServiceCardData[] = [
  {
    id: 'automate',
    number: '01',
    actionTitle: 'Automate',
    tagline: 'AI Agents & Autonomous Workflows',
    category: 'Autonomous Systems',
    icon: Bot,
    description:
      'Autonomous multi-step execution loops with state management, dynamic tool dispatching, loop recovery, and background workers.',
    problemSolved:
      'Eliminates manual back-office tasks, human handoffs, and data re-entry bottlenecks by replacing fragile scripts with resilient agentic loops.',
    deliverables: [
      'LangGraph multi-agent state machines & checkpointing',
      'Automated triage, scraping, and synthesis pipelines',
      'Human-in-the-loop approval gates & recovery policies',
    ],
    ctaText: 'Discuss Workflow Automation',
  },
  {
    id: 'build',
    number: '02',
    actionTitle: 'Build & Launch',
    tagline: 'Full-Stack AI Web Applications',
    category: 'Product Engineering',
    icon: Layers,
    description:
      'Production web applications pairing modern reactive interfaces with high-throughput Python backends and streaming LLM APIs.',
    problemSolved:
      'Bridges raw AI models into accessible, intuitive digital products that users and non-technical stakeholders love using.',
    deliverables: [
      'Next.js 16 + TypeScript responsive frontends',
      'FastAPI asynchronous streaming endpoints',
      'Real-time token streaming with low-latency UX',
    ],
    ctaText: 'Build Your AI Application',
  },
  {
    id: 'ground',
    number: '03',
    actionTitle: 'Ground & Retrieve',
    tagline: 'Document Assistants & Enterprise RAG',
    category: 'Enterprise Intelligence',
    icon: FileSearch,
    description:
      'Enterprise knowledge retrieval engines combining semantic vector search, BM25 keyword matching, and citation cross-verification.',
    problemSolved:
      'Unlocks proprietary institutional knowledge trapped in complex PDFs and internal wikis with grounded, hallucination-resistant answers.',
    deliverables: [
      'Hybrid dense + sparse vector indexing',
      'Direct page and paragraph citation viewer',
      'Pydantic structured schema output validation',
    ],
    ctaText: 'Implement Document RAG',
  },
  {
    id: 'optimize',
    number: '04',
    actionTitle: 'Evaluate & Guard',
    tagline: 'Guardrails, Benchmarks & Optimization',
    category: 'Quality & Safety',
    icon: ShieldAlert,
    description:
      'Multi-layered evaluation suites, confidence thresholding, prompt optimization, and latency tuning for enterprise deployments.',
    problemSolved:
      'Protects brand reputation and compliance by preventing model drift, prompt injection, and hallucinations before reaching customers.',
    deliverables: [
      'Automated synthetic test suites (Ragas benchmarks)',
      'Deterministic output filtering & schema constraints',
      'Latency profiling & LLM token cache optimization',
    ],
    ctaText: 'Secure Your AI Pipeline',
  },
];

const SPRING = 'cubic-bezier(0.16, 1, 0.3, 1)';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInteractingRef = useRef(false); // true while user is hovering the deck

  // Scroll-sync: only advances when user is NOT hovering the deck.
  // Uses a debounced handler so the index only changes after scrolling settles,
  // preventing the rapid fire that caused the strobe / blinding effect.
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleScroll = useCallback(() => {
    // Don't interfere while the user is directly interacting with the cards
    if (isInteractingRef.current || !sectionRef.current) return;

    // Debounce: only commit the index change 80ms after scrolling stops
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top <= vh * 0.5 && rect.bottom >= vh * 0.3) {
        const travel = rect.height;
        const progress = Math.max(0, Math.min(0.99, (vh * 0.5 - rect.top) / travel));
        setActiveIndex(Math.floor(progress * SERVICES_DATA.length));
      }
    }, 80);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, [handleScroll]);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="py-20 sm:py-28 border-t border-[#E4E4E7] bg-[#F9FAF4] relative overflow-hidden"
    >
      <div className="content-container">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-12 sm:mb-16">
          {/* {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E4E4E7] text-[#4A6163] text-xs font-mono font-semibold shadow-xs">
            {/* <Sparkles className="w-3.5 h-3.5 text-[#F9A66C]" /> */}
          {/* <span>Consulting & Engineering Offerings</span> */}
          {/* </div>  */}

          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B] text-balance"
          >
            Capabilities designed to deliver measurable business impact.
          </h2>

          <p className="text-base sm:text-lg text-[#52525B] text-pretty">
            Hover or click a card to reveal the full context, deliverables, and CTA.
          </p>
        </div>

        {/* ── Card deck ─────────────────────────────────────────────────
            Animation technique:
            • flex-grow is a discrete CSS property that browsers CAN
              interpolate between numeric values (unlike the `flex` shorthand).
            • Active card: flex-grow 4  →  inactive: flex-grow 1
            • Both content layers (collapsed + expanded) are ALWAYS in the DOM.
              They live inside a `position:relative` wrapper whose height is
              driven by the collapsed layer. The expanded layer is
              `position:absolute; inset:0` — so position NEVER changes and
              there is NO layout reflow on every render.
            • Opacity fades are staggered: collapsed fades out first (100ms),
              then expanded fades in after a 160ms delay.
        ──────────────────────────────────────────────────────────────── */}
        <div
          className="flex flex-col lg:flex-row gap-3 w-full"
          style={{ minHeight: 540 }}
          onMouseEnter={() => { isInteractingRef.current = true; }}
          onMouseLeave={() => { isInteractingRef.current = false; }}
        >
          {SERVICES_DATA.map((service, index) => {
            const isActive = activeIndex === index;
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                role="button"
                tabIndex={0}
                aria-label={`${service.actionTitle} — ${service.tagline}`}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveIndex(index);
                }}
                className={`group relative rounded-3xl border cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A66C] focus-visible:ring-offset-2 ${isActive
                  ? 'border-[#F9A66C] bg-[#FFFFFF] shadow-lg shadow-[#F9A66C]/15'
                  : 'border-[#E4E4E7] bg-[#FFFFFF] hover:border-[#F9A66C]/50 hover:shadow-sm'
                  }`}
                style={{
                  // flex-grow IS interpolatable — this gives butter smooth width transition
                  flexGrow: isActive ? 4 : 1,
                  flexShrink: 1,
                  flexBasis: 0,
                  minWidth: 0,
                  transition: [
                    `flex-grow 560ms ${SPRING}`,
                    'border-color 260ms ease',
                    'box-shadow 260ms ease',
                  ].join(', '),
                }}
              >
                {/*
                  IMPORTANT: `position:relative` wrapper.
                  The collapsed layer is `position:relative` → it drives the card height.
                  The expanded layer is `position:absolute; inset:0` → zero reflow.
                  Position values for each layer NEVER toggle, so there's
                  no layout recalculation on state change = no blinking.
                */}
                <div className="relative w-full h-full" style={{ minHeight: 200 }}>

                  {/* ── COLLAPSED LAYER (relative, always drives layout height) ── */}
                  <div
                    className="flex flex-col justify-between w-full select-none p-5 sm:p-6"
                    style={{
                      minHeight: 200,
                      opacity: isActive ? 0 : 1,
                      transition: 'opacity 140ms ease',
                      pointerEvents: isActive ? 'none' : 'auto',
                      // visibility keeps it out of tab order when hidden
                      visibility: isActive ? 'hidden' : 'visible',
                    }}
                    aria-hidden={isActive}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] text-[#52525B] group-hover:text-[#4A6163] group-hover:border-[#F9A66C]/60 flex items-center justify-center transition-colors duration-200">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#71717A]">
                        {service.number}
                      </span>
                    </div>

                    <div className="flex-1 flex flex-col justify-end gap-1 py-4">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#71717A] block">
                        {service.category}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#18181B] tracking-tight leading-tight group-hover:text-[#4A6163] transition-colors duration-200">
                        {service.actionTitle}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E4E4E7] text-xs font-semibold text-[#71717A] group-hover:text-[#4A6163] transition-colors duration-200">
                      <span>Explore</span>
                      <svg
                        className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity duration-200"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M3 13L13 3M13 3H7M13 3v6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  {/* ── EXPANDED LAYER (absolute, inset:0, zero layout impact) ── */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8"
                    style={{
                      opacity: isActive ? 1 : 0,
                      // Delay fade-in so card has started opening before text appears
                      transition: isActive
                        ? 'opacity 220ms 200ms ease'
                        : 'opacity 100ms ease',
                      pointerEvents: isActive ? 'auto' : 'none',
                      visibility: isActive ? 'visible' : 'hidden',
                    }}
                    aria-hidden={!isActive}
                  >
                    {/* Header */}
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-2xl bg-[#F9A66C]/20 text-[#4A6163] flex items-center justify-center border border-[#F9A66C]/40 shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono font-semibold text-[#4A6163] uppercase tracking-wider block">
                              {service.category}
                            </span>
                            <h3 className="text-xl font-bold text-[#18181B] tracking-tight">
                              {service.actionTitle}
                            </h3>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-[#4A6163] bg-[#F9FAF4] border border-[#E4E4E7] px-2.5 py-1 rounded-full shrink-0 mt-0.5">
                          {service.number}
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-[#18181B] leading-snug">
                        {service.tagline}
                      </p>
                      <p className="text-xs text-[#52525B] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Problem Solved */}
                    <div className="my-4 p-3.5 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7]">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F17A7E] shrink-0" />
                        <span className="text-[10px] font-bold text-[#18181B] uppercase tracking-wider">
                          Business Problem Solved
                        </span>
                      </div>
                      <p className="text-xs text-[#52525B] leading-relaxed">
                        {service.problemSolved}
                      </p>
                    </div>

                    {/* Deliverables + CTA */}
                    <div className="space-y-3 pt-3 border-t border-[#E4E4E7]">
                      <ul className="space-y-1.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#52525B]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#4A6163] shrink-0 mt-0.5" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4A6163] text-white text-xs font-bold hover:bg-[#394c4e] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm focus-visible:outline-none"
                      >
                        <span>{service.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
