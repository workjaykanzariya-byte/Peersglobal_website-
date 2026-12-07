import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AwardNominationForm } from '@/components/awards/award-nomination-form'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Nominate for an Award | Peers Global',
  description:
    'File an award nomination on Peers Global. Choose a master category and track, verify your email, and submit an honorary or rated award.',
  alternates: {
    canonical: 'https://peersglobal.com/awards/nominate',
  },
  openGraph: {
    title: 'Nominate for an Award | Peers Global',
    description:
      'Choose an award category, verify your email, and file a Peers Global award nomination.',
    url: 'https://peersglobal.com/awards/nominate',
    type: 'website',
  },
}

export default function AwardNominatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F3F5FA] flex items-center justify-center p-8 text-slate-500 text-sm">
          Loading nomination form...
        </div>
      }
    >
      <AwardNominationForm />
    </Suspense>
  )
}
