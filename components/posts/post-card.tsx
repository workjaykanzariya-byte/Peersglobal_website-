import Link from 'next/link'
import { ArrowRight, Headphones, Play } from 'lucide-react'
import type { PostItem } from '@/lib/posts/types'

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

export function PostMediaPlaceholder({ title, format }: { title: string; format?: PostItem['format'] }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#1D4ED8] via-[#4F46E5] to-[#E11D48] flex items-center justify-center p-6 text-center">
      <span className="text-white/90 font-medium text-sm line-clamp-2 max-w-[240px]">
        {title}
      </span>
      {format === 'video' && (
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          <Play className="w-3 h-3 fill-white" /> Video
        </span>
      )}
      {format === 'audio' && (
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          <Headphones className="w-3 h-3" /> Audio
        </span>
      )}
    </div>
  )
}

export function PostCard({ post }: { post: PostItem }) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group h-full flex flex-col rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 shrink-0">
        {post.featured_image ? (
          <>
            <img
              src={post.featured_image}
              alt={post.featured_image_alt || post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
            {post.category.name}
          </span>
          <span className="text-xs text-slate-500 whitespace-nowrap">
            {formatDate(post.published_at)} · {post.reading_time_minutes} min read
          </span>
        </div>

        <h3 className="text-[18px] font-medium text-[#0F172A] leading-snug line-clamp-2 group-hover:text-[#1D4ED8] transition-colors">
          {post.title}
        </h3>

        <p className="mt-2.5 text-[14px] leading-[23px] text-[#475569] line-clamp-2">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-4">
          <div className="border-t border-slate-100 pt-3.5 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600 truncate">
              {post.author.name}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] shrink-0">
              Read article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
