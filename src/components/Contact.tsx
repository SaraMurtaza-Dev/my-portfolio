'use client';

import { useState, useEffect, useRef } from 'react';
import { portfolioData } from '@/data/portfolio';
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  ArrowUpRight,
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  MessageSquareCode,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';

const FOCUS_AREAS = [
  { id: 'ai-agent-systems', label: 'AI Agent Systems' },
  { id: 'business-automation', label: 'Business Automation' },
  { id: 'full-stack-ai', label: 'Full-Stack AI' },
  { id: 'fde-opportunities', label: 'FDE Opportunities' },
];

const QUICK_TOPICS = [
  { id: 'ai-agent-architecture', label: 'AI Agent Architecture', focusId: 'ai-agent-systems' },
  { id: 'workflow-automation', label: 'Workflow Automation', focusId: 'business-automation' },
  { id: 'ai-product-development', label: 'AI Product Development', focusId: 'full-stack-ai' },
  { id: 'technical-consulting', label: 'Technical Consulting', focusId: 'fde-opportunities' },
];

const AVAILABILITY_ITEMS = [
  'Full-time FDE roles',
  'Freelance AI projects',
  'Remote collaborations',
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const { profile } = portfolioData;

  // Entrance visibility state
  const [isVisible, setIsVisible] = useState(false);

  // Email copy state
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  // Live time in Islamabad (PKT, UTC+5)
  const [pkTime, setPkTime] = useState<string>('');

  // Interactive Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('ai-agent-systems');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
    } else {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.05, rootMargin: '80px 0px 0px 0px' }
      );

      if (sectionRef.current) {
        observer.observe(sectionRef.current);
      }

      const timer = setTimeout(() => setIsVisible(true), 300);
      return () => {
        observer.disconnect();
        clearTimeout(timer);
      };
    }
  }, []);

  // Update live Islamabad clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(now);
        setPkTime(timeStr);
      } catch {
        setPkTime('');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profile.email);
        setCopied(true);
        setCopyError(false);
        setTimeout(() => setCopied(false), 3000);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      setCopyError(true);
      setTimeout(() => setCopyError(false), 4000);
    }
  };

  const handleQuickTopicClick = (topic: typeof QUICK_TOPICS[0]) => {
    setSelectedTopic(topic.focusId);
    const formNameInput = document.getElementById('contact-name');
    if (formNameInput) {
      formNameInput.focus();
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const activeFocus = FOCUS_AREAS.find((t) => t.id === selectedTopic);
    const topicLabel = activeFocus ? activeFocus.label : selectedTopic;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          topic: topicLabel,
          message,
          honeypot,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message. Please try again or email directly.');
      }

      setSubmitStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: unknown) {
      setSubmitStatus('error');
      const msg = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="pt-24 pb-20 sm:pt-32 sm:pb-28 border-t border-[#E4E4E7] bg-[#F9FAF4] relative overflow-hidden scroll-mt-16 sm:scroll-mt-20"
    >
      {/* Ambient background glow accents */}
      <div
        className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-br from-[#F9A66C]/15 via-amber-400/10 to-transparent rounded-full blur-3xl pointer-events-none transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'
          }`}
      />

      <div className="content-container relative z-10 space-y-12 sm:space-y-16">
        {/* Section Heading with Entrance Animation */}
        <div
          className={`max-w-3xl space-y-4 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
        >
          {/* <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4A6163] font-semibold bg-[#F9A66C]/20 px-3 py-1 rounded-full border border-[#F9A66C]/40">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#4A6163]" />
            <span>Direct Channels & Inquiries</span>
          </div> */}

          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B] leading-tight"
          >
            Have a project in mind?{' '}
            <span className="text-[#4A6163] bg-[#F9A66C]/25 px-2 py-0.5 rounded-lg">Let&apos;s build together.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-2xl">
            Whether you&apos;re building AI agents, automating business workflows, or looking for a Forward Deployed AI Engineer, let&apos;s turn your ideas into working systems.
          </p>
        </div>

        {/* 2-Column Collaboration Command Center */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Direct Communication & Live Telemetry (5 Cols) */}
          <div
            style={{ transitionDelay: isVisible ? '150ms' : '0ms' }}
            className={`lg:col-span-5 space-y-6 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            {/* Primary Email Card */}
            <div className="group rounded-3xl bg-[#FFFFFF] border border-[#E4E4E7] p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-[#F9A66C]/60 transition-all duration-300 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F9A66C]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] font-semibold">
                    Direct Email Address
                  </span>
                  {/* <span className="text-[10px] font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Primary Channel
                  </span> */}
                </div>

                <a
                  href={`mailto:${profile.email}`}
                  className="text-lg sm:text-xl font-mono font-bold text-[#18181B] hover:text-[#4A6163] transition-colors break-all block"
                >
                  {profile.email}
                </a>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4A6163] text-white text-xs font-semibold hover:bg-[#394c4e] transition-all duration-200 shadow-sm shadow-[#4A6163]/25 hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Me Directly</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] text-[#18181B] text-xs font-medium hover:bg-[#F9A66C]/20 hover:border-[#F9A66C]/40 transition-all duration-200 cursor-pointer active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#52525B]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              {copyError && (
                <p className="text-[11px] font-mono text-amber-700">
                  Clipboard blocked by browser — please copy address manually.
                </p>
              )}

              {/* Quick Discussion Topics */}
              <div className="pt-4 border-t border-[#E4E4E7] space-y-2.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] font-semibold block">
                  Quick Discussion Topics
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleQuickTopicClick(topic)}
                      className="text-xs font-medium px-3 py-1.5 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] text-[#52525B] hover:text-[#18181B] hover:bg-[#F9A66C]/25 hover:border-[#F9A66C]/50 transition-all duration-200 cursor-pointer text-left transform active:scale-95 flex items-center gap-1"
                    >
                      <span>{topic.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-50" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Availability & Telemetry Card */}
            <div className="rounded-3xl bg-[#FFFFFF] border border-[#E4E4E7] p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-bold text-[#18181B]">Available for Opportunities</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  Active
                </span>
              </div>

              <ul className="space-y-1.5 text-xs text-[#52525B]">
                {AVAILABILITY_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E4E4E7]">
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-[11px] font-mono text-[#71717A]">
                    <MapPin className="w-3 h-3 text-[#4A6163]" />
                    <span>Location</span>
                  </div>
                  <p className="text-xs font-semibold text-[#18181B] truncate">
                    {profile.location || 'Islamabad, PK'}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-[11px] font-mono text-[#71717A]">
                    <Clock className="w-3 h-3 text-[#4A6163]" />
                    <span>Local Time (PKT)</span>
                  </div>
                  <p className="text-xs font-mono font-semibold text-[#18181B]">
                    {pkTime || 'UTC+5:00'}
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Social Profiles Card */}
            {(profile.github || profile.linkedin) && (
              <div className="rounded-3xl bg-[#FFFFFF] border border-[#E4E4E7] p-5 shadow-xs flex items-center justify-between gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#71717A] font-semibold">
                  Verified Profiles:
                </span>
                <div className="flex items-center gap-2">
                  {profile.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#E4E4E7] text-xs font-medium text-[#18181B] hover:border-[#F9A66C] hover:bg-[#F9A66C]/20 hover:text-[#18181B] transition-all duration-200 shadow-2xs"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  )}
                  {profile.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#E4E4E7] text-xs font-medium text-[#18181B] hover:border-[#F9A66C] hover:bg-[#F9A66C]/20 hover:text-[#18181B] transition-all duration-200 shadow-2xs"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Message & Project Brief Composer (7 Cols) */}
          <div
            style={{ transitionDelay: isVisible ? '250ms' : '0ms' }}
            className={`lg:col-span-7 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            <div className="rounded-3xl bg-[#FFFFFF] border border-[#E4E4E7] p-6 sm:p-8 lg:p-9 shadow-lg relative overflow-hidden space-y-6">
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#F9A66C]/20 text-[#4A6163] flex items-center justify-center">
                      <MessageSquareCode className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#18181B]">
                      Start a Conversation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#52525B]">
                    Tell me about your project, business challenge, or engineering opportunity.
                  </p>
                </div>

                {/* <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-[#4A6163] bg-[#F9A66C]/20 px-2.5 py-1 rounded-full border border-[#F9A66C]/40 flex-shrink-0">
                  <Sparkles className="w-3 h-3 text-[#4A6163]" />
                  <span>Direct Routing</span>
                </span> */}
              </div>

              {/* Form Body */}
              <form onSubmit={handleFormSubmit} className="space-y-5">
                {/* Focus Area Selector Pills */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#71717A] font-semibold">
                    1. Focus Area
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {FOCUS_AREAS.map((area) => {
                      const isSelected = selectedTopic === area.id;
                      return (
                        <button
                          key={area.id}
                          type="button"
                          onClick={() => setSelectedTopic(area.id)}
                          className={`text-xs font-medium py-2 px-2.5 rounded-xl border text-center transition-all duration-200 cursor-pointer transform active:scale-95 ${isSelected
                            ? 'bg-[#F9A66C] text-[#18181B] font-semibold border-[#F9A66C] shadow-sm scale-102 ring-2 ring-[#F9A66C]/30'
                            : 'bg-[#F9FAF4] text-[#52525B] border-[#E4E4E7] hover:border-[#D4D4D8] hover:text-[#18181B] hover:bg-[#FFFFFF]'
                            }`}
                        >
                          {area.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name and Email Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-[#71717A] font-semibold"
                    >
                      2. Name / Organization
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Rivera or Acme AI"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#E4E4E7] bg-[#F9FAF4] text-[#18181B] placeholder-[#A1A1AA] focus:outline-none focus:border-[#F9A66C] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#F9A66C]/30 transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#71717A] font-semibold"
                    >
                      3. Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#E4E4E7] bg-[#F9FAF4] text-[#18181B] placeholder-[#A1A1AA] focus:outline-none focus:border-[#F9A66C] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#F9A66C]/30 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#71717A] font-semibold"
                  >
                    4. Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your business problem, desired AI solution, or engineering opportunity..."
                    className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#E4E4E7] bg-[#F9FAF4] text-[#18181B] placeholder-[#A1A1AA] focus:outline-none focus:border-[#F9A66C] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#F9A66C]/30 transition-all duration-200 resize-y"
                  />
                </div>

                {/* Hidden Honeypot for Bot Protection */}
                <input
                  type="text"
                  name="user_website_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden pointer-events-none opacity-0 absolute -z-10"
                  aria-hidden="true"
                />

                {/* Pre-submission Transparency Note */}
                <p className="text-[11px] text-[#71717A] leading-relaxed">
                  Your message will be sent directly to Sara&apos;s personal inbox. No email client required.
                </p>

                {/* Submit / Action Bar */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F9A66C] text-[#18181B] text-xs sm:text-sm font-bold transition-all duration-200 shadow-md shadow-[#F9A66C]/30 ${isSubmitting
                      ? 'opacity-75 cursor-not-allowed'
                      : 'hover:bg-[#F17A7E] hover:text-white cursor-pointer transform hover:scale-[1.02] active:scale-95'
                      }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#18181B]" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2 text-xs text-[#71717A]">
                    <ShieldCheck className="w-4 h-4 text-[#4A6163] flex-shrink-0" />
                    <span>Direct to Sara</span>
                  </div>
                </div>

                {/* Success Confirmation Banner */}
                {submitStatus === 'success' && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start gap-3 shadow-xs animate-in fade-in duration-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold">Inquiry sent successfully!</p>
                      <p className="text-emerald-800 text-xs">
                        Thank you for reaching out. I have received your message in my inbox and will get back to you soon.
                      </p>
                    </div>
                  </div>
                )}

                {/* Error Banner */}
                {submitStatus === 'error' && (
                  <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm flex items-start gap-3 shadow-xs animate-in fade-in duration-300">
                    <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1.5 flex-1">
                      <p className="font-bold">Message Delivery Issue</p>
                      <p className="text-rose-800 text-xs">
                        {errorMessage || 'Failed to send message. Please try again.'}
                      </p>
                      <p className="text-[11px] text-rose-700">
                        You can also email directly to{' '}
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="font-mono font-semibold underline hover:text-rose-950 cursor-pointer"
                        >
                          {profile.email}
                        </button>
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

