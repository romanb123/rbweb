import type { MetadataRoute } from 'next'
import { SITE_URL } from '../lib/seo'

export const runtime = 'edge'

const PAGES = [
  { path: '', updated: '2026-12-11' },
  { path: '/services/web-development', updated: '2026-12-11' },
  { path: '/services/app-development', updated: '2026-12-11' },
  { path: '/services/seo', updated: '2026-12-11' },
  { path: '/services/google-ads', updated: '2026-12-11' },
  { path: '/services/ai-agents', updated: '2026-12-11' },
]

const BLOG_HE = [
  { slug: 'website-cost-2026', updated: '2026-12-11' },
  { slug: 'wordpress-vs-nextjs', updated: '2026-12-11' },
  { slug: 'website-timeline', updated: '2026-12-11' },
  { slug: 'slow-website-fixes', updated: '2026-12-11' },
  { slug: 'business-website-essentials', updated: '2026-12-11' },
  { slug: 'website-accessibility', updated: '2026-12-11' },
  { slug: 'privacy-policy-cookies', updated: '2026-12-11' },
  { slug: 'whatsapp-bot-auto-parts', updated: '2026-12-12' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.map(p => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: new Date(p.updated),
  }))

  const blog: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/blog`, lastModified: new Date('2026-12-14') },
    ...BLOG_HE.map(b => ({
      url: `${SITE_URL}/blog/${b.slug}`,
      lastModified: new Date(b.updated),
    })),
  ]

  return [...pages, ...blog]
}
