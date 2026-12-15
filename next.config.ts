import type {NextConfig} from 'next';
import {siteUrl} from './src/lib/site-url';

const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  async redirects() {
    return ['harsh-koundal.dev', 'harsh-koundal.onrender.com'].map(host => ({
      source: '/:path*',
      has: [{type:'host' as const, value:host.replaceAll('.', '\\.')}],
      destination: `${siteUrl}:path*`,
      permanent: true,
    }));
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        {key:'X-Content-Type-Options', value:'nosniff'},
        {key:'Referrer-Policy', value:'strict-origin-when-cross-origin'},
        {key:'X-Frame-Options', value:'SAMEORIGIN'},
      ],
    }];
  },
  images: {
    // Cover the 1340px desktop hero without jumping from 1200px to 1920px.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 3840],
  },
  experimental: {
    // Use the TypeScript 5 compiler API for Next.js build-time checking.
    useTypeScriptCli: false,
  },
};
export default config;
