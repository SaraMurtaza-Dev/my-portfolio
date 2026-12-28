'use client';

import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';
import { ArrowUp, Cookie, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const { profile } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCookiePreferences = () => {
    localStorage.removeItem('sara-portfolio-cookie-consent');
    window.location.reload();
  };

  return (
    <footer className="py-12 border-t border-[#E4E4E7] bg-[#FFFFFF] text-xs text-[#52525B]">
      <div className="content-container space-y-6">
        {/* Top row: Attribution + Social Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Attribution & Copyright */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F9A66C]" aria-hidden="true" />
            <p>
              © {new Date().getFullYear()} {profile.name} · {profile.role}
            </p>
          </div>

          {/* Social Links — important for SEO authority (backlink signals) */}
          <nav aria-label="Social media links" className="flex items-center gap-4">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="inline-flex items-center gap-1.5 text-[#52525B] hover:text-[#18181B] transition-colors focus-visible:outline-none"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{profile.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 text-[#52525B] hover:text-[#18181B] transition-colors focus-visible:outline-none"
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
                className="inline-flex items-center gap-1.5 text-[#52525B] hover:text-[#18181B] transition-colors focus-visible:outline-none"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
          </nav>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#E4E4E7]" role="separator" />

        {/* Bottom row: Legal + Cookie + Back to top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Legal & Cookie Links */}
          <nav aria-label="Legal links" className="flex flex-wrap items-center justify-center gap-5 text-[#52525B]">
            <Link
              href="/privacy"
              className="hover:text-[#18181B] transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            <span className="text-zinc-300" aria-hidden="true">·</span>
            <Link
              href="/terms"
              className="hover:text-[#18181B] transition-colors underline-offset-4 hover:underline"
            >
              Terms of Service
            </Link>
            <span className="text-zinc-300" aria-hidden="true">·</span>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="inline-flex items-center gap-1 text-[#52525B] hover:text-[#18181B] transition-colors focus-visible:outline-none"
            >
              <Cookie className="w-3 h-3 text-[#4A6163]" aria-hidden="true" />
              <span>Cookie Settings</span>
            </button>
          </nav>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4E4E7] text-[#18181B] hover:bg-[#F9FAF4] hover:border-[#D4D4D8] transition-colors focus-visible:outline-none"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#4A6163]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
