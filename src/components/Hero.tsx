'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import HeroVisual from './HeroVisual';
import HeroBackground from './HeroBackground';
import HeroSkillsMarquee from './HeroSkillsMarquee';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { profile } = portfolioData;

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 0.7 },
        delay: 0.1,
      });

      tl.from('.hero-headline', { y: 20, opacity: 0 })
        .from('.hero-copy', { y: 16, opacity: 0 }, '-=0.5')
        .from('.hero-actions', { y: 16, opacity: 0 }, '-=0.5')
        .from('.hero-meta', { y: 12, opacity: 0 }, '-=0.4')
        .from('.hero-visual-wrapper', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6');
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set([
        '.hero-headline',
        '.hero-copy',
        '.hero-actions',
        '.hero-meta',
        '.hero-visual-wrapper',
      ], { opacity: 1, y: 0 });
    });

    return () => mm.revert();
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      aria-label="Introduction and Summary"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32 overflow-hidden"
      itemScope
      itemType="https://schema.org/Person"
    >
      {/* Background Ambient Animation */}
      <HeroBackground />

      {/* Hidden microdata for search engines */}
      <meta itemProp="name" content={profile.name} />
      <meta itemProp="jobTitle" content={profile.role} />
      <meta itemProp="url" content={profile.websiteUrl || 'https://saramurtaza.dev'} />
      {profile.email && <meta itemProp="email" content={profile.email} />}
      {profile.location && <meta itemProp="addressLocality" content={profile.location} />}

      <div className="content-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-6">

            {/* Main Headline */}
            <h1 className="hero-headline text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[#18181B] leading-[1.08] text-balance">
              From business challenges to production-ready AI.
            </h1>

            {/* Supporting Copy */}
            <p className="hero-copy text-lg sm:text-xl text-[#52525B] leading-relaxed prose-max text-pretty" itemProp="description">
              I design, build, and deploy intelligent systems that automate workflows, connect business tools, and solve real operational challenges.
            </p>

            {/* Actions */}
            <div className="hero-actions flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#contact"
                id="hero-cta-primary"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F9A66C] text-[#18181B] font-semibold text-sm hover:bg-[#F17A7E] hover:text-white hover:scale-[1.02] active:scale-98 transition-all duration-200 shadow-sm focus-visible:outline-none"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#projects"
                id="hero-cta-secondary"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] text-[#18181B] font-medium text-sm hover:border-[#D4D4D8] hover:bg-[#F9FAF4] transition-all duration-200 shadow-2xs focus-visible:outline-none"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Availability + Social links */}
            <div className="hero-meta flex flex-wrap items-center gap-4 pt-1">
              {/* Availability status */}
              {profile.availability && (
                <div className="flex items-center gap-2.5 text-xs text-[#52525B]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F9A66C] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F9A66C]" />
                  </span>
                  <span>{profile.availability.label}</span>
                </div>
              )}

              {/* Separator */}
              {profile.availability && (profile.github || profile.linkedin) && (
                <span className="text-[#D4D4D8] text-xs select-none">·</span>
              )}

              {/* Social links for discoverable backlinks */}
              <div className="flex items-center gap-3">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label="GitHub profile"
                    itemProp="sameAs"
                    className="inline-flex items-center gap-1.5 text-xs text-[#52525B] hover:text-[#18181B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A66C] rounded"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label="LinkedIn profile"
                    itemProp="sameAs"
                    className="inline-flex items-center gap-1.5 text-xs text-[#52525B] hover:text-[#18181B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A66C] rounded"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Diagram */}
          <div className="hero-visual-wrapper lg:col-span-5 w-full">
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Skills Marquee Ribbon with Down Arrow Indicator */}
      <HeroSkillsMarquee />
    </section>
  );
}
