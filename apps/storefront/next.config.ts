import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@crown/commerce-domain', '@crown/design-system', '@crown/motion-system'],
  productionBrowserSourceMaps: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      { source: '/products/gucci-guilty-attar-10ml', destination: '/products/guilty-attar-10ml', permanent: true },
      { source: '/products/aventis-imperial-perfume-50ml', destination: '/products/ca-5-perfume-50ml', permanent: true },
      { source: '/products/crown-sovereign-1m-perfume-50ml', destination: '/products/millionnaire-perfume-50ml', permanent: true },
      { source: '/products/keswa-attar-10ml', destination: '/products/kiswah-attar-10ml', permanent: true },
      { source: '/products/gucci-guilty.jpg', destination: '/products/guilty-attar.jpg', permanent: true },
      { source: '/products/aventis-imperial.jpg', destination: '/products/ca-5-perfume.jpg', permanent: true },
      { source: '/products/crown-sovereign-1m.jpg', destination: '/products/millionnaire-perfume.jpg', permanent: true },
      { source: '/products/figuier-botanique-perfume-50ml', destination: '/products/royal-crown-perfume-50ml', permanent: true },
      { source: '/products/figuier-botanique.jpg', destination: '/products/royal-crown-perfume.jpg', permanent: true },
      { source: '/products/mukhalat-attar-12ml', destination: '/products/mukhalat-attar-10ml', permanent: true },
      { source: '/products/rawdah-attar-12ml', destination: '/products/rawdah-attar-10ml', permanent: true },
      { source: '/products/rave-noir-perfume-50ml', destination: '/products/noir-rush-perfume-50ml', permanent: true },
      { source: '/products/rave-noir.jpg', destination: '/products/noir-rush.jpg', permanent: true },
      { source: '/products/hawas-al-bahr-perfume-50ml', destination: '/products/al-bahr-9-perfume-50ml', permanent: true },
      { source: '/products/hawas-al-bahr.jpg', destination: '/products/al-bahr-9.jpg', permanent: true },
      { source: '/products/hawas-6-perfume-50ml', destination: '/products/al-bahr-6-perfume-50ml', permanent: true },
      { source: '/products/hawas-6.jpg', destination: '/products/al-bahr-6.jpg', permanent: true },
      { source: '/products/vampire-blood-perfume-50ml', destination: '/products/crimson-night-perfume-50ml', permanent: true },
      { source: '/products/vampire-blood.jpg', destination: '/products/crimson-night.jpg', permanent: true },
      { source: '/products/chishtya-bland-attar-10ml', destination: '/products/chishtya-blend-attar-10ml', permanent: true },
      { source: '/products/chishtya-bland.jpg', destination: '/products/chishtya-blend.jpg', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/admin',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/((?!admin|api|orders|_next|products|brand|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt).*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/(products|brand)/:path*\\.(jpg|jpeg|png|webp|avif|svg|ico)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/(robots.txt|sitemap.xml|llms.txt|llms-full.txt)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
