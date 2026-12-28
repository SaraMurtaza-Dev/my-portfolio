import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, FileCheck, Code, AlertCircle, Scale } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms and conditions governing the use of ${portfolioData.profile.name}'s portfolio and consulting website.`,
  alternates: {
    canonical: '/terms',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfService() {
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
              <Scale className="w-3.5 h-3.5" />
              <span>Agreement & Guidelines</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#18181B]">
              Terms of Service
            </h1>
            <p className="text-sm text-[#52525B]">
              Last updated: {lastUpdated} · Effective immediately
            </p>
          </div>

          {/* Intro statement */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7] space-y-3">
            <p className="text-base text-[#18181B] leading-relaxed">
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of this website ({profile.websiteUrl || 'https://saramurtaza.dev'}), operated by <strong>{profile.name}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By accessing or browsing this website, you agree to be bound by these Terms. If you do not agree, please discontinue use of the website.
            </p>
          </div>

          {/* Section 1: Use of Website */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-[#18181B]">
              <FileCheck className="w-5 h-5 text-[#4A6163]" />
              <h2>1. Permitted Use & Audience</h2>
            </div>
            <div className="space-y-3 text-[#52525B] leading-relaxed text-sm sm:text-base">
              <p>
                This website is provided for informational and professional portfolio demonstration purposes, allowing prospective clients, recruiters, and engineering collaborators to evaluate {profile.name}&apos;s AI systems capabilities, technical case studies, and consulting offerings.
              </p>
              <p>You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Attempt to reverse-engineer, disrupt, or probe the website infrastructure or underlying hosting systems.</li>
                <li>Submit automated spam, malicious payloads, or misleading communications through the project brief forms.</li>
                <li>Misrepresent your identity or affiliation when contacting us.</li>
              </ul>
            </div>
          </section>

          {/* Section 2: Intellectual Property */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-[#18181B]">
              <Code className="w-5 h-5 text-[#4A6163]" />
              <h2>2. Intellectual Property Rights</h2>
            </div>
            <div className="space-y-3 text-[#52525B] leading-relaxed text-sm sm:text-base">
              <p>
                All content on this website, including but not limited to case study narratives, architecture diagrams, written technical copy, 3D WebGL visualizations, and site design, is the exclusive intellectual property of {profile.name} or used under applicable licenses.
              </p>
              <p>
                <strong>Open Source Code:</strong> Public repositories linked to from this website (e.g., on GitHub) are subject to their respective open-source licenses (such as MIT or Apache 2.0). Proprietary client architectures showcased in case studies are presented with appropriate confidentiality safeguards and remain the property of their respective owners.
              </p>
            </div>
          </section>

          {/* Section 3: Consulting Engagements */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#18181B]">3. Consulting & Engineering Services</h2>
            <div className="space-y-3 text-[#52525B] leading-relaxed text-sm sm:text-base">
              <p>
                Information presented on this website does not constitute a binding contract or formal offer of employment/consulting. Any formal commercial collaboration, software deliverable, or technical advisory agreement requires an executed Statement of Work (SOW) or consulting contract detailing project scope, deliverables, timeline, intellectual property transfer, and fees.
              </p>
            </div>
          </section>

          {/* Section 4: Disclaimers & Limitation of Liability */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-[#18181B]">
              <AlertCircle className="w-5 h-5 text-[#4A6163]" />
              <h2>4. Disclaimers & Limitation of Liability</h2>
            </div>
            <div className="space-y-3 text-[#52525B] leading-relaxed text-sm sm:text-base">
              <p>
                This website and all demonstration materials are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, whether express or implied.
              </p>
              <p>
                While we strive for 100% accuracy in technical metrics, benchmarks, and project documentation, we do not warrant that all materials are free from unintentional typographical errors or that external third-party APIs referenced in demonstration links will remain uninterrupted.
              </p>
              <p>
                To the maximum extent permitted by applicable law, {profile.name} shall not be liable for any indirect, incidental, special, or consequential damages resulting from your access to or use of this website.
              </p>
            </div>
          </section>

          {/* Section 5: External Links */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#18181B]">5. External Links</h2>
            <p className="text-[#52525B] leading-relaxed text-sm sm:text-base">
              This website contains links to external third-party websites, including GitHub, LinkedIn, and live project deployments. We do not control and are not responsible for the content, security, or privacy policies of third-party platforms.
            </p>
          </section>

          {/* Section 6: Contact */}
          <section className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7] space-y-3">
            <h2 className="text-lg font-bold text-[#18181B]">Questions About Terms</h2>
            <p className="text-sm text-[#52525B]">
              For questions regarding these Terms or legal matters, please reach out via email:
            </p>
            <p className="text-sm">
              <a href={`mailto:${profile.email}`} className="text-[#4A6163] font-semibold underline">
                {profile.email}
              </a>
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-[#E4E4E7] bg-[#FFFFFF] text-xs text-[#52525B]">
        <div className="content-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-[#18181B] transition-colors">Portfolio</Link>
            <Link href="/privacy" className="hover:text-[#18181B] transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
