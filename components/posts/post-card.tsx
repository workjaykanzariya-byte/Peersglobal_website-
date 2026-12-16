import Link from 'next/link'
import { Headphones, Play } from 'lucide-react'
import type { PostItem } from '@/lib/posts/types'

function formatShortDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    })
  } catch {
    return ''
  }
}

export function PostMediaPlaceholder({ title, format }: { title: string; format?: PostItem['format'] }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#1D4ED8] via-[#4F46E5] to-[#E11D48] flex items-center justify-center p-6 text-center overflow-hidden">
      <div className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-white/15" />
      <span className="relative z-10 text-white/95 font-medium text-sm line-clamp-2 max-w-[240px]">
        {title}
      </span>
      {format === 'video' && (
        <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          <Play className="w-3 h-3 fill-white" /> Video
        </span>
      )}
      {format === 'audio' && (
        <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          <Headphones className="w-3 h-3" /> Audio
        </span>
      )}
    </div>
  )
}

export function PostCard({ post }: { post: PostItem }) {
  const shortDate = formatShortDate(post.published_at)

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group flex flex-col focus:outline-none"
    >
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 shrink-0">
        {post.featured_image ? (
          <>
            <img
              src={post.featured_image}
              alt={post.featured_image_alt || post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            {post.format === 'video' && (
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                <Play className="w-3 h-3 fill-white" /> Video
              </span>
            )}
            {post.format === 'audio' && (
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                <Headphones className="w-3 h-3" /> Audio
              </span>
            )}
          </>
        ) : (
          <PostMediaPlaceholder title={post.title} format={post.format} />
        )}
      </div>

      <div className="pt-3.5 space-y-1.5">
        <p className="text-[12px] font-medium text-slate-500">
          {post.category.name}
          {shortDate ? `, ${shortDate}` : ''}
          {post.reading_time_minutes ? `, ${post.reading_time_minutes} min read` : ''}
        </p>

        <h3 className="text-[18px] leading-[25px] font-medium text-[#0F172A] line-clamp-2 group-hover:text-[#1D4ED8] transition-colors">
          {post.title}
        </h3>
      </div>
    </Link>
  )
}
