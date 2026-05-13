import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { OrganizationSchema } from '@/components/seo/StructuredData';
import { BUSINESS, SITE_URL } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  themeColor: '#1E3A8A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.shortName} — Tucson AZ Master Electrician | Oro Valley & SaddleBrooke`,
    template: `%s | ${BUSINESS.shortName} — Tucson AZ Electrician`,
  },
  description:
    'Licensed master electricians serving Oro Valley, Tucson & SaddleBrooke for 17+ years. Panel upgrades, smart home, repairs, troubleshooting. BuildZoom 98, top 16% of AZ contractors.',
  applicationName: BUSINESS.shortName,
  keywords: [
    'Tucson electrician',
    'Oro Valley electrician',
    'SaddleBrooke electrician',
    'electrical panel upgrade Tucson',
    'smart home installation Oro Valley',
    'licensed electrician Northwest Tucson',
    'residential electrician AZ',
    'commercial electrician Tucson',
  ],
  authors: [{ name: BUSINESS.owner }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: BUSINESS.shortName,
    title: `${BUSINESS.shortName} — Tucson AZ Master Electrician`,
    description:
      'Licensed master electricians serving Oro Valley, Tucson & SaddleBrooke. 17+ years experience, BuildZoom score 98.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BUSINESS.shortName} — Tucson AZ Master Electrician`,
    description:
      'Licensed master electricians serving Oro Valley, Tucson & SaddleBrooke. 17+ years experience.',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  formatDetection: { telephone: true, address: true, email: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col font-sans bg-white text-ink-body">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-white focus:shadow-lift"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <OrganizationSchema />
      </body>
    </html>
  );
}
