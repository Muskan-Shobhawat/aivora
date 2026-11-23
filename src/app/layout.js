import { Plus_Jakarta_Sans, Sora, Archivo_Black } from 'next/font/google';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollTop from '@/components/ScrollTop';
import { siteConfig } from '@/config/site';
import './globals.css';

const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const heading = Sora({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });
const brandFont = Archivo_Black({ subsets: ['latin'], weight: '400', variable: '--font-brand', display: 'swap' });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://aivoratechnologies.com'),
  title: {
    default: `${siteConfig.name} | Web, App, AI & Digital Marketing Agency`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ['web development', 'app development', 'AI integration', 'graphic design', 'video editing', 'social media management', 'digital marketing', 'SEO', 'BPO services', 'customer support outsourcing', 'AIVORA'],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    images: ['/images/logo-full.jpg'],
    type: 'website',
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F9FE' },
    { media: '(prefers-color-scheme: dark)', color: '#050C17' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${heading.variable} ${brandFont.variable}`}>
      <body>
        <InitColorSchemeScript attribute="class" defaultMode="system" />
        <noscript>
          <style>{`#aivora-preloader{display:none!important}`}</style>
        </noscript>
        <Providers>
          <Preloader />
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
          <ScrollTop />
        </Providers>
      </body>
    </html>
  );
}
