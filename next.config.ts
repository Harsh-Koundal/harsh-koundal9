import type {NextConfig} from 'next';
import {siteUrl} from './src/lib/site-url';

// Static App Router pages include inline hydration data. Request nonces would
// require dynamic rendering. Keep external scripts and connections same-origin.
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://studyvault-eight.vercel.app https://gitranker.onrender.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "report-uri /api/csp-report",
].join('; ');

const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  async redirects() {
    return [{
      source: '/index',
      destination: '/',
      permanent: true,
    }, {
      source: '/:path*',
      has: [{type:'host', value:'harsh-koundal\\.dev'}],
      destination: `${siteUrl}:path*`,
      permanent: true,
    }];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        {key:'X-Content-Type-Options', value:'nosniff'},
        {key:'Referrer-Policy', value:'strict-origin-when-cross-origin'},
        {key:'X-Frame-Options', value:'SAMEORIGIN'},
        ...(process.env.NODE_ENV === 'production'
          ? [{key:'Content-Security-Policy-Report-Only', value:policy}]
          : []),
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
