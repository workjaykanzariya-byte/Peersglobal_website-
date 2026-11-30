import type { Metadata } from 'next'
import { WhoIsAPeerClient } from '@/components/peer/who-is-a-peer-client'

export const metadata: Metadata = {
  title: 'Who Is a Peer? | Peers Global',
  description:
    'A Peer leads themselves first, learns every day, does business the right way and helps others grow. See the 12 qualities of a Peer.',
  alternates: {
    canonical: 'https://peersglobal.com/who-is-a-peer',
  },
  openGraph: {
    title: 'Who Is a Peer? | Peers Global',
    description:
      'A Peer leads themselves first, learns every day, does business the right way and helps others grow. See the 12 qualities of a Peer.',
    url: 'https://peersglobal.com/who-is-a-peer',
    siteName: 'Peers Global',
    images: [
      {
        url: 'https://peersglobal.com/images/logo-full.png',
        width: 1200,
        height: 630,
        alt: 'Who Is a Peer? | Peers Global',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Who Is a Peer? | Peers Global',
    description:
      'A Peer leads themselves first, learns every day, does business the right way and helps others grow. See the 12 qualities of a Peer.',
    images: ['https://peersglobal.com/images/logo-full.png'],
  },
}

export default function WhoIsAPeerPage() {
  return <WhoIsAPeerClient />
}
