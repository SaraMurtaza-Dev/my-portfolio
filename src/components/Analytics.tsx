'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    // Respect Do Not Track
    if (typeof window !== 'undefined' && (navigator.doNotTrack === '1' || (window as unknown as { doNotTrack?: string }).doNotTrack === '1')) {
      return;
    }

    const consent = localStorage.getItem('sara-portfolio-cookie-consent');
    if (consent === 'all' && gaId && typeof window !== 'undefined' && 'gtag' in window) {
      // @ts-expect-error gtag is defined when GA loads
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
      });
    }
  }, [gaId]);

  if (!gaId) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('consent', 'default', {
              'analytics_storage': 'denied'
            });
            gtag('config', '${gaId}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
