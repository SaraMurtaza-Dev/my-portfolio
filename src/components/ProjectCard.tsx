'use client';

import Link from 'next/link';
import { Project } from '@/data/portfolio';
import { ArrowUpRight, Github, ExternalLink, MessageSquareCode, FileSearch } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  isLarge?: boolean;
}

export default function ProjectCard({ project, isLarge = false }: ProjectCardProps) {
  // Render an appropriate lightweight labeled illustration for the project's visual preview
  const renderVisual = () => {
    switch (project.visualType) {
      case 'agent-video':
        return (
          <div className="w-full h-full bg-[#F9FAF4] p-5 sm:p-6 flex flex-col justify-between font-mono text-xs select-none">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E4E7]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F17A7E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFC94B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F9A66C]" />
                <span className="ml-2 text-[11px] text-[#52525B]">agent_runtime.py</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#F9A66C]/20 text-[#4A6163] border border-[#F9A66C]/30 font-semibold">
                SSE Stream
              </span>
            </div>
            <div className="py-3 space-y-2 text-[11px] leading-relaxed">
              <div className="text-[#4A6163]">{'> [1/3] Fetching 1080p transcript... [OK]'}</div>
              <div className="text-[#4A6163] font-semibold">{'> [2/3] Gemini 1.5 Flash: Extracting chapter bounds...'}</div>
              <div className="text-[#18181B] bg-white p-2 rounded border border-[#E4E4E7] shadow-2xs">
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
          <div className="w-full h-full bg-[#F9FAF4] p-5 sm:p-6 flex flex-col justify-between text-xs select-none">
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
          <div className="w-full h-full bg-[#F9FAF4] p-5 sm:p-6 flex flex-col justify-between text-xs select-none">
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
    }
  };

  return (
    <article
      className={`surface-card surface-card-hover flex flex-col overflow-hidden transition-all duration-200 ${isLarge ? 'lg:grid lg:grid-cols-12 lg:gap-8 items-stretch' : ''
        }`}
    >
      {/* Visual / Illustration Area */}
      <div
        className={`relative overflow-hidden border-b border-[#E4E4E7] ${isLarge ? 'lg:col-span-6 lg:border-b-0 lg:border-r h-[280px] sm:h-[320px] lg:h-auto min-h-[280px]' : 'h-[240px] sm:h-[260px]'
          }`}
      >
        {renderVisual()}

        {/* Badges Overlay */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 pointer-events-none">
          {project.isSample && (
            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-[#FFFFFF]/90 text-[#52525B] border border-[#E4E4E7] shadow-2xs backdrop-blur-xs">
              Sample Project
            </span>
          )}
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#F9A66C] text-[#18181B] shadow-2xs">
            {project.status}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div
        className={`p-6 sm:p-8 flex flex-col justify-between space-y-6 ${isLarge ? 'lg:col-span-6' : 'flex-1'
          }`}
      >
        <div className="space-y-3.5">
          {/* Category */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#4A6163] font-semibold bg-[#F9A66C]/20 px-2 py-0.5 rounded-md border border-[#F9A66C]/30">
              {project.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#18181B] leading-snug">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-[#4A6163] transition-colors focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>

          {/* Problem Statement */}
          <p className="text-sm text-[#52525B] leading-relaxed">
            {project.summary}
          </p>

          {/* Role Pill */}
          <div className="text-xs text-[#52525B] pt-1">
            <span className="font-semibold text-[#18181B]">Role:</span> {project.role}
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#F9FAF4] text-[#52525B] border border-[#E4E4E7]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Card Actions */}
        <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4A6163] text-white text-xs font-semibold hover:bg-[#394c4e] hover:scale-[1.02] active:scale-98 transition-all shadow-2xs focus-visible:outline-none"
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
    </article>
  );
}
