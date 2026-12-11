import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import BlogPost from '../../_components/BlogPost'
import { HE_POSTS } from '../../../content/blog/registry'
import { buildAlternates, OG_LOCALE } from '../../../lib/seo'

export const runtime = 'edge'

async function getPost(slug: string) {
  const meta = HE_POSTS.find(p => p.slug === slug)
  if (!meta) return null

  let Content: React.ComponentType
  switch (slug) {
    case 'website-cost-2026':
      Content = (await import('../../../content/blog/he/website-cost-2026.mdx')).default
      break
    case 'wordpress-vs-nextjs':
      Content = (await import('../../../content/blog/he/wordpress-vs-nextjs.mdx')).default
      break
    case 'website-timeline':
      Content = (await import('../../../content/blog/he/website-timeline.mdx')).default
      break
    case 'slow-website-fixes':
      Content = (await import('../../../content/blog/he/slow-website-fixes.mdx')).default
      break
    case 'business-website-essentials':
      Content = (await import('../../../content/blog/he/business-website-essentials.mdx')).default
      break
    case 'website-accessibility':
      Content = (await import('../../../content/blog/he/website-accessibility.mdx')).default
      break
    case 'privacy-policy-cookies':
      Content = (await import('../../../content/blog/he/privacy-policy-cookies.mdx')).default
      break
    case 'whatsapp-bot-auto-parts':
      Content = (await import('../../../content/blog/he/whatsapp-bot-auto-parts.mdx')).default
      break
    default:
      return null
  }

  return { meta, Content }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  const title = `${post.meta.title} | RBapp`
  const description = post.meta.description
  const alt = buildAlternates(`/blog/${slug}`)
  return {
    title,
    description,
    alternates: alt,
    openGraph: { url: alt.canonical, title, description, locale: OG_LOCALE['he'] },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export function generateStaticParams() {
  return HE_POSTS.map(p => ({ slug: p.slug }))
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const { meta, Content } = post
  return (
    <BlogPost meta={meta}>
      <Content />
    </BlogPost>
  )
}
