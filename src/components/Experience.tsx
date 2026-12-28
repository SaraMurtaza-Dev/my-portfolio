'use client';

import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import {
  Briefcase,
  Calendar,
  MapPin,
  Cpu,
  Database,
  Terminal,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceProps {
  embedded?: boolean;
}

export default function Experience({ embedded = false }: ExperienceProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'industry' | 'academic'>('all');

  const { experience } = portfolioData;
  const hasExperience = Boolean(experience && experience.length > 0);

  // Split primary industry role from academic foundation
  const industryRole = experience.find((e) => e.type === 'employment') || experience[0];
  const academicRoles = experience.filter((e) => e !== industryRole);

  useGSAP(() => {
    if (!hasExperience || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Staggered reveal for flagship card and companion cards
      gsap.from('.exp-unique-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Header reveal
      gsap.from('.exp-title-block', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(['.exp-unique-card', '.exp-title-block'], {
        opacity: 1,
        y: 0,
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  if (!hasExperience) {
    return null;
  }

  const Content = (
    <div className="space-y-10">
      {/* Section Header with Status Bar */}
      <div className="exp-title-block flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E4E4E7]">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9A66C]/20 border border-[#F9A66C]/40 text-xs font-mono text-[#4A6163] font-semibold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#F9A66C] animate-pulse" />
            <span>CAREER TRAJECTORY & PRODUCTION EXPERIENCE</span>
          </div>
          {embedded ? (
            <h3
              id="experience-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] leading-tight"
            >
              Engineering intelligence in production.
            </h3>
          ) : (
            <h2
              id="experience-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B] leading-tight"
            >
              Engineering intelligence in production.
            </h2>
          )}
          <p className="text-sm sm:text-base text-[#52525B] max-w-xl text-pretty">
            A track record combining rigorous academic foundations in computational science with hands-on production engineering of agentic systems.
          </p>
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] shadow-2xs self-start md:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#4A6163] text-white font-semibold shadow-xs'
                : 'text-[#52525B] hover:text-[#18181B]'
            }`}
          >
            Full Trajectory
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('industry')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'industry'
                ? 'bg-[#4A6163] text-white font-semibold shadow-xs'
                : 'text-[#52525B] hover:text-[#18181B]'
            }`}
          >
            Industry (AI)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('academic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'academic'
                ? 'bg-[#4A6163] text-white font-semibold shadow-xs'
                : 'text-[#52525B] hover:text-[#18181B]'
            }`}
          >
            Academic
          </button>
        </div>
      </div>

      {/* ─── Flagship Industry Role (Highlighted Stage 01) ─── */}
      {(activeTab === 'all' || activeTab === 'industry') && industryRole && (
        <div className="exp-unique-card relative surface-card p-6 sm:p-9 bg-[#FFFFFF] border-2 border-[#F9A66C]/40 rounded-3xl shadow-sm hover:border-[#F9A66C]/70 transition-all duration-300 overflow-hidden">
          {/* Subtle Ghost Watermark in Background */}
          <div
            className="absolute -right-6 -bottom-6 text-[6rem] sm:text-[9rem] font-mono font-black text-[#F9A66C]/[0.08] select-none pointer-events-none leading-none tracking-tighter"
            aria-hidden="true"
          >
            &apos;25-26
          </div>

          {/* Top Stage Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E4E4E7]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#4A6163] text-[#F9FAF4] font-mono font-bold flex items-center justify-center text-sm shadow-xs">
                FS
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A6163]">
                    STAGE 01 // PRODUCTION AI SYSTEMS
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC94B]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#18181B] tracking-tight">
                  {industryRole.organization}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-lg bg-[#F9A66C]/20 text-[#4A6163] border border-[#F9A66C]/40 font-semibold">
                <Briefcase className="w-3.5 h-3.5" />
                Formal Employment
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-lg bg-[#F9FAF4] text-[#18181B] border border-[#E4E4E7]">
                <Calendar className="w-3.5 h-3.5 text-[#4A6163]" />
                {industryRole.period}
              </span>
            </div>
          </div>

          {/* Role Title & Location Banner */}
          <div className="pt-6 pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h4 className="text-2xl sm:text-3xl font-bold text-[#18181B] tracking-tight">
                {industryRole.roleOrDegree}
              </h4>
              <p className="text-xs sm:text-sm text-[#52525B] flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#4A6163]" />
                <span>{industryRole.location || 'On-site / Hybrid'}</span>
                <span>·</span>
                <span className="text-[#4A6163] font-semibold">Core Engineering Focus: Autonomous Agents & RAG</span>
              </p>
            </div>
          </div>

          {/* 3-Column Architectural Impact Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 py-4">
            <div className="p-4 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
                <Cpu className="w-4 h-4 text-[#4A6163]" />
                <span>Autonomous Workflows</span>
              </div>
              <p className="text-[11px] text-[#52525B] leading-relaxed">
                Engineered multi-turn agent loops with state persistence, tool dispatch, and deterministic safety checks.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
                <Database className="w-4 h-4 text-[#4A6163]" />
                <span>Retrieval Architectures</span>
              </div>
              <p className="text-[11px] text-[#52525B] leading-relaxed">
                Implemented pgvector semantic search, custom chunking, and reciprocal rank fusion reranking.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
                <Terminal className="w-4 h-4 text-[#4A6163]" />
                <span>Production Services</span>
              </div>
              <p className="text-[11px] text-[#52525B] leading-relaxed">
                Delivered high-throughput FastAPI streaming SSE endpoints, Dockerized deployments, and Next.js frontends.
              </p>
            </div>
          </div>

            {/* Detailed Contributions */}
            <div className="pt-4 space-y-3">
              <h5 className="text-xs font-mono uppercase tracking-wider text-[#52525B] font-semibold">
                Core Shipped Deliverables
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {industryRole.contributions.map((contribution, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] flex items-start gap-2.5 text-xs sm:text-sm text-[#18181B] leading-relaxed shadow-2xs"
                  >
                    <span className="w-5 h-5 rounded-md bg-[#F9A66C]/20 text-[#4A6163] flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-mono font-bold">
                      0{cIdx + 1}
                    </span>
                    <span className="text-pretty text-[#52525B]">{contribution}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Footer */}
            {industryRole.technologies && industryRole.technologies.length > 0 && (
              <div className="pt-6 mt-6 border-t border-[#E4E4E7] flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-[#52525B] mr-2">Production Stack:</span>
                {industryRole.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1 rounded-lg bg-[#F9FAF4] text-[#18181B] border border-[#E4E4E7] hover:border-[#F9A66C] hover:bg-[#F9A66C]/20 hover:text-[#18181B] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── Academic Foundations & Research Roots (Stage 02 & 03) ─── */}
        {(activeTab === 'all' || activeTab === 'academic') && academicRoles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {academicRoles.map((item, idx) => {
              const isDegree = item.type === 'education' && item.roleOrDegree.includes('BS');

              return (
                <div
                  key={`${item.organization}-${idx}`}
                  className="exp-unique-card relative surface-card p-6 sm:p-7 bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl shadow-xs hover:border-[#F9A66C]/60 transition-all duration-200 flex flex-col justify-between space-y-5 overflow-hidden"
                >
                  {/* Subtle Background Watermark */}
                  <div
                    className="absolute -right-4 -bottom-4 text-7xl font-mono font-black text-[#18181B]/[0.03] select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    {isDegree ? 'BSCS' : 'PRE-MED'}
                  </div>

                  {/* Header */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-mono font-bold text-xs shadow-2xs ${
                            isDegree ? 'bg-emerald-600' : 'bg-amber-600'
                          }`}
                        >
                          {isDegree ? 'VU' : 'SC'}
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#52525B]">
                          {isDegree ? 'STAGE 02 // HIGHER EDUCATION' : 'STAGE 03 // SCIENTIFIC FOUNDATION'}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-[#52525B] bg-[#F9FAF4] border border-[#E4E4E7] px-2.5 py-0.5 rounded-md">
                        {item.period}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-[#18181B] tracking-tight">
                        {item.roleOrDegree}
                      </h4>
                      <p className="text-xs font-semibold text-[#4A6163] mt-0.5">
                        {item.organization}
                      </p>
                    </div>

                    {/* Contributions / Summary */}
                    <div className="space-y-2 pt-2">
                      {item.contributions.map((bullet, bIdx) => (
                        <p
                          key={bIdx}
                          className="text-xs sm:text-sm text-[#52525B] leading-relaxed"
                        >
                          {bullet}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Tech / Skills Tags */}
                  {item.technologies && item.technologies.length > 0 && (
                    <div className="pt-3 border-t border-[#E4E4E7] flex flex-wrap gap-1.5">
                      {item.technologies.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#F9FAF4] text-[#52525B] border border-[#E4E4E7]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
  );

  if (embedded) {
    return (
      <div
        id="experience"
        ref={sectionRef}
        aria-labelledby="experience-heading"
        className="space-y-10 pt-12 sm:pt-16 border-t border-[#E4E4E7] scroll-mt-24 sm:scroll-mt-32 relative"
      >
        {Content}
      </div>
    );
  }

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 border-t border-[#E4E4E7] bg-[#F9FAF4] relative overflow-hidden"
    >
      <div className="content-container space-y-10">
        {Content}
      </div>
    </section>
  );
}
