'use client';

import { useState } from 'react';
import {
  HelpCircle,
  Cpu,
  ShieldCheck,
  CalendarClock,
  Users,
  Plug,
  LifeBuoy,
  Layers,
  X,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';
import { getFAQSchema } from '@/lib/structured-data';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: typeof HelpCircle;
  // Bento sizing: how many columns / rows this card spans
  colSpan: 'col-span-1' | 'col-span-2';
  rowSpan: 'row-span-1' | 'row-span-2';
  // Unique background tint per card
  cardBg: string;
  iconBg: string;
  iconColor: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: '01 — Capabilities',
    icon: Cpu,
    colSpan: 'col-span-2',
    rowSpan: 'row-span-1',
    cardBg: '#18181B',
    iconBg: '#F9A66C',
    iconColor: '#18181B',
    question: 'What kind of AI systems do you build?',
    answer:
      'I build end-to-end AI applications, including autonomous agents, multi-agent workflows, intelligent automation platforms, and full-stack AI products. I connect language models with APIs, business tools, and existing systems to solve practical problems.',
  },
  {
    id: 'faq-2',
    category: '02 — AI Reliability',
    icon: ShieldCheck,
    colSpan: 'col-span-1',
    rowSpan: 'row-span-2',
    cardBg: '#FDF7F2',
    iconBg: '#FCE7D8',
    iconColor: '#4A6163',
    question: 'How do you make AI agents reliable?',
    answer:
      'I combine structured outputs, tool validation, human-in-the-loop approvals, evaluation, and error handling to make AI workflows more predictable and trustworthy.',
  },
  {
    id: 'faq-3',
    category: '03 — Engineering Process',
    icon: CalendarClock,
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
    cardBg: '#F9FAF4',
    iconBg: '#FFFFFF',
    iconColor: '#18181B',
    question: 'How do you approach a new AI project?',
    answer:
      'I start by understanding the business problem and identifying opportunities for automation. From there, I design the architecture, build a working prototype, integrate the required systems, and iterate based on real-world feedback.',
  },
  {
    id: 'faq-4',
    category: '04 — Engagement',
    icon: Users,
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
    cardBg: '#F9FAF4',
    iconBg: '#FFFFFF',
    iconColor: '#18181B',
    question: 'Are you available for freelance or full-time opportunities?',
    answer:
      'Yes. I am open to freelance projects, AI engineering collaborations, and full-time opportunities involving agentic AI, intelligent automation, and full-stack development.',
  },
  {
    id: 'faq-5',
    category: '05 — Integration',
    icon: Plug,
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
    cardBg: '#F9FAF4',
    iconBg: '#FFFFFF',
    iconColor: '#18181B',
    question: 'Can you integrate AI into existing business systems?',
    answer:
      'Yes. I build AI workflows that connect with existing APIs, databases, CRMs, email platforms, and business tools. My focus is making AI part of the existing workflow rather than creating another disconnected application.',
  },
  {
    id: 'faq-6',
    category: '06 — Deployment & Support',
    icon: LifeBuoy,
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
    cardBg: '#F9FAF4',
    iconBg: '#FFFFFF',
    iconColor: '#18181B',
    question: 'What happens after deployment?',
    answer:
      'I focus on maintainable code, clear documentation, monitoring, and practical handover. Where ongoing support is needed, I can help improve performance, reliability, and workflow capabilities.',
  },
  {
    id: 'faq-7',
    category: '07 — Technical Stack',
    icon: Layers,
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
    cardBg: '#F9FAF4',
    iconBg: '#FFFFFF',
    iconColor: '#18181B',
    question: 'What technologies do you work with?',
    answer:
      'My core stack includes Python, FastAPI, OpenAI Agents SDK, LangGraph, Next.js, TypeScript, PostgreSQL, and Docker. I select tools based on the problem rather than forcing every project into the same architecture.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const faqSchema = getFAQSchema(
    FAQ_ITEMS.map((f) => ({ question: f.question, answer: f.answer }))
  );

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 sm:py-28 border-t border-[#E4E4E7] bg-[#F9FAF4] relative overflow-hidden"
    >
      {/* FAQPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Ambient top-right glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full opacity-[0.08]"
        style={{ background: 'radial-gradient(circle, #F9A66C 0%, transparent 65%)' }}
      />

      <div className="content-container relative">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div className="space-y-3 max-w-xl">
            {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F9A66C]/15 border border-[#F9A66C]/30 text-[#4A6163] text-xs font-mono font-semibold">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </div> */}
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B] leading-tight"
            >
              Questions about
              <br />
              <span className="text-[#A3A3A3]">working together?</span>
            </h2>
            <p className="text-base sm:text-lg text-[#52525B] text-pretty">
              Everything you need to know about my approach, capabilities, and how I build AI solutions.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 self-start sm:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#18181B] text-white font-semibold text-sm hover:bg-[#27272A] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A66C]"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            Let&apos;s talk
          </a>
        </div>

        {/* ── Bento Grid ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-auto gap-3 sm:gap-4 items-start"
        >
          {FAQ_ITEMS.map((item) => {
            const Icon = item.icon;
            const isOpen = openId === item.id;
            const isDark = item.cardBg === '#18181B';

            return (
              <div
                key={item.id}
                className={`
                  relative group rounded-3xl border overflow-hidden transition-all duration-350
                  ${item.colSpan === 'col-span-2' ? 'sm:col-span-2' : ''}
                  ${isOpen ? 'shadow-xl' : 'shadow-sm hover:shadow-md'}
                  ${isDark
                    ? isOpen ? 'border-[#F9A66C]/40' : 'border-[#2D2D2F]'
                    : isOpen ? 'border-[#F9A66C]/50' : 'border-[#E4E4E7] hover:border-[#D4D4D8]'
                  }
                `}
                style={{ background: item.cardBg }}
              >
                {/* Top section — always visible */}
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  className="w-full text-left p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A66C] focus-visible:ring-inset rounded-3xl"
                >
                  <div className="flex items-start justify-between gap-3">
                    {/* Icon + category */}
                    <div className="flex items-center gap-3">
                      <div
                        className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                        style={{ background: item.iconBg }}
                      >
                        <Icon className="w-4 h-4" style={{ color: item.iconColor }} aria-hidden="true" />
                      </div>
                      <span
                        className={`text-[10px] font-mono font-bold uppercase tracking-widest ${isDark ? 'text-[#F9A66C]' : 'text-[#71717A]'
                          }`}
                      >
                        {item.category}
                      </span>
                    </div>

                    {/* Toggle indicator */}
                    <div
                      className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-200 ${isOpen
                        ? 'bg-[#F9A66C] border-[#F9A66C] rotate-0'
                        : isDark
                          ? 'border-[#3F3F46] bg-transparent group-hover:border-[#F9A66C]/40'
                          : 'border-[#E4E4E7] bg-[#FFFFFF] group-hover:border-[#F9A66C]/40'
                        }`}
                    >
                      {isOpen ? (
                        <X className="w-3.5 h-3.5 text-black" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight
                          className={`w-3.5 h-3.5 transition-colors ${isDark ? 'text-[#71717A]' : 'text-[#A3A3A3]'}`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>

                  {/* Question */}
                  <h3
                    className={`mt-4 text-base font-bold leading-snug transition-colors ${isDark
                      ? 'text-[#FFFFFF]'
                      : isOpen
                        ? 'text-[#18181B]'
                        : 'text-[#18181B] group-hover:text-[#18181B]'
                      }`}
                  >
                    {item.question}
                  </h3>
                </button>

                {/* Answer — expands below */}
                <div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-label={`Answer: ${item.question}`}
                  style={{
                    display: 'grid',
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    transition: 'grid-template-rows 320ms cubic-bezier(0.16,1,0.3,1)',
                  }}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-6 pb-6 pt-0 ${isDark ? 'border-t border-[#2D2D2F]' : 'border-t border-[#F4F4F5]'
                        }`}
                      style={{
                        opacity: isOpen ? 1 : 0,
                        transform: isOpen ? 'translateY(0)' : 'translateY(-6px)',
                        transition: 'opacity 260ms ease, transform 260ms ease',
                        transitionDelay: isOpen ? '80ms' : '0ms',
                      }}
                    >
                      <p
                        className={`mt-4 text-sm leading-relaxed ${isDark ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                          }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Warm apricot gradient accent bar at bottom when open */}
                <div
                  aria-hidden
                  className="absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-300"
                  style={{
                    background: 'linear-gradient(90deg, #F9A66C, #FFC94B, #F17A7E)',
                    transform: isOpen ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 350ms cubic-bezier(0.16,1,0.3,1)',
                  }}
                />
              </div>
            );
          })}

          {/* 7th cell: CTA card */}
          <div
            className="relative rounded-3xl border border-dashed border-[#D4D4D8] bg-transparent flex flex-col items-center justify-center gap-4 p-8 text-center group hover:border-[#F9A66C]/50 hover:bg-[#FDF7F2] transition-all duration-300 min-h-[160px]"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#F9A66C]/15 border border-[#F9A66C]/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <MessageSquare className="w-5 h-5 text-[#4A6163]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#18181B]">Have another question?</p>
              <p className="text-xs text-[#71717A] mt-0.5">I&apos;d love to hear from you.</p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#18181B] text-white text-xs font-bold hover:bg-[#27272A] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A66C]"
            >
              Get in touch
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
