import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Shield, Lock, Eye, FileText, Mail } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy policy for ${portfolioData.profile.name}'s portfolio and consulting website. Learn how your data is collected, used, and protected.`,
  alternates: {
    canonical: '/privacy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicy() {
  const { profile } = portfolioData;
  const lastUpdated = 'September 11, 2026';

  return (
    <div className="min-h-screen bg-[#F9FAF4] text-[#18181B]">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-nav border-b border-[#E4E4E7]">
        <div className="content-container py-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B] hover:text-[#18181B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F9A66C]" />
            <span className="text-xs font-mono font-medium text-[#18181B]">
              {profile.name} · Legal
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="content-container py-16 sm:py-24 max-w-4xl">
        <div className="space-y-12">
          {/* Title Header */}
          <div className="space-y-4 border-b border-[#E4E4E7] pb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9A66C]/20 text-[#4A6163] text-xs font-mono font-semibold">
              <Shield className="w-3.5 h-3.5" />
              <span>Data Protection & Privacy</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B]">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#52525B]">
              Last updated: {lastUpdated} · Effective immediately
            </p>
          </div>

          {/* Intro statement */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7] space-y-3">
            <p className="text-base text-[#18181B] leading-relaxed">
              This Privacy Policy explains how <strong>{profile.name}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) collects, uses, and safeguards information when you visit this website ({profile.websiteUrl || 'https://saramurtaza.dev'}). We are committed to protecting your personal data and respecting your privacy in compliance with applicable data protection laws, including GDPR and CCPA.
            </p>
          </div>

          {/* Section 1: Information We Collect */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-[#18181B]">
              <Eye className="w-5 h-5 text-[#4A6163]" />
              <h2>1. Information We Collect</h2>
            </div>
            <div className="space-y-3 text-[#52525B] leading-relaxed text-sm sm:text-base">
              <p>
                We minimize data collection and only collect information you voluntarily provide or that is technically required to serve this website:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Direct Inquiries & Project Briefs:</strong> When you contact us via the project brief form or direct email, we receive your name, email address, company or project context, and any message details you submit.
                </li>
                <li>
                  <strong>Technical & Server Logs:</strong> Standard server logs collected by our hosting infrastructure (IP address, browser user-agent, operating system, and timestamp) for security monitoring, DDoS mitigation, and uptime diagnostics.
                </li>
                <li>
                  <strong>Privacy-Preserving Analytics (Optional):</strong> If you grant consent via our cookie banner, we may collect aggregated, pseudonymous usage statistics (such as page views and referral sources) without tracking personal identities across third-party websites.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 2: How We Use Your Information */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-[#18181B]">
              <FileText className="w-5 h-5 text-[#4A6163]" />
              <h2>2. How We Use Your Information</h2>
            </div>
            <div className="space-y-3 text-[#52525B] leading-relaxed text-sm sm:text-base">
              <p>Your information is used exclusively for legitimate business purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Responding to your project inquiries, technical consulting requests, and scheduling discovery calls.</li>
                <li>Evaluating prospective engineering scope, architectural requirements, and Statements of Work (SOW).</li>
                <li>Maintaining website security, diagnosing technical errors, and preventing fraudulent submissions.</li>
              </ul>
              <p className="font-medium text-[#18181B]">
                We do not sell, rent, monetize, or trade your personal information to third-party advertisers or data brokers under any circumstances.
              </p>
            </div>
          </section>

          {/* Section 3: Cookies & Local Storage */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-[#18181B]">
              <Lock className="w-5 h-5 text-[#4A6163]" />
              <h2>3. Cookies & Local Storage</h2>
            </div>
            <div className="space-y-3 text-[#52525B] leading-relaxed text-sm sm:text-base">
              <p>
                This website uses minimal browser storage:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Essential Local Storage:</strong> Stores your cookie consent selection (`cookie-consent-choice`) so you are not prompted repeatedly.
                </li>
                <li>
                  <strong>Analytics Cookies (Optional):</strong> Activated only if you select &ldquo;Accept All&rdquo; in the cookie banner. You can reset your preferences at any time by clearing your browser cache.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4: Data Retention & Security */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#18181B]">4. Data Retention & Security</h2>
            <p className="text-[#52525B] leading-relaxed text-sm sm:text-base">
              Inquiries and project correspondence are retained for as long as necessary to fulfill consulting engagements, maintain professional records, or satisfy legal requirements. We utilize modern encrypted protocols (HTTPS/TLS) across all communications and secure industry-standard email systems.
            </p>
          </section>

          {/* Section 5: Your Rights */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#18181B]">5. Your Data Rights</h2>
            <div className="space-y-3 text-[#52525B] leading-relaxed text-sm sm:text-base">
              <p>
                Under applicable privacy laws (such as GDPR, UK GDPR, and CCPA/CPRA), you have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Request a copy of the personal data we hold about you.</li>
                <li>Request the correction or complete deletion of your personal contact records.</li>
                <li>Object to or restrict the processing of your data.</li>
                <li>Withdraw consent at any time without affecting the lawfulness of prior processing.</li>
              </ul>
              <p>
                To exercise any of these rights, please email us directly at{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-semibold text-[#18181B] underline hover:text-[#4A6163]"
                >
                  {profile.email}
                </a>
                . We will respond promptly within 30 days.
              </p>
            </div>
          </section>

          {/* Section 6: Contact Information */}
          <section className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7] space-y-4">
            <div className="flex items-center gap-2 text-lg font-bold text-[#18181B]">
              <Mail className="w-5 h-5 text-[#4A6163]" />
              <h2>Contact & Inquiries</h2>
            </div>
            <p className="text-sm text-[#52525B]">
              If you have any questions or concerns regarding this Privacy Policy or our data practices, please get in touch:
            </p>
            <div className="space-y-1 text-sm text-[#18181B]">
              <p><strong>{profile.name}</strong> · AI Developer & Systems Consultant</p>
              <p>Email: <a href={`mailto:${profile.email}`} className="text-[#4A6163] font-semibold underline">{profile.email}</a></p>
              <p>Website: <a href={profile.websiteUrl || 'https://saramurtaza.dev'} className="text-[#4A6163] font-semibold underline">{profile.websiteUrl || 'https://saramurtaza.dev'}</a></p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-[#E4E4E7] bg-[#FFFFFF] text-xs text-[#52525B]">
        <div className="content-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-[#18181B] transition-colors">Portfolio</Link>
            <Link href="/terms" className="hover:text-[#18181B] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
