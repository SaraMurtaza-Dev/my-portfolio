'use client';

import React from 'react';
import {
  ArrowDown,
  Database,
  LineChart,
  Cloud,
  Terminal,
  Brain,
  Bot,
  Layout,
  Workflow,
} from 'lucide-react';

interface MarqueeSkill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string; // Hex color for icon & halo glow
  glowColor: string;   // RGBA string for soft shadow halo
}

const marqueeSkills: MarqueeSkill[] = [
  {
    name: 'BACKEND & DISTRIBUTED SYSTEMS',
    icon: Database,
    accentColor: '#F17A7E', // Soft Coral
    glowColor: 'rgba(241, 122, 126, 0.45)',
  },
  {
    name: 'BUSINESS ANALYTICS',
    icon: LineChart,
    accentColor: '#F17A7E', // Soft Coral
    glowColor: 'rgba(241, 122, 126, 0.45)',
  },
  {
    name: 'DEVOPS & CLOUD',
    icon: Cloud,
    accentColor: '#F17A7E', // Soft Coral
    glowColor: 'rgba(241, 122, 126, 0.45)',
  },
  {
    name: 'PROGRAMMING & PYTHON',
    icon: Terminal,
    accentColor: '#F17A7E', // Soft Coral
    glowColor: 'rgba(241, 122, 126, 0.45)',
  },
  {
    name: 'ML & DEEP LEARNING',
    icon: Brain,
    accentColor: '#F17A7E', // Soft Coral
    glowColor: 'rgba(241, 122, 126, 0.45)',
  },
  {
    name: 'AI AGENTS & RAG',
    icon: Bot,
    accentColor: '#F9A66C', // Warm Apricot
    glowColor: 'rgba(249, 166, 108, 0.45)',
  },
  {
    name: 'FRONTEND & UI ENGINEERING',
    icon: Layout,
    accentColor: '#FFC94B', // Golden Amber
    glowColor: 'rgba(255, 201, 75, 0.45)',
  },
  {
    name: 'TOOL ROUTING & ORCHESTRATION',
    icon: Workflow,
    accentColor: '#4A6163', // Slate Teal
    glowColor: 'rgba(74, 97, 99, 0.45)',
  },
];

export default function HeroSkillsMarquee() {
  return (
    <section
      aria-label="Core Engineering Domains and Skills"
      className="relative w-full mt-14 sm:mt-20 lg:mt-24 z-10"
    >
      {/* ── Downward Indicator Arrow ── */}
      <div className="flex justify-center mb-4 sm:mb-5">
        <a
          href="#about"
          aria-label="Scroll to about section"
          className="group flex flex-col items-center gap-1 text-[#4A6163]/70 hover:text-[#F9A66C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A66C] rounded p-1"
        >
          <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce stroke-[1.75]" />
        </a>
      </div>

      {/* ── Full-Width Skills Marquee Tape ── */}
      <div className="relative w-full border-y border-[#4A6163]/15 bg-[#F9FAF4]/80 backdrop-blur-xs py-3 sm:py-3.5 overflow-hidden">
        {/* Soft edge gradient masks for seamless fade out */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F9FAF4] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F9FAF4] to-transparent z-10" />

        {/* Continuous Scrolling Track (Duplicated for seamless loop) */}
        <div className="animate-marquee flex items-center">
          {/* First loop instance */}
          <div className="flex items-center shrink-0">
            {marqueeSkills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={`skill-a-${index}`} className="flex items-center shrink-0">
                  <div className="flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6">
                    {/* Glowing Icon Wrapper */}
                    <div
                      className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg shrink-0 transition-transform duration-200 hover:scale-110"
                      style={{
                        backgroundColor: `${skill.accentColor}18`,
                        borderColor: `${skill.accentColor}35`,
                        borderWidth: '1px',
                        color: skill.accentColor,
                        boxShadow: `0 0 16px ${skill.glowColor}`,
                      }}
                    >
                      <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2]" />
                    </div>

                    {/* Uppercase Skill Label */}
                    <span className="font-mono text-xs sm:text-[13px] font-bold tracking-wider text-[#4A6163] uppercase whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>

                  {/* Separator Bullet Dot */}
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F17A7E] opacity-75 shrink-0 mx-2 select-none" />
                </div>
              );
            })}
          </div>

          {/* Second loop instance (Duplicate for seamless infinite ticker) */}
          <div className="flex items-center shrink-0" aria-hidden="true">
            {marqueeSkills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={`skill-b-${index}`} className="flex items-center shrink-0">
                  <div className="flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6">
                    {/* Glowing Icon Wrapper */}
                    <div
                      className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg shrink-0 transition-transform duration-200 hover:scale-110"
                      style={{
                        backgroundColor: `${skill.accentColor}18`,
                        borderColor: `${skill.accentColor}35`,
                        borderWidth: '1px',
                        color: skill.accentColor,
                        boxShadow: `0 0 16px ${skill.glowColor}`,
                      }}
                    >
                      <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2]" />
                    </div>

                    {/* Uppercase Skill Label */}
                    <span className="font-mono text-xs sm:text-[13px] font-bold tracking-wider text-[#4A6163] uppercase whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>

                  {/* Separator Bullet Dot */}
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F17A7E] opacity-75 shrink-0 mx-2 select-none" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
