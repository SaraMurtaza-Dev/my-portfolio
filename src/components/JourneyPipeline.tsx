'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  Brain,
  GitBranch,
  Activity,
  Play,
  Pause,
  RotateCcw,
  ArrowUpRight,
  Sparkles,
  Terminal,
  Calendar,
  Compass,
  ArrowDown,
  Briefcase,
  MapPin,
  Cpu,
  Database,
  GraduationCap,
  BookOpen,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface FocusTile {
  icon: typeof Cpu;
  title: string;
  description: string;
}

export interface JourneyMilestone {
  id: string;
  number: string;
  yearDisplay: string;
  period: string;
  phase: string;
  stageNumber: string;
  category: 'industry' | 'academic' | 'specialization';
  organization?: string;
  orgInitials?: string;
  orgBg?: string;
  roleOrDegree?: string;
  typeBadge?: string;
  location?: string;
  focusSubtitle?: string;
  title: string;
  shortTitle: string;
  tagline: string;
  narrative: string;
  focusTiles?: FocusTile[];
  milestones: string[];
  deliverablesTitle?: string;
  tools: string[];
  toolsTitle?: string;
  metric: {
    label: string;
    value: string;
    progress: number;
  };
  connectedProject?: {
    slug: string;
    label: string;
  };
  side: 'right' | 'left';
  icon: typeof Code2;
  highlightCard?: boolean;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'milestone-1',
    number: '01',
    yearDisplay: "'20",
    period: '2020 — 2022',
    phase: 'PHASE // 01 · SCIENTIFIC FOUNDATION',
    stageNumber: 'STAGE 01 // SCIENTIFIC FOUNDATION',
    category: 'academic',
    organization: 'Superior College',
    orgInitials: 'SC',
    orgBg: 'bg-amber-600',
    roleOrDegree: 'Intermediate (FSc Pre-Medical)',
    typeBadge: 'Pre-Medical Honors',
    location: 'Pakistan',
    focusSubtitle: 'Quantitative Analysis & Scientific Inquiry',
    title: 'Scientific Foundations & Quantitative Inquiry',
    shortTitle: 'Scientific Roots',
    tagline: 'Scientific Methodology, Quantitative Modeling & Honors Standing',
    narrative:
      'Graduated with honors with an intensive focus on quantitative analysis, scientific methodology, and foundational mathematics. Cultivated the empirical inquiry and structured problem-solving habits that directly catalyzed the transition into computer science and AI systems.',
    milestones: [
      'Graduated with honors focusing on quantitative analysis, scientific methodology, and foundational mathematics.',
      'Developed analytical inquiry and rigorous problem-solving habits that transitioned into computer science.',
      'Conducted structured empirical investigations and statistical analysis of experimental data.',
    ],
    deliverablesTitle: 'Core Scientific Deliverables',
    tools: ['Scientific Inquiry', 'Quantitative Analysis', 'Statistical Analysis', 'Foundational Mathematics'],
    toolsTitle: 'Foundational Methodologies',
    metric: {
      label: 'Academic Standing',
      value: 'Honors Degree',
      progress: 100,
    },
    side: 'right',
    icon: BookOpen,
  },
  {
    id: 'milestone-2',
    number: '02',
    yearDisplay: "'22",
    period: '2022 — Present',
    phase: 'PHASE // 02 · COMPUTATIONAL FOUNDATIONS',
    stageNumber: 'STAGE 02 // HIGHER EDUCATION',
    category: 'academic',
    organization: 'Virtual University of Pakistan',
    orgInitials: 'VU',
    orgBg: 'bg-emerald-600',
    roleOrDegree: 'BS Computer Science (BSCS)',
    typeBadge: 'Academic Degree',
    location: 'Pakistan',
    focusSubtitle: 'Computational Theory, Algorithms & Backends',
    title: 'Computational Theory, Algorithms & Typed Backends',
    shortTitle: 'CS & Backends',
    tagline: 'Data Structures, Relational Schemas & Asynchronous APIs',
    narrative:
      'Pursuing formal BS Computer Science degree while mastering typed software architecture with Python, FastAPI, and PostgreSQL. Built deep algorithmic foundations in data structures, time complexity analysis, normalized relational schemas, and asynchronous microservices alongside ongoing AI research.',
    milestones: [
      'Rigorous coursework in computational theory, algorithms, data structures, and database management systems.',
      'Conducted research into machine learning architectures, agent coordination, and artificial intelligence.',
      'Engineered typed backend services with Python, FastAPI, and Pydantic validation layers.',
      'Maintained active software engineering project portfolio alongside academic study.',
    ],
    deliverablesTitle: 'Academic & Engineering Highlights',
    tools: ['Algorithms', 'Data Structures', 'C++', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Git'],
    toolsTitle: 'Core Technologies & Foundations',
    metric: {
      label: 'Architecture Rigor',
      value: '100% Typed Contracts',
      progress: 100,
    },
    side: 'left',
    icon: GraduationCap,
  },
  {
    id: 'milestone-3',
    number: '03',
    yearDisplay: "'23",
    period: '2023 — 2024',
    phase: 'PHASE // 03 · REPRESENTATION & RETRIEVAL',
    stageNumber: 'STAGE 03 // DEEP LEARNING & NLP',
    category: 'specialization',
    organization: 'Applied AI Engineering',
    orgInitials: 'DL',
    orgBg: 'bg-indigo-600',
    roleOrDegree: 'Deep Learning & NLP Specialist',
    typeBadge: 'AI Specialization',
    location: 'Autonomous Research',
    focusSubtitle: 'Dense Vector Search, Embeddings & RAG Architectures',
    title: 'Deep Learning, NLP & Dense Vector Retrieval',
    shortTitle: 'NLP & Vectors',
    tagline: 'Transformers, Dense Embeddings & Hybrid Search Pipelines',
    narrative:
      'Transitioned deep into modern NLP and dense vector representation learning. Implemented vector similarity search using pgvector and ChromaDB, engineered dynamic semantic chunking pipelines, and designed hybrid search combining reciprocal rank fusion (RRF) with BM25 keyword matching.',
    milestones: [
      'Implemented dense vector indexing and cosine distance search pipelines in pgvector and ChromaDB.',
      'Engineered semantic chunking algorithms with dynamic boundary detection and token budgeting.',
      'Optimized token context window budgeting and prompt compression strategies for complex documents.',
    ],
    deliverablesTitle: 'Core Vector Deliverables',
    tools: ['PyTorch', 'HuggingFace', 'pgvector', 'ChromaDB', 'OpenAI Embeddings', 'LangChain'],
    toolsTitle: 'Retrieval & Embedding Stack',
    metric: {
      label: 'Vector Retrieval Precision',
      value: '96.8% Relevance Score',
      progress: 96,
    },
    side: 'right',
    icon: Brain,
  },
  {
    id: 'milestone-4',
    number: '04',
    yearDisplay: "'24",
    period: '2023 — 2024',
    phase: 'PHASE // 04 · AGENTIC STATE MACHINES',
    stageNumber: 'STAGE 04 // AGENT GRAPH ARCHITECTURES',
    category: 'specialization',
    organization: 'Agentic Architectures',
    orgInitials: 'AG',
    orgBg: 'bg-violet-600',
    roleOrDegree: 'Autonomous Systems Architect',
    typeBadge: 'Agent Graphs',
    location: 'Autonomous Systems',
    focusSubtitle: 'Cyclic StateGraphs, Dynamic Tool Execution & Determinism',
    title: 'Autonomous Agent Graphs & Tool Orchestration',
    shortTitle: 'Agent Graphs',
    tagline: 'Cyclic StateGraphs, Dynamic Tool Execution & Determinism',
    narrative:
      'Pioneered agentic application development: moving beyond fragile prompt chains to cyclic state graphs (LangGraph/StateGraph). Architected autonomous agents capable of multi-step reasoning, dynamic tool selection, parameter repair, and persistent thread memory across user sessions.',
    milestones: [
      'Constructed cyclic LangGraph execution loops with conditional routing and checkpoint persistence.',
      'Engineered dynamic tool dispatchers with automated JSON schema parameter repair and retry logic.',
      'Launched AI YouTube Video Understanding Agent with multi-modal reasoning and transcript search.',
    ],
    deliverablesTitle: 'Key Agentic Shipped Deliverables',
    tools: ['LangGraph', 'LangChain', 'OpenAI SDK', 'Next.js', 'ChromaDB', 'DeepEval'],
    toolsTitle: 'Agent Orchestration Stack',
    metric: {
      label: 'State Graph Determinism',
      value: '0 Unhandled Loops',
      progress: 98,
    },
    connectedProject: {
      slug: 'youtube-video-agent',
      label: 'AI YouTube Video Understanding Agent',
    },
    side: 'left',
    icon: GitBranch,
  },
  {
    id: 'milestone-5',
    number: '05',
    yearDisplay: "'25",
    period: 'Sep 2025 — Feb 2026',
    phase: 'PHASE // 05 · PRODUCTION AI SYSTEMS',
    stageNumber: 'STAGE 05 // PRODUCTION AI SYSTEMS',
    category: 'industry',
    organization: 'FISTA Solutions',
    orgInitials: 'FS',
    orgBg: 'bg-[#18181B] text-[#F9A66C] border border-[#F9A66C]/40',
    roleOrDegree: 'AI Developer',
    typeBadge: 'Formal Employment',
    location: 'On-site / Hybrid',
    focusSubtitle: 'Core Engineering Focus: Autonomous Agents & RAG',
    title: 'AI Developer at FISTA Solutions',
    shortTitle: 'FISTA Solutions',
    tagline: 'Autonomous Workflows, Retrieval Architectures & Production Services',
    narrative:
      'Engineered intelligence in production as an AI Developer at FISTA Solutions. Developed AI-powered web applications and autonomous agent systems using Python, FastAPI, and Next.js, integrating pgvector semantic search and Dockerized streaming services for client-facing systems.',
    focusTiles: [
      {
        icon: Cpu,
        title: 'Autonomous Workflows',
        description: 'Engineered multi-turn agent loops with state persistence, tool dispatch, and deterministic safety checks.',
      },
      {
        icon: Database,
        title: 'Retrieval Architectures',
        description: 'Implemented pgvector semantic search, custom chunking, and reciprocal rank fusion reranking.',
      },
      {
        icon: Terminal,
        title: 'Production Services',
        description: 'Delivered high-throughput FastAPI streaming SSE endpoints, Dockerized deployments, and Next.js frontends.',
      },
    ],
    milestones: [
      'Developed AI-powered web applications and autonomous agent systems using Python, FastAPI, and Next.js.',
      'Engineered Retrieval-Augmented Generation (RAG) pipelines with semantic search and vector stores.',
      'Designed custom prompt engineering templates and validation layers for structured JSON outputs.',
      'Integrated Large Language Models into scalable client-facing products with streaming responses and Docker deployment.',
    ],
    deliverablesTitle: 'Core Shipped Deliverables',
    tools: ['Python', 'FastAPI', 'LangChain', 'OpenAI SDK', 'Docker', 'PostgreSQL', 'Next.js'],
    toolsTitle: 'Production Stack',
    metric: {
      label: 'Production Guardrail Reliability',
      value: '99.4% Pass Rate',
      progress: 99,
    },
    connectedProject: {
      slug: 'enterprise-document-engine',
      label: 'Enterprise Document Intelligence Engine',
    },
    side: 'right',
    icon: Briefcase,
    highlightCard: true,
  },
];

export default function JourneyPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const guidePathRef = useRef<SVGPathElement>(null);
  const photonRef = useRef<SVGCircleElement>(null);
  const photonGlowRef = useRef<SVGCircleElement>(null);

  // Filter state: 'all' | 'industry' | 'academic'
  const [filter, setFilter] = useState<'all' | 'industry' | 'academic'>('all');

  // Filtered milestones based on active tab
  const displayedMilestones = JOURNEY_MILESTONES.filter((m) => {
    if (filter === 'industry') return m.category === 'industry';
    if (filter === 'academic') return m.category === 'academic';
    return true;
  });

  // Anchor dot refs for each milestone
  const anchorRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Coordinates of each anchor point relative to container
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const [pathData, setPathData] = useState<string>('');
  const [svgDimensions, setSvgDimensions] = useState<{ width: number; height: number }>({
    width: 1000,
    height: 2200,
  });

  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const simulationIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Compute SVG Bezier path connecting anchor points from top to down
  const calculatePath = useCallback(() => {
    if (!containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const containerWidth = containerRect.width;
    const containerHeight = containerRect.height;

    if (containerWidth === 0 || containerHeight === 0) return;

    setSvgDimensions({ width: containerWidth, height: containerHeight });

    const measuredPoints: { x: number; y: number }[] = [];

    anchorRefs.current.forEach((el) => {
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = rect.left - containerRect.left + rect.width / 2;
        const y = rect.top - containerRect.top + rect.height / 2;
        measuredPoints.push({ x, y });
      }
    });

    if (measuredPoints.length === 0) return;

    setPoints(measuredPoints);

    // Build dynamic top-to-down sweeping Bezier curve
    const p0 = measuredPoints[0];
    const isDesktop = containerWidth >= 768;

    // Start above first milestone
    const startX = isDesktop ? p0.x + 30 : p0.x;
    const startY = Math.max(10, p0.y - 120);

    let d = `M ${startX} ${startY}`;

    // Curve down into first milestone anchor
    const cp0Y = startY + (p0.y - startY) * 0.5;
    d += ` C ${startX} ${cp0Y}, ${p0.x} ${cp0Y}, ${p0.x} ${p0.y}`;

    // Connect remaining points with wide sweeping diagonal curves across the canvas
    for (let i = 0; i < measuredPoints.length - 1; i++) {
      const curr = measuredPoints[i];
      const next = measuredPoints[i + 1];

      // Smooth diagonal Bezier sweep between alternating sides
      const deltaY = next.y - curr.y;
      const cp1Y = curr.y + deltaY * 0.4;
      const cp2Y = curr.y + deltaY * 0.6;

      d += ` C ${curr.x} ${cp1Y}, ${next.x} ${cp2Y}, ${next.x} ${next.y}`;
    }

    // Exit curve below last milestone
    const lastP = measuredPoints[measuredPoints.length - 1];
    const endX = isDesktop ? containerWidth / 2 : lastP.x;
    const endY = Math.min(containerHeight - 20, lastP.y + 110);
    const endCpY = lastP.y + (endY - lastP.y) * 0.5;
    d += ` C ${lastP.x} ${endCpY}, ${endX} ${endCpY}, ${endX} ${endY}`;

    setPathData(d);
  }, []);

  // Recalculate coordinates on mount, resize, filter changes
  useEffect(() => {
    const timer = setTimeout(calculatePath, 150);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        calculatePath();
      });
      resizeObserver.observe(containerRef.current);
    }

    const handleResize = () => calculatePath();
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [calculatePath, filter]);

  // GSAP Top-to-Down ScrollTrigger Animation
  useGSAP(
    () => {
      if (!pathRef.current || !containerRef.current || !pathData) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const path = pathRef.current;
        if (!path) return;

        const pathLength = path.getTotalLength();

        // Initialize path stroke dash offset
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        // Initialize photon head at start of path
        const startPt = path.getPointAtLength(0);
        if (photonRef.current && photonGlowRef.current) {
          gsap.set([photonRef.current, photonGlowRef.current], {
            cx: startPt.x,
            cy: startPt.y,
            opacity: 0,
          });
        }

        // Top-to-Down drawing line linked directly to vertical scroll
        const scrollTween = gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 75%',
            scrub: 0.8,
            onUpdate: (self) => {
              const progress = self.progress;
              const currentLength = progress * pathLength;

              if (path && photonRef.current && photonGlowRef.current) {
                if (currentLength > 5) {
                  const pt = path.getPointAtLength(currentLength);
                  gsap.set([photonRef.current, photonGlowRef.current], {
                    cx: pt.x,
                    cy: pt.y,
                    opacity: 1,
                  });
                } else {
                  gsap.set([photonRef.current, photonGlowRef.current], {
                    opacity: 0,
                  });
                }
              }

              // Update active milestone based on scroll progress
              const activeIndex = Math.min(
                displayedMilestones.length - 1,
                Math.floor(progress * displayedMilestones.length)
              );
              setActiveMilestoneIdx(activeIndex);
            },
          },
        });

        // Ambient pulse on photon glow
        if (photonGlowRef.current) {
          gsap.to(photonGlowRef.current, {
            r: 16,
            opacity: 0.4,
            duration: 0.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }

        return () => {
          scrollTween.kill();
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (pathRef.current) {
          gsap.set(pathRef.current, { strokeDashoffset: 0 });
        }
      });

      return () => mm.revert();
    },
    { dependencies: [pathData, displayedMilestones.length], scope: containerRef }
  );

  // Auto-Simulation: cycle through milestones smoothly
  const toggleSimulation = () => {
    if (isSimulating) {
      if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
      setIsSimulating(false);
    } else {
      setIsSimulating(true);
      let step = (activeMilestoneIdx + 1) % displayedMilestones.length;
      setActiveMilestoneIdx(step);
      scrollToMilestone(step);

      simulationIntervalRef.current = setInterval(() => {
        step = (step + 1) % displayedMilestones.length;
        setActiveMilestoneIdx(step);
        scrollToMilestone(step);
      }, 3500);
    }
  };

  const scrollToMilestone = (idx: number) => {
    const el = document.getElementById(`milestone-card-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleReset = () => {
    if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
    setIsSimulating(false);
    setActiveMilestoneIdx(0);
    scrollToMilestone(0);
  };

  return (
    <div className="space-y-10 relative">
      {/* Header & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E4E4E7]">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4A6163] font-semibold">
            <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Integrated Evolution & Production Trajectory</span>
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] leading-tight">
            The AI Engineering Journey
          </h3>
          <p className="text-xs sm:text-sm text-[#52525B] max-w-2xl leading-relaxed">
            Combining rigorous academic foundations in computational science with hands-on production engineering of agentic systems at FISTA Solutions.
          </p>
        </div>

        {/* Action Controls & Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          {/* Filter Pills */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] shadow-2xs">
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setActiveMilestoneIdx(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#F9A66C] text-[#18181B] shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              Full Trajectory ({JOURNEY_MILESTONES.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('industry');
                setActiveMilestoneIdx(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                filter === 'industry'
                  ? 'bg-[#F9A66C] text-[#18181B] shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              Industry (AI)
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('academic');
                setActiveMilestoneIdx(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                filter === 'academic'
                  ? 'bg-[#F9A66C] text-[#18181B] shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              Academic
            </button>
          </div>

          {/* Simulate Auto-Flow */}
          <button
            type="button"
            onClick={toggleSimulation}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer shadow-xs active:scale-95 ${
              isSimulating
                ? 'bg-[#F17A7E] text-white hover:bg-[#e0696d] shadow-[#F17A7E]/20'
                : 'bg-[#F9A66C] text-[#18181B] hover:bg-[#F17A7E] hover:text-white shadow-[#F9A66C]/20'
            }`}
          >
            {isSimulating ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Simulate Flow</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Reset to Start"
            aria-label="Reset Journey"
            className="p-1.5 rounded-xl border border-[#E4E4E7] text-[#52525B] hover:bg-[#F9FAF4] hover:text-[#18181B] hover:border-[#D4D4D8] transition-colors cursor-pointer active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Quick Year Navigation Steppers */}
          <div className="hidden sm:flex items-center gap-1 pl-2 border-l border-[#E4E4E7]">
            {displayedMilestones.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (isSimulating && simulationIntervalRef.current) {
                    clearInterval(simulationIntervalRef.current);
                    setIsSimulating(false);
                  }
                  setActiveMilestoneIdx(idx);
                  scrollToMilestone(idx);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all duration-150 cursor-pointer ${
                  activeMilestoneIdx === idx
                    ? 'bg-[#F9A66C] text-[#18181B] shadow-xs scale-105'
                    : 'bg-[#F9FAF4] text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5]'
                }`}
              >
                {m.yearDisplay}
              </button>
            ))}
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#4A6163] bg-[#F9A66C]/20 px-2.5 py-1.5 rounded-full border border-[#F9A66C]/30">
            <ArrowDown className="w-3 h-3 text-[#4A6163] animate-bounce" />
            <span>Top-to-Down Flow</span>
          </span>
        </div>
      </div>

      {/* Main Timeline Workspace with Alternating Cards & Vertical SVG Circuit */}
      <div
        ref={containerRef}
        className="relative w-full py-8 sm:py-12"
      >
        {/* Full-Height Vertical SVG Overlay for Smooth Path Drawing */}
        <svg
          ref={svgRef}
          width={svgDimensions.width}
          height={svgDimensions.height}
          viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
          className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
        >
          <defs>
            {/* Multi-Stop Vertical Top-to-Down Journey Gradient */}
            <linearGradient id="verticalJourneyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4A6163" />
              <stop offset="35%" stopColor="#F9A66C" />
              <stop offset="70%" stopColor="#FFC94B" />
              <stop offset="100%" stopColor="#F17A7E" />
            </linearGradient>

            {/* Radiant Photon Glow */}
            <radialGradient id="photonRadialGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#FFC94B" />
              <stop offset="100%" stopColor="#F9A66C" />
            </radialGradient>

            {/* Glowing Drop Shadow for Line */}
            <filter id="circuitGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#F9A66C" floodOpacity="0.5" />
            </filter>
          </defs>

          {pathData && (
            <>
              {/* Background Technical Guide Track (Muted Dashed Path) */}
              <path
                ref={guidePathRef}
                d={pathData}
                stroke="#E4E4E7"
                strokeWidth="4"
                strokeDasharray="6 8"
                strokeLinecap="round"
                fill="none"
                opacity="0.8"
              />

              {/* Active Animated GSAP Drawing Line (Top-to-Down) */}
              <path
                ref={pathRef}
                d={pathData}
                stroke="url(#verticalJourneyGradient)"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
                filter="url(#circuitGlow)"
              />

              {/* Traveling Photon Leading Edge Head */}
              <circle
                ref={photonGlowRef}
                cx="0"
                cy="0"
                r="12"
                fill="#FFC94B"
                opacity="0.5"
                className="pointer-events-none"
              />
              <circle
                ref={photonRef}
                cx="0"
                cy="0"
                r="6.5"
                fill="#FFFFFF"
                stroke="#F9A66C"
                strokeWidth="2.5"
                className="pointer-events-none shadow-md"
              />

              {/* Fixed Waypoint Circuit Rings at Each Measured Anchor */}
              {points.map((pt, idx) => {
                const isReached = activeMilestoneIdx >= idx;
                const isCurrent = activeMilestoneIdx === idx;

                return (
                  <g key={`waypoint-${idx}`} className="transition-all duration-300">
                    {/* Animated Radar Ripple on Current Active Station */}
                    {isCurrent && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="24"
                        stroke="#F9A66C"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                        fill="none"
                        opacity="0.6"
                        className="animate-spin"
                        style={{
                          transformOrigin: `${pt.x}px ${pt.y}px`,
                          animationDuration: '6s',
                        }}
                      />
                    )}

                    {/* Outer Node Ring */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isCurrent ? '14' : '10'}
                      fill="#FFFFFF"
                      stroke={isReached ? '#F9A66C' : '#D4D4D8'}
                      strokeWidth={isCurrent ? '3' : '2'}
                      className="transition-all duration-300"
                    />

                    {/* Inner Core Light */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isCurrent ? '6.5' : '4.5'}
                      fill={isReached ? (isCurrent ? '#FFC94B' : '#F9A66C') : '#E4E4E7'}
                      className="transition-colors duration-300"
                    />
                  </g>
                );
              })}
            </>
          )}
        </svg>

        {/* Alternating Milestone Cards Container */}
        <div className="space-y-16 sm:space-y-24 lg:space-y-28 relative z-20">
          {displayedMilestones.map((milestone, idx) => {
            const isRightSide = milestone.side === 'right';
            const isSelected = activeMilestoneIdx === idx;

            return (
              <div
                key={milestone.id}
                id={`milestone-card-${idx}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center scroll-mt-24 sm:scroll-mt-32"
              >
                {/* Left Slot (Col 1-5 on Desktop) */}
                <div
                  className={`col-span-12 md:col-span-6 lg:col-span-5 ${
                    isRightSide ? 'hidden md:block' : ''
                  }`}
                >
                  {!isRightSide && (
                    <MilestoneCard
                      milestone={milestone}
                      isSelected={isSelected}
                      anchorRef={(el) => {
                        anchorRefs.current[idx] = el;
                      }}
                      onSelect={() => setActiveMilestoneIdx(idx)}
                      anchorPosition="right"
                    />
                  )}
                </div>

                {/* Center 2-Col Gap Spacer on Desktop */}
                <div className="hidden lg:block lg:col-span-2 pointer-events-none" />

                {/* Right Slot (Col 8-12 on Desktop) */}
                <div
                  className={`col-span-12 md:col-span-6 lg:col-span-5 ${
                    !isRightSide ? 'hidden md:block' : ''
                  }`}
                >
                  {isRightSide && (
                    <MilestoneCard
                      milestone={milestone}
                      isSelected={isSelected}
                      anchorRef={(el) => {
                        anchorRefs.current[idx] = el;
                      }}
                      onSelect={() => setActiveMilestoneIdx(idx)}
                      anchorPosition="left"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Subcomponent: High-Impact Differentiated Milestone Card with rich stage information
interface MilestoneCardProps {
  milestone: JourneyMilestone;
  isSelected: boolean;
  anchorRef: (el: HTMLDivElement | null) => void;
  onSelect: () => void;
  anchorPosition: 'left' | 'right';
}

function MilestoneCard({
  milestone,
  isSelected,
  anchorRef,
  onSelect,
  anchorPosition,
}: MilestoneCardProps) {
  const isHighlighted = Boolean(milestone.highlightCard);

  return (
    <div
      onClick={onSelect}
      className={`group relative w-full rounded-3xl bg-[#FFFFFF] border p-6 sm:p-8 space-y-6 transition-all duration-400 cursor-pointer overflow-hidden ${
        isHighlighted
          ? isSelected
            ? 'border-[#F9A66C] shadow-2xl ring-2 ring-[#F9A66C]/40 scale-[1.01] -translate-y-1'
            : 'border-[#F9A66C]/50 shadow-xl hover:shadow-2xl hover:border-[#F9A66C] hover:-translate-y-1'
          : isSelected
          ? 'border-[#F9A66C] shadow-2xl ring-2 ring-[#F9A66C]/30 scale-[1.01] -translate-y-1'
          : 'border-[#E4E4E7] shadow-lg hover:shadow-2xl hover:border-[#F9A66C]/50 hover:-translate-y-1'
      }`}
    >
      {/* Anchor Dot Ref used to calculate SVG path connection */}
      <div
        ref={anchorRef}
        className={`absolute bottom-10 sm:bottom-12 w-4 h-4 rounded-full pointer-events-none z-30 ${
          anchorPosition === 'right' ? '-right-2.5 sm:-right-3' : '-left-2.5 sm:-left-3'
        }`}
      />

      {/* Side Ambient Accent Rail */}
      <div
        className={`absolute top-6 bottom-10 w-[3px] rounded-full transition-opacity duration-300 ${
          anchorPosition === 'right' ? '-right-[1px]' : '-left-[1px]'
        } ${
          isSelected
            ? 'bg-gradient-to-b from-[#F9A66C] via-[#FFC94B] to-[#F17A7E] opacity-100'
            : 'bg-[#E4E4E7] opacity-60 group-hover:opacity-100 group-hover:bg-[#F9A66C]/50'
        }`}
      />

      {/* Top Ambient Highlight Gradient */}
      <div
        className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r transition-opacity duration-300 ${
          isSelected || isHighlighted
            ? 'from-[#F9A66C] via-[#FFC94B] to-[#F17A7E] opacity-100'
            : 'from-[#F9A66C]/40 via-amber-400/40 to-transparent opacity-0 group-hover:opacity-100'
        }`}
      />

      {/* Background Ghost Watermark */}
      <div
        className="absolute -right-4 -bottom-4 text-[5rem] sm:text-[7rem] font-mono font-black text-[#18181B]/[0.03] select-none pointer-events-none leading-none tracking-tighter"
        aria-hidden="true"
      >
        {milestone.yearDisplay}
      </div>

      {/* Card Header: Organization / Stage Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E4E4E7]/80">
        <div className="flex items-center gap-3">
          {milestone.orgInitials ? (
            <span
              className={`w-10 h-10 rounded-xl text-white font-mono font-bold flex items-center justify-center text-sm shadow-xs ${
                milestone.orgBg || 'bg-[#4A6163] text-white'
              }`}
            >
              {milestone.orgInitials}
            </span>
          ) : (
            <span className="w-10 h-10 rounded-xl bg-[#F9A66C]/20 text-[#4A6163] font-mono font-bold flex items-center justify-center text-sm">
              {milestone.number}
            </span>
          )}

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4A6163]">
                {milestone.stageNumber}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            {milestone.organization ? (
              <h4 className="text-lg sm:text-xl font-bold text-[#18181B] tracking-tight">
                {milestone.organization}
              </h4>
            ) : (
              <h4 className="text-lg sm:text-xl font-bold text-[#18181B] tracking-tight">
                {milestone.title}
              </h4>
            )}
          </div>
        </div>

        {/* Badges on Right */}
        <div className="flex items-center gap-2 flex-wrap">
          {milestone.typeBadge && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-lg bg-[#F9A66C]/20 text-[#4A6163] border border-[#F9A66C]/30 font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              {milestone.typeBadge}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-lg bg-[#F9FAF4] text-[#18181B] border border-[#E4E4E7]">
            <Calendar className="w-3.5 h-3.5 text-[#4A6163]" />
            {milestone.period}
          </span>
        </div>
      </div>

      {/* Role / Degree Title & Focus Subtitle */}
      <div className="space-y-1 pt-1">
        <h3 className="text-xl sm:text-2xl font-bold text-[#18181B] tracking-tight group-hover:text-[#4A6163] transition-colors">
          {milestone.roleOrDegree || milestone.title}
        </h3>
        {(milestone.location || milestone.focusSubtitle) && (
          <p className="text-xs sm:text-sm text-[#52525B] flex flex-wrap items-center gap-1.5">
            {milestone.location && (
              <>
                <MapPin className="w-3.5 h-3.5 text-[#4A6163]" />
                <span>{milestone.location}</span>
                <span>·</span>
              </>
            )}
            <span className="text-[#4A6163] font-medium">{milestone.focusSubtitle || milestone.tagline}</span>
          </p>
        )}
      </div>

      {/* 3-Column Architectural Impact Tiles (e.g. FISTA Solutions) */}
      {milestone.focusTiles && milestone.focusTiles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 py-2">
          {milestone.focusTiles.map((tile, tIdx) => {
            const TileIcon = tile.icon;
            return (
              <div
                key={tIdx}
                className="p-4 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] space-y-1 hover:border-[#F9A66C]/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
                  <TileIcon className="w-4 h-4 text-[#4A6163]" />
                  <span>{tile.title}</span>
                </div>
                <p className="text-[11px] text-[#52525B] leading-relaxed">
                  {tile.description}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Narrative Summary */}
      <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
        {milestone.narrative}
      </p>

      {/* Core Shipped Deliverables (Numbered Grid for high visual impact) */}
      <div className="space-y-3 pt-1">
        <h5 className="text-xs font-mono uppercase tracking-wider text-[#52525B] font-semibold">
          {milestone.deliverablesTitle || 'Core Shipped Deliverables'}
        </h5>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {milestone.milestones.map((item, i) => (
            <div
              key={i}
              className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] flex items-start gap-2.5 text-xs sm:text-sm text-[#18181B] leading-relaxed shadow-2xs hover:border-[#F9A66C]/50 transition-colors"
            >
              <span className="w-5 h-5 rounded-md bg-[#F9A66C]/20 text-[#4A6163] flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-mono font-bold">
                0{i + 1}
              </span>
              <span className="text-pretty text-[#52525B]">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Chips */}
      <div className="space-y-2 pt-2 border-t border-[#E4E4E7]/80">
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#71717A] font-semibold block">
          {milestone.toolsTitle || 'Production Stack & Tools'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {milestone.tools.map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-[#F9FAF4] border border-[#E4E4E7] text-[#18181B] hover:border-[#F9A66C] hover:bg-[#F9A66C]/15 hover:text-[#4A6163] transition-all hover:scale-105"
            >
              <Terminal className="w-2.5 h-2.5 text-[#4A6163]" />
              <span>{tool}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Live Readiness Metric + Action Button */}
      <div className="pt-4 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Metric Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#71717A]">
            <Activity className="w-3 h-3 text-[#4A6163]" />
            <span>{milestone.metric.label}:</span>
            <span className="font-bold text-[#18181B]">{milestone.metric.value}</span>
          </div>
          <div className="w-36 h-1.5 bg-[#E4E4E7] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#F9A66C] via-[#FFC94B] to-[#F17A7E] rounded-full transition-all duration-700 ease-out"
              style={{ width: `${milestone.metric.progress}%` }}
            />
          </div>
        </div>

        {/* Project Link or Action Button */}
        {milestone.connectedProject ? (
          <Link
            href={`/projects/${milestone.connectedProject.slug}`}
            className="group/btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#F9A66C]/20 text-[#4A6163] hover:bg-[#F9A66C] hover:text-[#18181B] transition-all duration-200 shadow-2xs active:scale-95"
          >
            <span>Explore Architecture</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
        ) : (
          <span className="text-[11px] font-mono text-[#71717A] flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#4A6163]" />
            <span>Foundation Built</span>
          </span>
        )}
      </div>
    </div>
  );
}
