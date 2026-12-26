import './globals.css';
import { Manrope, JetBrains_Mono } from 'next/font/google';
import Nav from '@/components/Nav';
import { LightboxProvider } from '@/components/Lightbox';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import { getSite } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteUrl()),
  alternates: { canonical: siteUrl() },
  title: {
    default: 'Ramprakash Rabindran — Cyber Threat Intelligence Analyst',
    template: '%s — Ramprakash Rabindran',
  },
  description:
    'Cyber threat intelligence analyst in Kuala Lumpur. Vulnerability and threat actor tracking for enterprises across Asia-Pacific, written up as advisories security teams can act on.',
  openGraph: {
    url: siteUrl(),
    title: 'Ramprakash Rabindran — Cyber Threat Intelligence Analyst',
    description:
      'Vulnerability and threat actor tracking for enterprises across Asia-Pacific, written up as advisories security teams can act on.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  const site = getSite();

  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <LightboxProvider>
        <ScrollProgress />
        <Nav name={site.logo || site.name} />
        <div className="relative">
          <div aria-hidden className="pointer-events-none fixed inset-y-0 left-1/2 -z-10 hidden w-full max-w-content -translate-x-1/2 px-8 lg:block">
            <div className="flex h-full">
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="h-full flex-1 border-r border-ink/[0.055] last:border-r-0" />
              ))}
            </div>
          </div>
          <main className="mx-auto w-full max-w-content px-6 sm:px-8">{children}</main>
        </div>
        <Footer site={site} />
        </LightboxProvider>
      </body>
    </html>
  );
}
