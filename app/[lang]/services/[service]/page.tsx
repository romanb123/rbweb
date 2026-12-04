export const runtime = 'edge'

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import ServicePage from '../../../_components/ServicePage'
import { SERVICES, type Lang, type ServiceSlug } from '../../../_data/services'
import { buildAlternates, OG_LOCALE, type Locale } from '../../../../lib/seo'

const LANGS = ['he', 'en', 'ru', 'th']
const SLUGS = ['web-development', 'app-development', 'seo', 'google-ads', 'ai-agents']

export async function generateMetadata({ params }: { params: Promise<{ lang: string; service: string }> }): Promise<Metadata> {
  const { lang, service } = await params
  const svc = SERVICES.find(s => s.slug === service)
  if (!svc || !LANGS.includes(lang)) return {}
  const data = svc.langs[lang as Lang]
  const alt = buildAlternates(lang as Locale, `/services/${service}`)
  return {
    title: `${data.title} — RBapp`,
    description: data.desc,
    alternates: alt,
    openGraph: { url: alt.canonical, title: `${data.title} — RBapp`, description: data.tagline, locale: OG_LOCALE[lang as Locale] },
    twitter: { card: 'summary_large_image', title: `${data.title} — RBapp`, description: data.tagline },
  }
}

export function generateStaticParams() {
  return LANGS.flatMap(lang => SLUGS.map(service => ({ lang, service })))
}

export default async function Page({ params }: { params: Promise<{ lang: string; service: string }> }) {
  const { lang, service } = await params
  if (!LANGS.includes(lang) || !SLUGS.includes(service)) notFound()
  return <ServicePage lang={lang as Lang} slug={service as ServiceSlug} />
}
