import type { Metadata } from 'next'
import HomePage from './_components/HomePage'
import { buildAlternates, OG_LOCALE } from '../lib/seo'

export const runtime = 'edge'

export const metadata: Metadata = {
  title: 'RBapp — בניית אתרים, אפליקציות, פתרונות AI ואוטומציות',
  description: 'בניית אתרים מהירים, אפליקציות מובייל, פתרונות AI ואוטומציות לעסקים. מהרעיון ועד המוצר הסופי — Next.js, React Native, WordPress.',
  alternates: buildAlternates(),
  openGraph: {
    url: 'https://www.rb-app.com',
    title: 'RBapp — בניית אתרים, אפליקציות, פתרונות AI ואוטומציות',
    description: 'בניית אתרים מהירים, אפליקציות מובייל, פתרונות AI ואוטומציות לעסקים. מהרעיון ועד המוצר הסופי — Next.js, React Native, WordPress.',
    locale: OG_LOCALE['he'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RBapp — בניית אתרים, אפליקציות, פתרונות AI ואוטומציות',
    description: 'בניית אתרים מהירים, אפליקציות מובייל, פתרונות AI ואוטומציות לעסקים. מהרעיון ועד המוצר הסופי — Next.js, React Native, WordPress.',
  },
}

export default function Page() {
  return <HomePage initialLang="he" />
}
