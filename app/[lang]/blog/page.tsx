import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import BlogListPage from '../../_components/BlogListPage'
import { buildAlternates, OG_LOCALE } from '../../../lib/seo'

export const runtime = 'edge'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (lang !== 'he') return {}
  const title = 'בלוג | RBapp — טיפים לפיתוח אתרים ו-SEO'
  const description = 'כתבות ומדריכים על פיתוח אתרים, SEO, מהירות אתרים ועוד — מאת מפתח Full-Stack עם ניסיון בישראל.'
  const alt = buildAlternates('he', '/blog', ['he'])
  return {
    title,
    description,
    alternates: alt,
    openGraph: { url: alt.canonical, title, description, locale: OG_LOCALE['he'] },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export function generateStaticParams() {
  return [{ lang: 'he' }]
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (lang !== 'he') notFound()
  return <BlogListPage />
}
