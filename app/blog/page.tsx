import type { Metadata } from 'next'
import BlogListPage from '../_components/BlogListPage'
import { buildAlternates, OG_LOCALE } from '../../lib/seo'

export const runtime = 'edge'

const title = 'בלוג | RBapp — טיפים לפיתוח אתרים ו-SEO'
const description = 'כתבות ומדריכים על פיתוח אתרים, SEO, מהירות אתרים ועוד — מאת מפתח Full-Stack עם ניסיון בישראל.'
const alt = buildAlternates('/blog')

export const metadata: Metadata = {
  title,
  description,
  alternates: alt,
  openGraph: { url: alt.canonical, title, description, locale: OG_LOCALE['he'] },
  twitter: { card: 'summary_large_image', title, description },
}

export default function BlogPage() {
  return <BlogListPage />
}
