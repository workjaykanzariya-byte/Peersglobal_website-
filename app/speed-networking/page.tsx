import type { Metadata } from 'next'
import { SpeedNetworkingClient } from '@/components/speed-networking/speed-networking-client'

export const metadata: Metadata = {
  title: 'Speed Networking by Peers Global',
  description:
    'Short, structured one-to-one conversations where entrepreneurs meet, listen and find ways to collaborate.',
  alternates: {
    canonical: 'https://peersglobal.com/speed-networking',
  },
}

export default function SpeedNetworkingPage() {
  return <SpeedNetworkingClient />
}
