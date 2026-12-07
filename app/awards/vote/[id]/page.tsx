import { AwardVoteCard } from '@/components/awards/award-vote-card'

export const dynamic = 'force-dynamic'

export default async function AwardVoteByIdPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <AwardVoteCard identifier={id} />
}
