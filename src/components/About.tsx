'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { profile } = portfolioData;

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.about-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Safety fallback: if 3D particle morph hasn't revealed the image by the time About is centered, gracefully reveal it
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 55%',
        once: true,
        onEnter: () => {
          const img = document.getElementById('about-portrait-image');
          if (img && parseFloat(window.getComputedStyle(img).opacity) < 0.3) {
            gsap.to(img, { opacity: 1, duration: 0.8, ease: 'power2.out' });
          }
        },
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.about-reveal', { opacity: 1, y: 0 });
      gsap.set('#about-portrait-image', { opacity: 1 });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-16 sm:py-24 border-t border-[#E4E4E7] bg-[#FFFFFF]"
    >
      <div className="content-container space-y-12">
        {/* Section Header */}
        <div className="about-reveal space-y-2">
          {/* <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4A6163] bg-[#F9A66C]/20 px-2.5 py-1 rounded-full border border-[#F9A66C]/40 font-semibold">
            <UserCheck className="w-3.5 h-3.5 text-[#4A6163]" />
            <span>About Me</span>
          </div> */}
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]"
          >
            Engineering discipline for artificial intelligence.
          </h2>
        </div>

        {/* Biography Content & Layout */}
        <div
          className={`about-reveal ${profile.portraitUrl ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center' : ''
            }`}
        >
          {/* Portrait Image */}
          {profile.portraitUrl && (
            <div className="lg:col-span-4 relative group max-w-[340px] sm:max-w-[380px] lg:max-w-none mx-auto w-full">
              {/* Soft warm ambient back-glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 bg-gradient-to-tr from-[#F9A66C]/35 via-[#FFC94B]/20 to-transparent rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none"
              />

              {/* Card Container */}
              <div
                id="about-portrait-target"
                className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#E4E4E7] shadow-md bg-[#18181B]"
              >
                <Image
                  id="about-portrait-image"
                  src={profile.portraitUrl}
                  alt={`${profile.name} — ${profile.role} specializing in agentic AI architectures`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ opacity: 0 }}
                  priority
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
              </div>
            </div>
          )}

          {/* Biography Paragraphs */}
          <div
            className={`space-y-5 text-[#52525B] text-base sm:text-lg leading-relaxed ${profile.portraitUrl ? 'lg:col-span-8' : 'max-w-3xl'
              }`}
          >
            {profile.bio.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
