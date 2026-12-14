import { setupDevPlatform } from '@cloudflare/next-on-pages/next-dev'
import createMDX from '@next/mdx'

const withMDX = createMDX({})

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'rb-app.com' }],
        destination: 'https://www.rb-app.com/:path*',
        permanent: true,
      },
      {
        source: '/he',
        destination: '/',
        permanent: true,
      },
      {
        source: '/he/:path*',
        destination: '/:path*',
        permanent: true,
      },
    ]
  },
}

if (process.env.NODE_ENV === 'development') {
  await setupDevPlatform()
}

export default withMDX(nextConfig)
