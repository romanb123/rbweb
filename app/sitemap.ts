import type { MetadataRoute } from 'next'
import { SITE_URL, LOCALES } from '../lib/seo'

export const runtime = 'edge'

const PAGES = [
  { path: '', updated: '2026-12-04' },
  { path: '/services/web-development', updated: '2026-12-04' },
  { path: '/services/app-development', updated: '2026-12-04' },
  { path: '/services/seo', updated: '2026-12-04' },
  { path: '/services/google-ads', updated: '2026-12-04' },
  { path: '/services/ai-agents', updated: '2026-12-04' },
]

const BLOG_HE = [
  { slug: 'website-cost-2026', updated: '2026-11-01' },
  { slug: 'wordpress-vs-nextjs', updated: '2026-11-01' },
  { slug: 'website-timeline', updated: '2026-11-01' },
  { slug: 'slow-website-fixes', updated: '2026-11-01' },
  { slug: 'business-website-essentials', updated: '2026-11-01' },
  { slug: 'website-accessibility', updated: '2026-11-20' },
  { slug: 'privacy-policy-cookies', updated: '2026-11-20' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const multi = PAGES.flatMap(p =>
    LOCALES.map(l => ({
      url: `${SITE_URL}/${l}${p.path}`,
      lastModified: new Date(p.updated),
      alternates: {
        languages: Object.fromEntries(LOCALES.map(x => [x, `${SITE_URL}/${x}${p.path}`])),
      },
    }))
  )

  const blog: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/he/blog`, lastModified: new Date('2026-12-04') },
    ...BLOG_HE.map(b => ({
      url: `${SITE_URL}/he/blog/${b.slug}`,
      lastModified: new Date(b.updated),
    })),
  ]

  return [...multi, ...blog]
}
