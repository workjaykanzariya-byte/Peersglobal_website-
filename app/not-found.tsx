import type { Metadata } from 'next'
import { NotFound3DClient } from '@/components/site/not-found-3d-client'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return <NotFound3DClient />
}
