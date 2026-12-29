'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronDown,
  Layers,
} from 'lucide-react';

interface SkillCategory {
  id: string;
  title: string;
  column: 'mid' | 'right';
  skills: string[];
  connectsFrom?: string; // 'root' (default) or middle-column category id
}

const CATEGORIES: SkillCategory[] = [
  // ── Middle Tier (connects directly from Central Node) ──
  {
    id: 'agentic-ai',
    title: 'AGENTIC AI & ORCHESTRATION',
    column: 'mid',
    skills: [
      'OpenAI Agents SDK',
      'LangGraph',
      'LangChain',
      'MCP',
      'Multi-Agent Systems',
      'Tool Calling',
      'Human-in-the-Loop',
    ],
  },
  {
    id: 'llms',
    title: 'LLMS & GENERATIVE AI',
    column: 'mid',
    skills: [
      'OpenAI',
      'Gemini',
      'Claude',
      'Prompt Engineering',
      'Structured Outputs',
      'RAG',
      'Embeddings',
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND ENGINEERING',
    column: 'mid',
    skills: [
      'FastAPI',
      'Node.js',
      'REST APIs',
      'AsyncIO',
      'WebSockets',
      'PostgreSQL',
    ],
  },
  {
    id: 'deployment',
    title: 'DEPLOYMENT & INFRASTRUCTURE',
    column: 'mid',
    skills: [
      'Docker',
      'Git',
      'GitHub',
      'CI/CD',
      'Railway',
      'Vercel',
      'Cloud Deployment',
    ],
  },

  // ── Right Tier (branches from Middle Tier for non-crossing flow) ──
  {
    id: 'retrieval',
    title: 'RETRIEVAL & KNOWLEDGE SYSTEMS',
    column: 'right',
    connectsFrom: 'agentic-ai',
    skills: [
      'pgvector',
      'ChromaDB',
      'Vector Search',
      'Hybrid Search',
      'Document Processing',
    ],
  },
  {
    id: 'integrations',
    title: 'BUSINESS INTEGRATIONS & AUTOMATION',
    column: 'right',
    connectsFrom: 'llms',
    skills: [
      'Gmail API',
      'Google Sheets',
      'Notion API',
      'OAuth',
      'Vapi',
      'Deepgram',
      'ElevenLabs',
    ],
  },
  {
    id: 'programming',
    title: 'PROGRAMMING LANGUAGES',
    column: 'right',
    connectsFrom: 'backend',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'FRONTEND ENGINEERING',
    column: 'right',
    connectsFrom: 'deployment',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'GSAP'],
  },
];

interface ConnectionPoint {
  x: number;
  y: number;
}

interface PathDefinition {
  id: string;
  d: string;
  dot: { x: number; y: number };
  targetId: string;
  parentId?: string;
}

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rootNodeRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const [paths, setPaths] = useState<PathDefinition[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSkill, setActiveSkill] = useState<{ catId: string; skill: string } | null>(null);

  // All categories expanded by default on desktop; users can collapse/expand any category
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CATEGORIES.map((c) => [c.id, true]))
  );

  // On mobile, start with first 2 categories expanded for clean scannability
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({
    'agentic-ai': true,
    llms: true,
  });

  const toggleDesktopCategory = (id: string) => {
    setExpandedCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMobileCategory = (id: string) => {
    setMobileExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Determine whether a path is part of the active highlighted chain (including parent branch!)
  const isPathHighlighted = (path: PathDefinition): boolean => {
    const currentId = activeSkill?.catId || activeCategory;
    if (!currentId) return false;
    if (path.targetId === currentId) return true;

    // If a right-column category is active, also highlight its parent middle-column path from root
    const activeCat = CATEGORIES.find((c) => c.id === currentId);
    if (activeCat?.connectsFrom && path.targetId === activeCat.connectsFrom) {
      return true;
    }

    // If a middle-column category is active, also highlight its direct child branch
    if (path.parentId === currentId) {
      return true;
    }

    return false;
  };

  // Compute smooth cubic bezier paths connecting the central node and categories
  const updatePaths = useCallback(() => {
    if (!containerRef.current || !rootNodeRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    if (containerRect.width === 0) return; // Hidden on mobile

    const rootRect = rootNodeRef.current.getBoundingClientRect();

    // Origin point: center-right edge of the central AI Engineering Stack hub
    const rootOrigin: ConnectionPoint = {
      x: rootRect.right - containerRect.left,
      y: rootRect.top - containerRect.top + rootRect.height / 2,
    };

    const newPaths: PathDefinition[] = [];

    CATEGORIES.forEach((cat) => {
      const pillEl = pillRefs.current[cat.id];
      if (!pillEl) return;

      const pillRect = pillEl.getBoundingClientRect();

      // Target point: center-left edge of the category pill
      const targetPoint: ConnectionPoint = {
        x: pillRect.left - containerRect.left,
        y: pillRect.top - containerRect.top + pillRect.height / 2,
      };

      // Starting point: central hub or parent middle-tier category
      let startPoint = rootOrigin;
      if (cat.connectsFrom && pillRefs.current[cat.connectsFrom]) {
        const parentRect = pillRefs.current[cat.connectsFrom]!.getBoundingClientRect();
        startPoint = {
          x: parentRect.right - containerRect.left,
          y: parentRect.top - containerRect.top + parentRect.height / 2,
        };
      }

      const dx = targetPoint.x - startPoint.x;

      let cp1x: number;
      let cp1y: number;
      let cp2x: number;
      let cp2y: number;

      if (cat.id === 'agentic-ai') {
        // Gentle upward arch near the root node
        cp1x = startPoint.x + dx * 0.25;
        cp1y = startPoint.y - 110;
        cp2x = targetPoint.x - dx * 0.45;
        cp2y = targetPoint.y;
      } else if (cat.connectsFrom) {
        // Smooth horizontal S-curve from middle tier to right tier
        cp1x = startPoint.x + dx * 0.5;
        cp1y = startPoint.y;
        cp2x = targetPoint.x - dx * 0.5;
        cp2y = targetPoint.y;
      } else {
        // Smooth S-curve branching from central hub
        cp1x = startPoint.x + dx * 0.48;
        cp1y = startPoint.y;
        cp2x = targetPoint.x - dx * 0.52;
        cp2y = targetPoint.y;
      }

      const pathData = `M ${startPoint.x} ${startPoint.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${targetPoint.x} ${targetPoint.y}`;

      // Waypoint dot along the curve (t = 0.45)
      const t = 0.45;
      const oneMinusT = 1 - t;
      const dotX =
        oneMinusT * oneMinusT * oneMinusT * startPoint.x +
        3 * oneMinusT * oneMinusT * t * cp1x +
        3 * oneMinusT * t * t * cp2x +
        t * t * t * targetPoint.x;
      const dotY =
        oneMinusT * oneMinusT * oneMinusT * startPoint.y +
        3 * oneMinusT * oneMinusT * t * cp1y +
        3 * oneMinusT * t * t * cp2y +
        t * t * t * targetPoint.y;

      newPaths.push({
        id: cat.id,
        d: pathData,
        dot: { x: dotX, y: dotY },
        targetId: cat.id,
        parentId: cat.connectsFrom,
      });
    });

    setPaths(newPaths);
  }, []);

  // Recompute SVG connections on mount, resize, and whenever categories expand/collapse
  useEffect(() => {
    const raf = requestAnimationFrame(updatePaths);
    const timer = setTimeout(updatePaths, 260);

    const observer = new ResizeObserver(() => {
      requestAnimationFrame(updatePaths);
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener('resize', updatePaths);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', updatePaths);
    };
  }, [updatePaths, expandedCategories]);

  const midCategories = CATEGORIES.filter((c) => c.column === 'mid');
  const rightCategories = CATEGORIES.filter((c) => c.column === 'right');

  const currentFocusId = activeSkill?.catId || activeCategory;

  const renderDesktopCategory = (cat: SkillCategory) => {
    const isExpanded = Boolean(expandedCategories[cat.id]);
    const isActive =
      currentFocusId === cat.id ||
      (cat.connectsFrom && currentFocusId === cat.connectsFrom) ||
      Boolean(
        currentFocusId &&
          CATEGORIES.find((c) => c.id === currentFocusId)?.connectsFrom === cat.id
      );

    return (
      <div
        key={cat.id}
        onMouseEnter={() => setActiveCategory(cat.id)}
        onMouseLeave={() => setActiveCategory(null)}
        className="space-y-3 transition-all duration-300"
      >
        {/* Clickable Expandable Category Node Pill */}
        <button
          ref={(el) => {
            pillRefs.current[cat.id] = el;
          }}
          type="button"
          onClick={() => toggleDesktopCategory(cat.id)}
          aria-expanded={isExpanded}
          className={`group/pill inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
            isActive
              ? 'bg-[#FFF7ED] border-[#F97316] text-[#18181B] shadow-md shadow-[#F97316]/15 scale-[1.02]'
              : 'bg-[#FFFFFF] border-[#E4E4E7] text-[#18181B] shadow-2xs hover:border-[#F97316]/70 hover:bg-[#FFF7ED]/60'
          }`}
        >
          {/* Connection status LED */}
          <span
            aria-hidden="true"
            className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-200 ${
              isActive ? 'bg-[#F97316] shadow-[0_0_8px_#F97316]' : 'bg-[#4A6163]/60'
            }`}
          />

          <span className="font-mono font-bold text-xs xl:text-[13px] tracking-wide text-[#18181B]">
            {cat.title}
          </span>

          <ChevronDown
            className={`w-4 h-4 text-[#52525B] transition-transform duration-200 shrink-0 ${
              isExpanded ? 'rotate-180 text-[#EA580C]' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Expandable Technology Nodes + Related Project Links */}
        {isExpanded && (
          <div className="pl-3.5 xl:pl-4 space-y-2.5 animate-content-fade">
            {/* Hoverable Technology Nodes */}
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill) => {
                const isSkillHovered =
                  activeSkill?.catId === cat.id && activeSkill?.skill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onMouseEnter={() => setActiveSkill({ catId: cat.id, skill })}
                    onMouseLeave={() => setActiveSkill(null)}
                    onFocus={() => setActiveSkill({ catId: cat.id, skill })}
                    onBlur={() => setActiveSkill(null)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium border transition-all duration-150 cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                      isSkillHovered
                        ? 'bg-[#FFF7ED] border-[#F97316] text-[#C2410C] font-semibold -translate-y-0.5 shadow-sm shadow-[#F97316]/20'
                        : isActive
                          ? 'bg-[#FFFFFF] border-[#FDBA74]/70 text-[#18181B] hover:border-[#F97316]'
                          : 'bg-[#FFFFFF] border-[#E4E4E7] text-[#3F3F46] hover:border-[#F97316]/60 hover:text-[#18181B]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isSkillHovered
                          ? 'bg-[#F97316]'
                          : isActive
                            ? 'bg-[#F9A66C]'
                            : 'bg-[#D4D4D8]'
                      }`}
                    />
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 lg:py-36 bg-[#F9FAF4] border-t border-[#E4E4E7] relative overflow-hidden scroll-mt-16 sm:scroll-mt-20"
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#18181B_1px,transparent_1px)] [background-size:28px_28px]"
      />

      <div className="content-container relative z-10 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B] text-balance"
          >
            AI Engineering Stack
          </h2>
          <p className="text-base sm:text-lg text-[#52525B] text-pretty">
            An interactive map of the technologies I use to build, integrate, and deploy intelligent AI systems for real-world business workflows.
          </p>
        </div>

        {/* ─── DESKTOP INTERACTIVE ARCHITECTURE MAP ─── */}
        <div
          ref={containerRef}
          className="relative hidden lg:block w-full rounded-3xl bg-[#F9FAF4] py-8 px-2 lg:py-10 lg:px-4 overflow-visible"
        >
          {/* Animated SVG Connector Layer */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
          >
            {paths.map((p) => {
              const isHighlighted = isPathHighlighted(p);
              const hasActiveSelection = Boolean(currentFocusId);

              return (
                <g key={p.id}>
                  {/* Single Unified Connector Line */}
                  <path
                    d={p.d}
                    fill="none"
                    stroke={isHighlighted ? '#F97316' : '#4A6163'}
                    strokeWidth={isHighlighted ? '2.5' : '1.5'}
                    strokeDasharray={isHighlighted ? '8 6' : undefined}
                    strokeOpacity={
                      isHighlighted ? 1 : hasActiveSelection ? 0.2 : 0.55
                    }
                    strokeLinecap="round"
                    className={`${
                      isHighlighted ? 'animate-svg-flow' : ''
                    } transition-[stroke,stroke-opacity] duration-200`}
                  />

                  {/* Waypoint Dot on Curve */}
                  <circle
                    cx={p.dot.x}
                    cy={p.dot.y}
                    r={isHighlighted ? '4.5' : '3.5'}
                    fill={isHighlighted ? '#EA580C' : '#F9A66C'}
                    fillOpacity={hasActiveSelection && !isHighlighted ? 0.25 : 1}
                    className="transition-[fill,fill-opacity] duration-200"
                  />
                </g>
              );
            })}
          </svg>

          {/* 3-Column Visual Grid: Central Hub -> Middle Tier -> Right Tier */}
          <div className="relative z-10 grid grid-cols-12 gap-6 xl:gap-8 items-center min-h-[760px]">
            {/* ════ LEFT COLUMN: CENTRAL ROOT NODE ════ */}
            <div className="col-span-3 flex items-center justify-start">
              <div
                ref={rootNodeRef}
                className={`group relative px-6 py-5 xl:px-7 xl:py-6 rounded-2xl bg-[#FFFFFF] border-2 transition-all duration-300 cursor-default ${
                  currentFocusId
                    ? 'border-[#F97316] shadow-lg shadow-[#F97316]/15'
                    : 'border-[#4A6163] shadow-sm hover:border-[#F97316] hover:shadow-md'
                }`}
              >
                <div className="space-y-1.5 text-left">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#EA580C] font-semibold">
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Core Hub</span>
                  </div>
                  <h3 className="font-bold text-lg xl:text-xl tracking-tight text-[#18181B] font-mono leading-snug">
                    AI Engineering Stack
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#4A6163] font-semibold">
                    Core Capabilities
                  </p>
                </div>

                {/* Connector origin dot */}
                <div
                  aria-hidden="true"
                  className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#FFFFFF] shadow-xs transition-colors duration-200 ${
                    currentFocusId ? 'bg-[#F97316]' : 'bg-[#F9A66C]'
                  }`}
                />
              </div>
            </div>

            {/* ════ MIDDLE COLUMN (4 Core Capabilities) ════ */}
            <div className="col-span-4 space-y-10 pl-4 xl:pl-8">
              {midCategories.map((cat) => renderDesktopCategory(cat))}
            </div>

            {/* ════ RIGHT COLUMN (4 Branching Capabilities) ════ */}
            <div className="col-span-5 space-y-10 pl-10 xl:pl-16">
              {rightCategories.map((cat) => renderDesktopCategory(cat))}
            </div>
          </div>
        </div>

        {/* ─── RESPONSIVE MOBILE / TABLET INTERACTIVE TREE VIEW ─── */}
        <div className="block lg:hidden space-y-6">
          {/* Mobile Central Hub Card */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border-2 border-[#4A6163] shadow-xs flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#EA580C] font-semibold">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Core Hub</span>
              </div>
              <h3 className="font-bold text-lg font-mono text-[#18181B]">
                AI Engineering Stack
              </h3>
              <p className="font-mono text-xs text-[#52525B]">
                Tap any capability branch to explore tools
              </p>
            </div>
            <div className="w-3.5 h-3.5 rounded-full bg-[#F97316] shrink-0 shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
          </div>

          {/* Interactive Expandable Tree Branches */}
          <div className="space-y-4 relative pl-4 border-l-2 border-[#F97316]/35 ml-2.5">
            {CATEGORIES.map((cat) => {
              const isOpen = Boolean(mobileExpanded[cat.id]);

              return (
                <div key={cat.id} className="relative pl-5">
                  {/* Branch Waypoint Dot */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-4 w-3.5 h-3.5 rounded-full border-2 border-[#F9FAF4] transition-colors ${
                      isOpen
                        ? 'bg-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.6)]'
                        : 'bg-[#F9A66C]'
                    }`}
                  />

                  <div
                    className={`rounded-2xl border bg-[#FFFFFF] overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? 'border-[#F97316] shadow-md shadow-[#F97316]/10'
                        : 'border-[#E4E4E7] shadow-2xs'
                    }`}
                  >
                    {/* Accordion Trigger */}
                    <button
                      type="button"
                      onClick={() => toggleMobileCategory(cat.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-inset"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <h4 className="font-mono font-bold text-xs sm:text-sm tracking-wide text-[#18181B] truncate">
                          {cat.title}
                        </h4>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#EA580C]' : 'text-[#52525B]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Expandable Body */}
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 border-t border-[#F4F4F5] animate-content-fade">
                        <div className="flex flex-wrap gap-2 pt-2">
                          {cat.skills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F9FAF4] border border-[#E4E4E7] text-sm font-medium text-[#18181B]"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0" />
                              <span>{skill}</span>
                            </span>
                          ))}
                        </div>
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
