import { setupDevPlatform } from '@cloudflare/next-on-pages/next-dev'
import createMDX from '@next/mdx'

const withMDX = createMDX({})

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  async redirects() {
    return [
      { source: '/', destination: '/he', permanent: true },
      {
        source: '/:locale(he|en|ru|th)/services/websites',
        destination: '/:locale/services/web-development',
        permanent: true,
      },
    ]
  },
}

if (process.env.NODE_ENV === 'development') {
  await setupDevPlatform()
}

export default withMDX(nextConfig)
