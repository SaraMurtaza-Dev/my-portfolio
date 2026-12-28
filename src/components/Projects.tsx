'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData, Project } from '@/data/portfolio';
import {
  Layers,
  ArrowUpRight,
  Github,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MessageSquareCode,
  FileSearch,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { projects } = portfolioData;

  // Track active project card index (0 to projects.length - 1)
  const [activeIndex, setActiveIndex] = useState(0);

  // Smooth scroll to target project card in the stack
  const scrollToProject = (index: number) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const sectionTop = scrollTop + rect.top;
    const sectionScrollable = sectionRef.current.offsetHeight - window.innerHeight;

    if (sectionScrollable <= 0) return;

    const targetProgress = index / (projects.length - 1);
    const targetScroll = sectionTop + targetProgress * sectionScrollable;

    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      scrollToProject(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < projects.length - 1) {
      scrollToProject(activeIndex + 1);
    }
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!sectionRef.current || !cardsContainerRef.current) return;

      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length === 0) return;

      // Initialize initial card states:
      // Card 0 in full focus; subsequent cards waiting below.
      gsap.set(cards[0], { yPercent: 0, scale: 1, y: 0, filter: 'brightness(1)' });
      cards.slice(1).forEach((card) => {
        gsap.set(card, { yPercent: 110, scale: 0.98, y: 0, filter: 'brightness(1)' });
      });

      // Master scroll-driven timeline pinned across the section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(projects.length - 1, Math.floor(p * projects.length));
            setActiveIndex(idx);
          },
        },
      });

      const totalSegments = projects.length - 1; // 2 transitions between 3 cards

      // Build sequential stacking transitions:
      // As each project card glides up, it is 100% solid opaque and stacks over the previous card.
      // The cards underneath tuck behind into the deck with scale, y offset, and brightness depth.
      for (let i = 1; i < cards.length; i++) {
        const segStart = (i - 1) / totalSegments;
        const segDuration = 1 / totalSegments;

        // Incoming card moves up from below and settles completely over the stack
        tl.to(
          cards[i],
          {
            yPercent: 0,
            scale: 1,
            y: 0,
            filter: 'brightness(1)',
            ease: 'power1.inOut',
            duration: segDuration,
          },
          segStart
        );

        // Previous cards recede into the background stack with subtle scale & depth
        for (let j = 0; j < i; j++) {
          const depth = i - j;
          const targetScale = Math.max(0.90, 1 - depth * 0.04);
          const targetY = -depth * 14;
          const targetBrightness = Math.max(0.84, 1 - depth * 0.06);

          tl.to(
            cards[j],
            {
              scale: targetScale,
              y: targetY,
              filter: `brightness(${targetBrightness})`,
              ease: 'power1.inOut',
              duration: segDuration,
            },
            segStart
          );
        }
      }
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      // Accessible fallback: static stack
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      cards.forEach((card) => {
        gsap.set(card, { yPercent: 0, scale: 1, y: 0, filter: 'brightness(1)', position: 'relative' });
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  // Visual demonstration simulator for each project
  const renderVisual = (project: Project) => {
    switch (project.visualType) {
      case 'agent-video':
        return (
          <div className="w-full h-full bg-[#F9FAF4] p-5 sm:p-6 flex flex-col justify-between font-mono text-xs select-none rounded-2xl border border-[#E4E4E7]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E4E7]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-[11px] text-[#52525B]">agent_runtime.py</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#F9A66C]/20 text-[#4A6163] border border-[#F9A66C]/30 font-semibold">
                SSE Stream
              </span>
            </div>
            <div className="py-3 space-y-2 text-[11px] leading-relaxed">
              <div className="text-[#4A6163]">{'> [1/3] Fetching 1080p transcript... [OK]'}</div>
              <div className="text-[#4A6163] font-semibold">{'> [2/3] Gemini 1.5 Flash: Extracting chapter bounds...'}</div>
              <div className="text-[#18181B] bg-white p-2.5 rounded-xl border border-[#E4E4E7] shadow-2xs">
                {'✓ Topic: "KV Cache Optimization in Transformer Decoders" (14:32 - 28:15)'}
              </div>
              <div className="text-[#52525B]">{'> [3/3] Quote verification & Obsidian markdown export'}</div>
            </div>
            <div className="pt-2 border-t border-[#E4E4E7] flex justify-between text-[10px] text-[#52525B]">
              <span>Latency: 3.4s</span>
              <span>Tokens: 18,400</span>
            </div>
          </div>
        );

      case 'interview-coach':
        return (
          <div className="w-full h-full bg-[#F9FAF4] p-5 sm:p-6 flex flex-col justify-between text-xs select-none rounded-2xl border border-[#E4E4E7]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E4E7]">
              <div className="flex items-center gap-2">
                <MessageSquareCode className="w-4 h-4 text-[#4A6163]" />
                <span className="font-mono text-[11px] font-semibold text-[#18181B]">Simulated Interview Thread</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F9A66C]/20 text-[#4A6163] border border-[#F9A66C]/30 font-semibold">
                Round: System Design
              </span>
            </div>
            <div className="space-y-2.5 py-2">
              <div className="bg-white p-2.5 rounded-xl border border-[#E4E4E7] max-w-[90%] shadow-2xs">
                <p className="text-[10px] font-mono font-semibold text-[#4A6163] mb-0.5">Interviewer Agent</p>
                <p className="text-[11px] text-[#18181B]">
                  &ldquo;You suggested Redis for caching. How would you prevent cache penetration if millions of requests target non-existent keys?&rdquo;
                </p>
              </div>
              <div className="bg-[#F9A66C]/15 p-2.5 rounded-xl border border-[#F9A66C]/30 ml-auto max-w-[90%] shadow-2xs">
                <p className="text-[10px] font-mono font-semibold text-[#52525B] mb-0.5">Candidate</p>
                <p className="text-[11px] text-[#18181B]">
                  &ldquo;I would deploy a Bloom filter in front of the cache and cache null values with short TTL.&rdquo;
                </p>
              </div>
            </div>
            <div className="pt-2 border-t border-[#E4E4E7] flex items-center justify-between text-[10px] font-mono text-[#52525B]">
              <span className="text-[#4A6163] font-semibold">Rubric Score: 9.2/10 (Senior)</span>
              <span>Guardrails: Active</span>
            </div>
          </div>
        );

      case 'document-engine':
        return (
          <div className="w-full h-full bg-[#F9FAF4] p-5 sm:p-6 flex flex-col justify-between text-xs select-none rounded-2xl border border-[#E4E4E7]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E4E7]">
              <div className="flex items-center gap-2">
                <FileSearch className="w-4 h-4 text-[#4A6163]" />
                <span className="font-mono text-[11px] font-semibold text-[#18181B]">Hybrid Retrieval Pipeline</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F9A66C]/20 text-[#4A6163] border border-[#F9A66C]/30 font-semibold">
                pgvector + BM25
              </span>
            </div>
            <div className="space-y-2 py-2">
              <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-[#E4E4E7] text-[11px]">
                <span className="font-mono text-[#52525B]">Query Vector:</span>
                <span className="font-mono text-[#18181B] text-[10px]">text-embedding-3-large</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-[#E4E4E7] text-[11px]">
                <span className="font-mono text-[#52525B]">Cross-Encoder Rank:</span>
                <span className="font-mono text-[#4A6163] font-semibold text-[10px]">Top-3 Chunks Reranked (0.94)</span>
              </div>
              <div className="p-2 rounded-lg bg-[#F9A66C]/15 border border-[#F9A66C]/30 text-[11px]">
                <span className="font-mono text-[#4A6163] font-semibold">Citation Verified:</span>
                <span className="text-[#18181B] ml-1">Manual_v4.2.pdf (Page 48, §3.1)</span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#E4E4E7] flex justify-between text-[10px] font-mono text-[#52525B]">
              <span>Precision: 94%</span>
              <span>Zero-Hallucination Guard</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative border-t border-[#E4E4E7] bg-[#F9FAF4] min-h-[290vh]"
    >
      {/* Pinned Sticky Viewport Container - perfectly sized to viewport height */}
      <div className="sticky top-16 h-[calc(100vh-4rem)] max-h-[960px] py-4 sm:py-6 flex flex-col justify-between overflow-hidden">
        <div className="content-container w-full flex-1 flex flex-col justify-between space-y-4">
          {/* Top Section Header & Controls - compact & sleek */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4A6163] bg-[#F9A66C]/20 px-2.5 py-1 rounded-full border border-[#F9A66C]/40 font-semibold">
                  <Layers className="w-3.5 h-3.5 text-[#4A6163]" />
                  <span>Featured Work</span>
                </div>
                <h2
                  id="projects-heading"
                  className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#18181B]"
                >
                  Engineered AI systems and agent applications.
                </h2>
              </div>

              {/* Progress & Deck Arrows */}
              <div className="flex items-center gap-3 self-start sm:self-auto flex-shrink-0">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E4E4E7] shadow-2xs text-xs font-mono font-semibold text-[#18181B]">
                  <Sparkles className="w-3.5 h-3.5 text-[#4A6163]" />
                  <span>Project {activeIndex + 1} of {projects.length}</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={activeIndex === 0}
                    aria-label="Previous project card"
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:text-[#18181B] hover:bg-[#F9A66C] hover:border-[#F9A66C] disabled:opacity-30 disabled:pointer-events-none transition-colors shadow-2xs cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={activeIndex === projects.length - 1}
                    aria-label="Next project card"
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] hover:text-[#18181B] hover:bg-[#F9A66C] hover:border-[#F9A66C] disabled:opacity-30 disabled:pointer-events-none transition-colors shadow-2xs cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Clickable Project Navigation Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
              {projects.map((proj, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => scrollToProject(idx)}
                    className={`flex-shrink-0 flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${isActive
                      ? 'bg-[#F9A66C] text-[#18181B] font-semibold border-[#F9A66C] shadow-xs'
                      : 'bg-[#FFFFFF] text-[#52525B] border-[#E4E4E7] hover:border-[#D4D4D8] hover:text-[#18181B]'
                      }`}
                  >
                    <span className={`font-mono text-[10px] ${isActive ? 'text-black/80 font-bold' : 'text-[#4A6163]'}`}>
                      0{idx + 1}
                    </span>
                    <span className="truncate max-w-[220px]">{proj.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stacking Project Cards Stage - Expanded to max-w-6xl and flexible height */}
          <div
            ref={cardsContainerRef}
            className="relative w-full max-w-6xl mx-auto flex-1 min-h-[440px] max-h-[500px] mb-2"
          >
            {projects.map((project, projIdx) => {
              return (
                <div
                  key={project.slug}
                  ref={(el) => {
                    cardRefs.current[projIdx] = el;
                  }}
                  style={{
                    zIndex: (projIdx + 1) * 10,
                  }}
                  className="absolute inset-0 w-full h-full rounded-3xl bg-[#FFFFFF] border border-[#E4E4E7] shadow-2xl p-6 sm:p-7 lg:p-8 flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle top ambient accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F9A66C]/60 to-transparent" />

                  {/* Card Header & Badges */}
                  <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-[#E4E4E7]/70">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#4A6163] bg-[#F9A66C]/20 px-2.5 py-1 rounded-md border border-[#F9A66C]/40">
                        Project 0{projIdx + 1}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#71717A]">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.isSample && (
                        <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-[#F9FAF4] text-[#52525B] border border-[#E4E4E7]">
                          Sample Project
                        </span>
                      )}
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#FFC94B] text-[#18181B] shadow-2xs">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Body: 2-Column Split (Simulation Preview & Details) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch flex-1 py-3 overflow-hidden">
                    {/* Left: Interactive Simulation Preview */}
                    <div className="lg:col-span-6 flex flex-col justify-center h-full">
                      {renderVisual(project)}
                    </div>

                    {/* Right: Project Narrative & Technologies */}
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-3.5">
                      <div className="space-y-2">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#18181B] leading-snug">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="hover:text-[#4A6163] transition-colors focus-visible:outline-none"
                          >
                            {project.title}
                          </Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed line-clamp-3">
                          {project.summary}
                        </p>

                        <div className="text-xs text-[#52525B] pt-0.5">
                          <span className="font-semibold text-[#18181B]">Role:</span> {project.role}
                        </div>
                      </div>

                      {/* Tech Stack Pills */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#71717A] font-semibold block">
                          Core Stack
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 7).map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#F9FAF4] text-[#52525B] border border-[#E4E4E7]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 7 && (
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#F9FAF4] text-[#71717A] border border-[#E4E4E7]">
                              +{project.technologies.length - 7} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-2 border-t border-[#E4E4E7] flex items-center justify-between gap-3">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4A6163] text-white text-xs font-semibold hover:bg-[#394c4e] hover:scale-[1.02] active:scale-98 transition-all shadow-2xs focus-visible:outline-none cursor-pointer"
                        >
                          View Case Study
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} source code on GitHub`}
                              className="p-2 rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F9FAF4] border border-[#E4E4E7] transition-colors"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View live demo of ${project.title}`}
                              className="p-2 rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F9FAF4] border border-[#E4E4E7] transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Indicator */}
                  <div className="flex items-center justify-between text-[11px] text-[#71717A] border-t border-[#E4E4E7]/80 pt-2.5">
                    <span>
                      {projIdx < projects.length - 1
                        ? `Scroll down to view Project 0${projIdx + 2} (${projects[projIdx + 1].title})`
                        : 'Final project in featured work deck'}
                    </span>
                    <span className="font-mono text-[#4A6163] font-semibold">
                      Scroll to stack ↓
                    </span>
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
