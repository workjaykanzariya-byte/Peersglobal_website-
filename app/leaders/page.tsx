import type { Metadata } from 'next'
import { fetchWebsiteLeaders } from '@/lib/leaders/api'
import { LeadersGalleryClient } from '@/components/leaders/leaders-gallery-client'

export const metadata: Metadata = {
  title: 'The Leaders Behind Peers Global | Leadership Gallery',
  description:
    'Our leaders build the spaces where entrepreneurs trust, collaborate and grow. Meet the founders and Circle leaders across Peers Global.',
  alternates: {
    canonical: 'https://peersglobal.com/leaders',
  },
}

export const dynamic = 'force-dynamic'

export default async function LeadersPage() {
  const { roles, leaders } = await fetchWebsiteLeaders()

  return <LeadersGalleryClient initialRoles={roles} initialLeaders={leaders} />
}
