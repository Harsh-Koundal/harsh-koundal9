import type {Metadata, Viewport} from 'next';
import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource-variable/instrument-sans';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import './globals.css';
import {personal} from '@/data/portfolio';
import {siteUrl} from '@/lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personal.name} | Software Engineer | Backend & Full Stack Developer`,
    template: `%s | ${personal.name}`,
  },
  description: personal.description,
  applicationName: `${personal.name} Portfolio`,
  authors: [{name:personal.name, url:siteUrl}],
  creator: personal.name,
  publisher: personal.name,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" data-theme="light" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:`try {
      if (localStorage.getItem('portfolio-theme') === 'dark') {
        document.documentElement.dataset.theme = 'dark';
      }
    } catch {}
    document.addEventListener('DOMContentLoaded', () => {
      const themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) themeColor.setAttribute('content', document.documentElement.dataset.theme === 'dark' ? '#090a10' : '#ffffff');
    }, {once:true});`}}/></head>
    <body>{children}</body>
  </html>;
}
