import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const DESCRIPTION =
  'SethuCMS is an open-source, security-first content management system that works with the database you already have.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'SethuCMS', template: '%s' },
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'SethuCMS',
    title: 'SethuCMS',
    description: DESCRIPTION,
  },
  twitter: { card: 'summary', title: 'SethuCMS', description: DESCRIPTION },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

/** Every page shares the same top bar and footer. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="topbar">
          <div className="wrap">
            <Header />
          </div>
        </div>
        <main id="main">{children}</main>
        <div className="wrap">
          <Footer />
        </div>
        {/* Page views, counted by Vercel. No cookies, no personal data. */}
        <Analytics />
      </body>
    </html>
  );
}
