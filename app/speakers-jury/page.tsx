import type { Metadata } from 'next'
import { fetchSpeakersAndJury } from '@/lib/speakers-jury/api'
import { SpeakersJuryClient } from '@/components/speakers-jury/speakers-jury-client'

export const metadata: Metadata = {
  title: 'Speakers & Jury | Peers Global',
  description:
    'Meet the practitioners, mentors, and independent jury members shaping masterclasses, awards, and leadership across Peers Global.',
  alternates: {
    canonical: 'https://peersglobal.com/speakers-jury',
  },
}

export const dynamic = 'force-dynamic'

export default async function SpeakersJuryPage() {
  const { speakers, jury } = await fetchSpeakersAndJury()

  return <SpeakersJuryClient initialSpeakers={speakers} initialJury={jury} />
}
