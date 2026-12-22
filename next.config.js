/** @type {import('next').NextConfig} */
const ONE_YEAR = 60 * 60 * 24 * 365;

module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    // the widths the layout actually asks for, so no oversized variants are built
    deviceSizes: [420, 640, 828, 1080, 1200, 1600, 1920],
    imageSizes: [180, 240, 320, 380, 440, 560],
    minimumCacheTTL: ONE_YEAR,
  },

  // smaller client bundles: only the icons actually imported get pulled in
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },

  compress: true,

  // the project was published under its British spelling first
  async redirects() {
    return [
      { source: '/projects/colour-transfer', destination: '/projects/color-transfer', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
      {
        // Content addressed by name and never edited in place, so it can be
        // cached hard. Replacing an image means giving it a new filename.
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: `public, max-age=${ONE_YEAR}, immutable` },
        ],
      },
      {
        source: '/media/:path*',
        headers: [
          { key: 'Cache-Control', value: `public, max-age=${ONE_YEAR}, immutable` },
        ],
      },
      {
        source: '/favicons/:path*',
        headers: [
          { key: 'Cache-Control', value: `public, max-age=${ONE_YEAR}, immutable` },
        ],
      },
      {
        // the CV does get replaced in place, so revalidate rather than pin it
        source: '/:file*.pdf',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, must-revalidate' },
        ],
      },
    ];
  },
};
