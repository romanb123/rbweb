export const runtime = 'edge'

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import ServicePage from '../../_components/ServicePage'
import { SERVICES, type Lang, type ServiceSlug } from '../../_data/services'
import { buildAlternates, OG_LOCALE } from '../../../lib/seo'

const SLUGS = ['web-development', 'app-development', 'seo', 'google-ads', 'ai-agents']

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service } = await params
  const svc = SERVICES.find(s => s.slug === service)
  if (!svc) return {}
  const data = svc.langs['he' as Lang]
  const alt = buildAlternates(`/services/${service}`)
  return {
    title: `${data.title} — RBapp`,
    description: data.desc,
    alternates: alt,
    openGraph: { url: alt.canonical, title: `${data.title} — RBapp`, description: data.tagline, locale: OG_LOCALE['he'] },
    twitter: { card: 'summary_large_image', title: `${data.title} — RBapp`, description: data.tagline },
  }
}

export function generateStaticParams() {
  return SLUGS.map(service => ({ service }))
}

export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params
  if (!SLUGS.includes(service)) notFound()
  return <ServicePage lang="he" slug={service as ServiceSlug} />
}
