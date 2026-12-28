import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '10 Ways of Collaboration',
  description:
    'The 10 Ways of Collaboration are the structured forms giving takes inside Peers Global: referrals, mentorship, joint ventures, knowledge sharing, problem solving, vendor connect, funding access, visibility, emotional support, and execution support.',
}

export default function TenWaysLayout({ children }: { children: React.ReactNode }) {
  return children
}
