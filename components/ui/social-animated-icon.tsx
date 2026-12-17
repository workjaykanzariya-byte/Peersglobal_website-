import React from 'react'

export type SocialPlatform = 'facebook' | 'instagram' | 'youtube' | 'linkedin'

const SOCIAL_GIF_PATHS: Record<SocialPlatform, string> = {
  facebook: '/images/social/facebook.gif',
  instagram: '/images/social/instagram.gif',
  youtube: '/images/social/youtube.gif',
  linkedin: '/images/social/linkedin.gif',
}

export function SocialAnimatedIcon({
  platform,
  size = 24,
  className = '',
}: {
  platform: SocialPlatform
  size?: number
  className?: string
}) {
  return (
    <img
      src={SOCIAL_GIF_PATHS[platform]}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`object-contain shrink-0 pointer-events-none select-none ${className}`}
    />
  )
}
