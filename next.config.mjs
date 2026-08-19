import { ROBOTS_TAG } from './src/lib/search-visibility.mjs';

/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];


/**
 * Sent on every response while this is a private prospect demo — see
 * src/lib/search-visibility.mjs. The <meta name="robots"> tag in the root
 * layout only covers rendered HTML; this covers the rest of the origin (API
 * routes, sitemap.xml, optimized images, anything in /public).
 * Empty once SITE_SEARCH_VISIBILITY=public.
 */
const robotsHeaders = ROBOTS_TAG
  ? [{ key: "X-Robots-Tag", value: ROBOTS_TAG }]
  : [];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [...securityHeaders, ...robotsHeaders],
      },
    ];
  },
};

export default nextConfig;
