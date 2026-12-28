'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

interface SkillCategory {
  id: string;
  title: string;
  column: 'mid' | 'right';
  skills: string[];
  connectsFrom?: string; // 'root' (default) or category id like 'llms'
}

const CATEGORIES: SkillCategory[] = [
  // ── Middle Tier ──
  {
    id: 'programming',
    title: 'PROGRAMMING',
    column: 'mid',
    skills: ['Python', 'JavaScript', 'TypeScript', 'Node.js', 'Golang', 'C#', 'Java'],
  },
  {
    id: 'llms',
    title: 'LLMS & AGENTIC AI',
    column: 'mid',
    skills: [
      'LangGraph',
      'vLLM',
      'LangChain',
      'RAG (Retrieval-Augmented Generation)',
      'BGE / E5 Embeddings',
      'Reranking',
      'LoRA / PEFT',
      'DPO',
      'LLaMA 3',
      'Gemma',
      'Mistral',
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND & DISTRIBUTED SYSTEMS',
    column: 'mid',
    skills: [
      'FastAPI',
      'gRPC',
      'Kafka',
      'Redis Streams',
      'Microservices',
      'Asyncio',
      'PostgreSQL',
      'MySQL',
    ],
  },
  {
    id: 'devops',
    title: 'DEVOPS & CLOUD',
    column: 'mid',
    skills: [
      'Kubernetes',
      'Docker',
      'AWS (EC2, ECS, S3, Lambda, ECR)',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
      'CI/CD (GitHub Actions)',
      'CloudWatch',
    ],
  },

  // ── Right Tier ──
  {
    id: 'ml-dl',
    title: 'ML & DEEP LEARNING',
    column: 'right',
    skills: [
      'PyTorch',
      'TensorFlow',
      'HuggingFace Transformers',
      'ONNX Runtime',
      'OpenVINO',
      'YOLOv7',
      'Mask R-CNN',
      'LayoutLM',
    ],
  },
  {
    id: 'vector-search',
    title: 'VECTOR & SEARCH',
    column: 'right',
    connectsFrom: 'llms',
    skills: [
      'Qdrant',
      'FAISS',
      'Elasticsearch',
      'ChromaDB',
      'Hybrid Search (BM25 + Vector)',
    ],
  },
  {
    id: 'frontend',
    title: 'FRONTEND',
    column: 'right',
    skills: ['React', 'TypeScript', 'TailwindCSS', 'Vite', 'Material-UI'],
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
}

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rootNodeRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [paths, setPaths] = useState<PathDefinition[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  // Compute smooth cubic bezier paths connecting the root node to the category pills
  const updatePaths = useCallback(() => {
    if (!containerRef.current || !rootNodeRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const rootRect = rootNodeRef.current.getBoundingClientRect();

    // Origin point: center-right edge of the AI Engineering root box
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

      // Determine starting point: either root or parent category (like LLMs -> Vector & Search)
      let startPoint = rootOrigin;
      if (cat.connectsFrom && pillRefs.current[cat.connectsFrom]) {
        const parentRect = pillRefs.current[cat.connectsFrom]!.getBoundingClientRect();
        startPoint = {
          x: parentRect.right - containerRect.left,
          y: parentRect.top - containerRect.top + parentRect.height / 2,
        };
      }

      const dx = targetPoint.x - startPoint.x;

      // Calculate control points for smooth bezier curve
      let cp1x: number;
      let cp1y: number;
      let cp2x: number;
      let cp2y: number;

      if (cat.id === 'ml-dl') {
        // High sweeping arch curving up and over LLM card without intersecting text
        cp1x = startPoint.x + dx * 0.16;
        cp1y = startPoint.y - 240;
        cp2x = targetPoint.x - dx * 0.38;
        cp2y = targetPoint.y - 20;
      } else if (cat.id === 'programming') {
        // Sweeping arch curving up near the root node, keeping well clear of the text below
        cp1x = startPoint.x + dx * 0.2;
        cp1y = startPoint.y - 140;
        cp2x = targetPoint.x - dx * 0.45;
        cp2y = targetPoint.y;
      } else if (cat.id === 'frontend') {
        // Route through the horizontal corridor between LLMs and Backend
        cp1x = startPoint.x + dx * 0.36;
        cp1y = startPoint.y + 20;
        cp2x = targetPoint.x - dx * 0.38;
        cp2y = targetPoint.y;
      } else if (cat.connectsFrom === 'llms') {
        // Direct branch from LLM card to Vector & Search
        cp1x = startPoint.x + dx * 0.5;
        cp1y = startPoint.y;
        cp2x = targetPoint.x - dx * 0.5;
        cp2y = targetPoint.y;
      } else {
        // S-curve branching from root
        cp1x = startPoint.x + dx * 0.48;
        cp1y = startPoint.y;
        cp2x = targetPoint.x - dx * 0.52;
        cp2y = targetPoint.y;
      }

      const pathData = `M ${startPoint.x} ${startPoint.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${targetPoint.x} ${targetPoint.y}`;

      // Calculate a waypoint dot position along the curve (at parametric t ≈ 0.42)
      const t = 0.42;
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
      });
    });

    setPaths(newPaths);
  }, []);

  useEffect(() => {
    // Initial compute
    const raf = requestAnimationFrame(updatePaths);

    // Recompute on window resize
    const handleResize = () => {
      updatePaths();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', updatePaths, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updatePaths);
    };
  }, [updatePaths]);

  // Re-run path calculation when fonts or layout settle
  useEffect(() => {
    const timer = setTimeout(updatePaths, 400);
    return () => clearTimeout(timer);
  }, [updatePaths]);

  const midCategories = CATEGORIES.filter((c) => c.column === 'mid');
  const rightCategories = CATEGORIES.filter((c) => c.column === 'right');

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 lg:py-36 bg-[#F9FAF4] border-t border-[#E4E4E7] relative overflow-hidden scroll-mt-16 sm:scroll-mt-20 select-none"
    >
      {/* Background Subtle Gradient & Mesh */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.025] bg-[radial-gradient(#18181B_1px,transparent_1px)] [background-size:28px_28px]"
      />

      <div className="content-container relative z-10 space-y-10 sm:space-y-14">
        {/* Section Header - perfectly matching Services and Contact alignment */}
        <div className="max-w-3xl space-y-4 mb-10 sm:mb-14">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E4E4E7] text-[#4A6163] text-xs font-mono font-semibold shadow-xs">
            <Code2 className="w-3.5 h-3.5 text-[#F9A66C]" />
            <span>PRODUCTION ARCHITECTURE // KNOWLEDGE GRAPH</span>
          </div> */}
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B] text-balance"
          >
            Skills & Engineering Production Stack
          </h2>
          <p className="text-base sm:text-lg text-[#52525B] text-pretty">
            Interactive architecture map of autonomous agent frameworks, retrieval pipelines, and production systems.
          </p>
        </div>

        {/* ─── DESKTOP MINDMAP CANVAS (Mindmap structure matching user reference, styled with portfolio palette) ─── */}
        <div
          ref={containerRef}
          className="relative hidden lg:block w-full min-h-[920px] rounded-3xl bg-[#F9FAF4] py-8 px-2 lg:py-10 lg:px-4 overflow-visible"
        >
          {/* SVG Connector Layer */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
          >
            {paths.map((p) => {
              const isCatActive = activeCategory === p.targetId;
              const hasActiveSelection = Boolean(activeCategory);

              return (
                <g key={p.id}>
                  {/* Glowing line on active hover */}
                  {isCatActive && (
                    <path
                      d={p.d}
                      fill="none"
                      stroke="#F9A66C"
                      strokeWidth="6"
                      strokeOpacity="0.3"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Main Branch Connector Line (Slate #4A6163 or Peach #F9A66C on hover) */}
                  <path
                    d={p.d}
                    fill="none"
                    stroke={isCatActive ? '#F9A66C' : '#4A6163'}
                    strokeWidth={isCatActive ? '2.5' : '1.75'}
                    strokeOpacity={hasActiveSelection && !isCatActive ? 0.25 : 0.75}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />

                  {/* Waypoint Dot on Curve (Peach Accent #F9A66C) */}
                  <circle
                    cx={p.dot.x}
                    cy={p.dot.y}
                    r={isCatActive ? '5' : '3.5'}
                    fill={isCatActive ? '#F17A7E' : '#F9A66C'}
                    fillOpacity={hasActiveSelection && !isCatActive ? 0.35 : 1}
                    className="transition-all duration-300"
                  />

                  {/* Outer Waypoint Ring on active hover */}
                  {isCatActive && (
                    <circle
                      cx={p.dot.x}
                      cy={p.dot.y}
                      r="8"
                      fill="none"
                      stroke="#F9A66C"
                      strokeWidth="1.5"
                      strokeOpacity="0.6"
                      className="animate-ping"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* 3-Column Visual Grid: Root Hub -> Mid Column -> Right Column */}
          <div className="relative z-10 grid grid-cols-12 gap-6 xl:gap-8 items-center min-h-[860px]">
            {/* ════ LEFT COLUMN: ROOT NODE (AI ENGINEERING / PRODUCTION STACK) ════ */}
            <div className="col-span-3 flex items-center justify-start">
              <div
                ref={rootNodeRef}
                className="group relative px-5 py-4 xl:px-7 xl:py-5 rounded-2xl bg-[#FFFFFF] border-2 border-[#4A6163] shadow-xs hover:shadow-md hover:border-[#F9A66C] transition-all duration-300 select-none cursor-default"
              >
                <div className="space-y-1 text-left">
                  <h3 className="font-bold text-base xl:text-lg tracking-tight text-[#18181B] font-mono whitespace-nowrap">
                    AI ENGINEERING
                  </h3>
                  <p className="font-mono text-[11px] xl:text-xs uppercase tracking-widest text-[#4A6163] font-semibold whitespace-nowrap">
                    PRODUCTION STACK
                  </p>
                </div>

                {/* Micro active indicator dot on right connector origin (Peach Accent) */}
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 rounded-full bg-[#F9A66C] border-2 border-[#FFFFFF] shadow-2xs"
                />
              </div>
            </div>

            {/* ════ MIDDLE COLUMN (Programming, LLMs & Agentic AI, Backend, DevOps) ════ */}
            <div className="col-span-4 space-y-12 pl-6 xl:pl-10">
              {midCategories.map((cat) => {
                const isCatActive = activeCategory === cat.id;

                return (
                  <div
                    key={cat.id}
                    onMouseEnter={() => setActiveCategory(cat.id)}
                    onMouseLeave={() => setActiveCategory(null)}
                    className="space-y-2.5 transition-all duration-300 group"
                  >
                    {/* Header Pill */}
                    <div
                      ref={(el) => {
                        pillRefs.current[cat.id] = el;
                      }}
                      className={`inline-block px-5 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer shadow-2xs ${isCatActive
                        ? 'bg-[#FDF2EB] border-[#F9A66C] text-[#18181B] scale-[1.02] shadow-xs'
                        : 'bg-[#FFFFFF] border-[#E4E4E7] text-[#18181B] hover:border-[#F9A66C]/60 hover:bg-[#FDF2EB]/40'
                        }`}
                    >
                      <h4 className="font-mono font-bold text-xs tracking-wider text-[#18181B]">
                        {cat.title}
                      </h4>
                    </div>

                    {/* Skill Items List */}
                    <ul className="space-y-1 pl-5 xl:pl-6 text-xs font-sans text-[#52525B]">
                      {cat.skills.map((skill) => (
                        <li
                          key={skill}
                          onMouseEnter={() => setActiveSkill(skill)}
                          onMouseLeave={() => setActiveSkill(null)}
                          className={`cursor-pointer transition-all duration-150 ${activeSkill === skill
                            ? 'text-[#F9A66C] font-semibold translate-x-1'
                            : 'hover:text-[#18181B]'
                            }`}
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* ════ RIGHT COLUMN (ML & Deep Learning, Vector & Search, Frontend) ════ */}
            <div className="col-span-5 space-y-20 pl-12 xl:pl-20">
              {rightCategories.map((cat) => {
                const isCatActive = activeCategory === cat.id;

                return (
                  <div
                    key={cat.id}
                    onMouseEnter={() => setActiveCategory(cat.id)}
                    onMouseLeave={() => setActiveCategory(null)}
                    className="space-y-2.5 transition-all duration-300 group"
                  >
                    {/* Header Pill */}
                    <div
                      ref={(el) => {
                        pillRefs.current[cat.id] = el;
                      }}
                      className={`inline-block px-5 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer shadow-2xs ${isCatActive
                        ? 'bg-[#FDF2EB] border-[#F9A66C] text-[#18181B] scale-[1.02] shadow-xs'
                        : 'bg-[#FFFFFF] border-[#E4E4E7] text-[#18181B] hover:border-[#F9A66C]/60 hover:bg-[#FDF2EB]/40'
                        }`}
                    >
                      <h4 className="font-mono font-bold text-xs tracking-wider text-[#18181B]">
                        {cat.title}
                      </h4>
                    </div>

                    {/* Skill Items List */}
                    <ul className="space-y-1 pl-5 xl:pl-6 text-xs font-sans text-[#52525B]">
                      {cat.skills.map((skill) => (
                        <li
                          key={skill}
                          onMouseEnter={() => setActiveSkill(skill)}
                          onMouseLeave={() => setActiveSkill(null)}
                          className={`cursor-pointer transition-all duration-150 ${activeSkill === skill
                            ? 'text-[#F9A66C] font-semibold translate-x-1'
                            : 'hover:text-[#18181B]'
                            }`}
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* ─── MOBILE / TABLET RESPONSIVE TREE VIEW ─── */}
        <div className="block lg:hidden space-y-8">
          {/* Mobile Root Card */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border-2 border-[#4A6163] shadow-xs flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="font-bold text-lg font-mono text-[#18181B]">AI ENGINEERING</h3>
              <p className="font-mono text-xs uppercase tracking-widest text-[#4A6163] font-semibold">
                PRODUCTION STACK
              </p>
            </div>
            <div className="w-3 h-3 rounded-full bg-[#F9A66C]" />
          </div>

          {/* Categories in a clean, vertical cascading branch format */}
          <div className="space-y-6 relative pl-4 border-l-2 border-[#4A6163]/30 ml-2">
            {CATEGORIES.map((cat) => (
              <div key={cat.id} className="relative pl-6 space-y-2.5">
                {/* Branch Waypoint Marker */}
                <div className="absolute -left-[23px] top-3.5 w-3.5 h-3.5 rounded-full bg-[#F9A66C] border-2 border-[#F9FAF4]" />

                <div className="inline-block px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] text-[#18181B] shadow-2xs">
                  <h4 className="font-mono font-bold text-xs tracking-wider">{cat.title}</h4>
                </div>

                <ul className="grid grid-cols-2 gap-1.5 text-xs text-[#52525B] pt-1">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-1.5 truncate">
                      <span className="w-1 h-1 rounded-full bg-[#F9A66C] shrink-0" />
                      <span className="truncate">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
