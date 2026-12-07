import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function AwardVoteByIdPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  redirect(`/awards/vote?nomination=${encodeURIComponent(id)}`)
}
