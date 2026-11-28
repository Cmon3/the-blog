import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    // Enables app/global-not-found.tsx: a localized 404 page. Needed because
    // the root layout sits under a dynamic [locale] segment (see that file).
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.cmonworks.com' }],
        destination: 'https://cmonworks.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
