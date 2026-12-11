import { setupDevPlatform } from '@cloudflare/next-on-pages/next-dev'
import createMDX from '@next/mdx'

const withMDX = createMDX({})

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  async redirects() {
    return [
      // apex → www
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'rb-app.com' }],
        destination: 'https://www.rb-app.com/:path*',
        permanent: true,
      },
      // /he/* → /* (301 for old URLs)
      { source: '/he', destination: '/', permanent: true },
      { source: '/he/services/:service', destination: '/services/:service', permanent: true },
      { source: '/he/blog/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/he/blog', destination: '/blog', permanent: true },
      // en/ru/th → Hebrew equivalent
      { source: '/:lang(en|ru|th)/services/:service', destination: '/services/:service', permanent: true },
      { source: '/:lang(en|ru|th)/blog/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/:lang(en|ru|th)/blog', destination: '/blog', permanent: true },
      { source: '/:lang(en|ru|th)', destination: '/', permanent: true },
      // old slug
      { source: '/services/websites', destination: '/services/web-development', permanent: true },
    ]
  },
}

if (process.env.NODE_ENV === 'development') {
  await setupDevPlatform()
}

export default withMDX(nextConfig)
