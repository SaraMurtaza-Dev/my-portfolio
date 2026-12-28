'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Cookie, X, Check } from 'lucide-react';

export type CookieConsentChoice = 'all' | 'essential' | null;

const emptySubscribe = () => () => { };

export default function CookieConsent() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isClient) return;
    const saved = localStorage.getItem('sara-portfolio-cookie-consent');
    if (!saved) {
      // Small delay so it doesn't pop up immediately before hero renders
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isClient]);

  const handleChoice = (choice: 'all' | 'essential') => {
    localStorage.setItem('sara-portfolio-cookie-consent', choice);
    setIsVisible(false);
    window.dispatchEvent(
      new CustomEvent('cookieConsentChanged', { detail: { choice } })
    );
  };

  if (!isClient || !isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie and Privacy Consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-content-fade"
    >
      <div className="p-5 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#E4E4E7] shadow-xl text-[#18181B] space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F9A66C]/20 flex items-center justify-center text-[#4A6163]">
              <Cookie className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#18181B]">Cookie & Privacy Choices</h3>
          </div>
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="p-1 text-[#52525B] hover:text-[#18181B] rounded-lg hover:bg-[#F9FAF4] transition-colors focus-visible:outline-none"
            aria-label="Close cookie banner with essential settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-[#52525B] leading-relaxed">
          We use essential browser storage for interface settings, and optional privacy-friendly analytics to measure page visits. No personal advertising trackers are used.
          Learn more in our{' '}
          <Link href="/privacy" className="text-[#4A6163] font-semibold underline hover:text-[#18181B]">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleChoice('all')}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#4A6163] text-white font-semibold text-xs hover:bg-[#394c4e] hover:scale-[1.02] active:scale-98 transition-all shadow-xs focus-visible:outline-none"
          >
            <Check className="w-3.5 h-3.5" />
            Accept All
          </button>
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="flex-1 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#F9FAF4] border border-[#E4E4E7] text-[#18181B] font-medium text-xs hover:bg-[#FFFFFF] hover:border-[#D4D4D8] transition-colors focus-visible:outline-none"
          >
            Essential Only
          </button>
        </div>
      </div>
    </div>
  );
}
