import { AwardVoteCard } from '@/components/awards/award-vote-card'

export const dynamic = 'force-dynamic'

export default async function AwardVotePage({
  searchParams,
}: {
  searchParams: Promise<{ nomination?: string; id?: string }>
}) {
  const params = await searchParams
  const identifier = (params.nomination || params.id || '').trim()
  return <AwardVoteCard identifier={identifier} />
}
