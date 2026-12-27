import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import UmamiAnalytics from '@/components/analytics/UmamiAnalytics';
import Footer from '@/components/common/Footer';
import Navbar from '@/components/common/Navbar';
import OnekoCat from '@/components/common/OnekoCat';
import Preloader from '@/components/common/Preloader';
import { ThemeProvider } from '@/components/common/ThemeProviders';
import PersonJsonLd from '@/components/seo/PersonJsonLd';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { preloaderConfig } from '@/config/Preloader';
import ReactLenis from 'lenis/react';
import { ViewTransitions } from 'next-view-transitions';

import './globals.css';

export const metadata = getMetadata('/');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <body className={`font-hanken-grotesk antialiased`}>
          {preloaderConfig.enabled && (
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(){try{var k=${JSON.stringify(preloaderConfig.storageKey)};var once=${preloaderConfig.showOncePerSession};var onReload=${preloaderConfig.showOnReload};var rm=${preloaderConfig.respectReducedMotion}&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var nav=window.performance&&window.performance.getEntriesByType&&window.performance.getEntriesByType('navigation')[0];var isReload=nav&&nav.type==='reload';if(rm||(once&&!(onReload&&isReload)&&window.sessionStorage.getItem(k)==='1')){document.documentElement.dataset.preloaderDone='1';}}catch(e){}})();`,
              }}
            />
          )}
          <Preloader />
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <PersonJsonLd />
            <ReactLenis root>
              <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-y-0 left-1/2 z-20 hidden w-full max-w-3xl -translate-x-1/2 border-x border-black/[0.07] sm:block dark:border-white/[0.08]"
              />
              <Navbar />
              {children}
              <OnekoCat />
              <Footer />
              <UmamiAnalytics />
              <GoogleAnalytics />
            </ReactLenis>
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
