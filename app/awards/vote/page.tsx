import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AwardVoteClient } from '@/components/awards/award-vote-client'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Vote for an Award Nominee | Peers Global',
  description: 'Vote for an approved Peers Global award nominee.',
  alternates: { canonical: 'https://peersglobal.com/awards/vote' },
}

export default function AwardVotePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F3F5FA] flex items-center justify-center text-sm text-slate-500">
          Loading voting booth...
        </div>
      }
    >
      <AwardVoteClient />
    </Suspense>
  )
}
