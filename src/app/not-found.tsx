import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Home, Compass, Sparkles, Layers } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you requested could not be located.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F9FAF4] text-[#18181B] flex flex-col justify-between">
      {/* Header Bar */}
      <header className="py-6 px-6 md:px-12 border-b border-[#E4E4E7] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-[#18181B] hover:text-[#4A6163] transition-colors"
          >
            {portfolioData.profile.name}
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B] hover:text-[#18181B] transition-colors"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-md text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#F9A66C]/20 text-[#4A6163] border border-[#F9A66C]/40 mb-2">
            <Compass className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-[#4A6163] font-semibold bg-[#F9A66C]/20 px-3 py-1 rounded-full border border-[#F9A66C]/40 inline-block">
              404 — Page Not Found
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
              Looking for something specific?
            </h1>
            <p className="text-base text-[#52525B] leading-relaxed">
              The page or case study you requested could not be located. It may have been moved, renamed, or is currently in development.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F9A66C] text-[#18181B] font-semibold text-sm hover:bg-[#F17A7E] hover:text-white hover:scale-[1.02] active:scale-98 transition-all shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Homepage
            </Link>
            <Link
              href="/#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#E4E4E7] text-[#18181B] font-medium text-sm hover:border-[#D4D4D8] hover:bg-[#F9FAF4] transition-colors"
            >
              <Layers className="w-4 h-4 text-[#4A6163]" />
              Services
            </Link>
            <Link
              href="/#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#E4E4E7] text-[#18181B] font-medium text-sm hover:border-[#D4D4D8] hover:bg-[#F9FAF4] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#4A6163]" />
              Featured Work
            </Link>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="py-6 px-6 text-center text-xs text-[#52525B] border-t border-[#E4E4E7]">
        © {new Date().getFullYear()} {portfolioData.profile.name} · All rights reserved.
      </footer>
    </div>
  );
}
