import type { Metadata } from 'next'
import { SupportPageClient } from '@/components/site/support-page-client'

export const metadata: Metadata = {
  title: 'Support',
  description:
    'Questions about Circles, membership, payments, or the Unity app? Find quick answers or reach the Peers Global support team directly.',
  alternates: {
    canonical: 'https://peersglobal.com/support',
  },
  openGraph: {
    title: 'Support | Peers Global',
    description:
      'Questions about Circles, membership, payments, or the Unity app? Find quick answers or reach the Peers Global support team directly.',
    url: 'https://peersglobal.com/support',
    siteName: 'Peers Global',
    type: 'website',
  },
}

export default function SupportPage() {
  return <SupportPageClient />
}
