'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const { profile } = portfolioData;

  const hasResume = Boolean(profile.resumeUrl);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Work' },
    { href: '#journey', label: 'Journey' },
    { href: '#skills', label: 'Skills' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section for indicator
  useEffect(() => {
    const sectionIds = ['about', 'services', 'projects', 'journey', 'skills', 'faq', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Handle escape key and focus trap for mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const isDark = activeSection === 'journey';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-200">
      <div className="content-container pt-3 sm:pt-4">
        <nav
          aria-label="Main Navigation"
          className={`mx-auto flex items-center justify-between px-4 sm:px-6 py-3 rounded-2xl border transition-all duration-500 ${isDark
            ? 'bg-[#18181B]/90 backdrop-blur-md border-zinc-800 text-white shadow-xl shadow-black/30'
            : scrolled
              ? 'bg-[#F9FAF4]/90 backdrop-blur-md border-[#E4E4E7] shadow-sm'
              : 'bg-[#FFFFFF]/80 backdrop-blur-sm border-[#E4E4E7]/80'
            }`}
        >
          {/* Brand Logo & Name */}
          <Link
            href="/"
            className={`flex items-center gap-2.5 transition-colors focus-visible:outline-none ${isDark ? 'text-white hover:text-[#F9A66C]' : 'text-[#18181B] hover:text-[#4A6163]'
              }`}
          >
            <span
              className="w-8 h-8 rounded-lg font-bold flex items-center justify-center text-sm shadow-sm transition-colors bg-[#4A6163] text-[#F9FAF4] font-mono"
            >
              {profile.name.charAt(0)}
            </span>
            <div className="flex flex-col">
              <span
                className={`font-bold text-sm tracking-tight leading-none ${isDark ? 'text-white' : 'text-[#18181B]'
                  }`}
              >
                {profile.name}
              </span>
              <span
                className={`text-[11px] font-mono leading-tight ${isDark ? 'text-zinc-400' : 'text-[#52525B]'
                  }`}
              >
                {profile.role}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${isActive
                    ? 'text-[#18181B] bg-[#F9A66C] font-semibold shadow-xs'
                    : isDark
                      ? 'text-zinc-300 hover:text-white hover:bg-zinc-800'
                      : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F9FAF4]'
                    }`}
                >
                  {link.label}
                </a>
              );
            })}

            {hasResume && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`ml-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${isDark
                  ? 'bg-zinc-800 text-zinc-200 border border-zinc-700 hover:bg-[#F9A66C] hover:text-black hover:border-[#F9A66C]'
                  : 'bg-[#4A6163] text-white hover:bg-[#394c4e] shadow-xs'
                  }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Resume
                <ArrowUpRight className="w-3 h-3 opacity-70" />
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
            className={`md:hidden flex items-center justify-center w-11 h-11 rounded-xl transition-colors focus-visible:outline-none ${isDark
              ? 'text-zinc-300 hover:text-white hover:bg-zinc-800 border border-zinc-700'
              : 'text-[#18181B] hover:bg-[#F9FAF4] border border-[#E4E4E7]'
              }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Dropdown / Backdrop */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="md:hidden fixed inset-x-0 top-[72px] bottom-0 bg-[#18181B]/40 backdrop-blur-sm z-40 flex flex-col p-4 animate-in fade-in duration-150"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-4 py-3 rounded-xl text-base font-medium text-[#18181B] hover:bg-[#F9A66C]/20 hover:text-[#18181B] transition-colors"
                >
                  {link.label}
                </a>
              ))}

              {hasResume && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="inline-flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold text-[#18181B] bg-[#F9A66C] hover:bg-[#F17A7E] hover:text-white transition-colors shadow-xs"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Resume
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
