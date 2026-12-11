import type {Metadata} from 'next';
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
    default: `${personal.name} | Software Engineer`,
    template: `%s | ${personal.name}`,
  },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" data-theme="light" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:`try {
      if (localStorage.getItem('portfolio-theme') === 'dark') {
        document.documentElement.dataset.theme = 'dark';
      }
    } catch {}`}}/></head>
    <body>{children}</body>
  </html>;
}
