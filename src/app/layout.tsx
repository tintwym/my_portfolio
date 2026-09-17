import type { Metadata, Viewport } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import JsonLd from '@/components/JsonLd';
import { site } from '@/data/content';
import { getSiteUrl } from '@/lib/site-url';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: site.meta.title,
  description: site.meta.description,
  keywords: [
    'Full-Stack Developer',
    'Singapore',
    'React',
    'TypeScript',
    'Spring Boot',
    'Java',
    'FastAPI',
    'NUS',
    'Tint Wai Yan Min',
    'Andrew',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    title: site.meta.title,
    description:
      'Full-stack engineer focused on reliable APIs, React experiences, and cloud-ready delivery. Open to opportunities in Singapore.',
    type: 'website',
    url: getSiteUrl().toString(),
    siteName: `${site.name} — Portfolio`,
    locale: 'en_SG',
    images: [
      {
        url: '/images/profile.png',
        width: 1024,
        height: 1024,
        alt: `${site.name} — Full-Stack Developer`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.meta.title,
    description: site.meta.description,
    images: ['/images/profile.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f8fb' },
    { media: '(prefers-color-scheme: dark)', color: '#0c1219' },
  ],
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable}`}>
      <body suppressHydrationWarning>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
