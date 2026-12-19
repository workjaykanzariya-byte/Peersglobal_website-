'use client'

import React from 'react'
import Link from 'next/link'
import { Check, ChevronRight, Copy, Download, Lock, Share2, X } from 'lucide-react'
import type { EditorBlock, PostItem } from '@/lib/posts/types'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { SocialAnimatedIcon } from '@/components/ui/social-animated-icon'
import { PostCard } from './post-card'
import { ClosingCtaSection } from '@/components/site/ClosingCtaSection'
import '@/styles/pg-article.css'

function enhanceArticleHtml(html: string): string {
  return html.replace(/<img(?![^>]*\bloading=)/gi, '<img loading="lazy"')
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

export function PostDetailClient({ post, related }: { post: PostItem; related: PostItem[] }) {
  const [copied, setCopied] = React.useState(false)
  const [lightboxUrl, setLightboxUrl] = React.useState<string | null>(null)

  const shareUrl = `https://peersglobal.com/posts/${post.slug}`
  const encodedUrl = encodeURIComponent(shareUrl)
  const encodedTitle = encodeURIComponent(post.title)

  const headings = (post.blocks || []).filter(
    (b): b is Extract<EditorBlock, { type: 'heading' }> => b.type === 'heading'
  )

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      {/* Breadcrumb bar */}
      <div className="border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span>Community Life</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/posts" className="hover:text-[#0F172A] transition-colors">
            Posts
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link
            href={`/posts/category/${post.category.slug}`}
            className="hover:text-[#1D4ED8] transition-colors"
          >
            {post.category.name}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-[#0F172A] truncate max-w-[260px] sm:max-w-md">
            {post.title}
          </span>
        </div>
      </div>

      {/* Header */}
      <article className="py-12 sm:py-16">
        <header className="max-w-[820px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <Link
            href={`/posts/category/${post.category.slug}`}
            className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] hover:bg-blue-100 transition-colors"
          >
            {post.category.name}
          </Link>

          <h1 className="text-3xl sm:text-5xl sm:leading-[1.14] font-medium tracking-[-1px] text-[#0F172A]">
            {post.title}
          </h1>

          {post.subtitle && (
            <p className="text-lg sm:text-xl leading-relaxed font-normal text-[#475569] max-w-2xl mx-auto">
              {post.subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-500 pt-1">
            <span>{formatDate(post.published_at)}</span>
            <span>·</span>
            <span>{post.reading_time_minutes} min read</span>
          </div>
        </header>

        {/* Featured Image */}
        {post.featured_image && (
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6 mt-10">
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm aspect-video bg-slate-100">
              <img
                src={post.featured_image}
                alt={post.featured_image_alt || post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Reading Column (~800px) */}
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 mt-12 space-y-7 text-[17.5px] leading-[1.7] text-[#334155]">
          {/* Table of contents on longer posts */}
          {!post.members_only && headings.length >= 2 && (
            <nav className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                In this article
              </p>
              <ul className="space-y-1.5 text-sm">
                {headings.map((h, i) => (
                  <li key={i}>
                    <a
                      href={`#${h.id || `heading-${i}`}`}
                      className="text-[#1D4ED8] hover:underline font-medium"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Members-only gate */}
          {post.members_only ? (
            <div className="space-y-6">
              <p className="text-[18px] leading-[1.8] text-[#475569]">{post.excerpt}</p>
              <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/80 to-rose-50/60 p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-white border border-blue-100 shadow-xs flex items-center justify-center mx-auto">
                  <Lock className="w-5 h-5 text-[#1D4ED8]" />
                </div>
                <h2 className="text-2xl font-medium text-[#0F172A]">
                  Members-only article
                </h2>
                <p className="text-sm text-[#475569] max-w-md mx-auto">
                  Join a Peers Global Circle to unlock full case studies, playbooks, and member-only briefings.
                </p>
                <div className="pt-2">
                  <GalaxyButton href="/apply" variant="gradient">
                    Apply for Membership
                  </GalaxyButton>
                </div>
              </div>
            </div>
          ) : post.content_html ? (
            <div
              className="pg-article pg-article-body"
              dangerouslySetInnerHTML={{ __html: enhanceArticleHtml(post.content_html) }}
            />
          ) : (
            <>
              {(post.blocks || []).map((block, idx) => {
                switch (block.type) {
                  case 'heading': {
                    const Tag = block.level === 3 ? 'h3' : block.level === 4 ? 'h4' : 'h2'
                    return (
                      <Tag
                        key={idx}
                        id={block.id || `heading-${idx}`}
                        className="pt-4 text-2xl sm:text-[30px] sm:leading-[38px] font-medium text-[#0F172A] tracking-tight"
                      >
                        {block.text}
                      </Tag>
                    )
                  }
                  case 'paragraph':
                    return (
                      <p key={idx} className="text-[18px] leading-[1.8] text-[#334155]">
                        {block.text}
                      </p>
                    )
                  case 'list':
                    return block.style === 'ordered' ? (
                      <ol key={idx} className="list-decimal pl-6 space-y-2 text-[#334155]">
                        {block.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ol>
                    ) : (
                      <ul key={idx} className="list-disc pl-6 space-y-2 text-[#334155]">
                        {block.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )
                  case 'quote':
                    return (
                      <blockquote
                        key={idx}
                        className="pl-5 py-2 border-l-4 border-transparent [border-image:linear-gradient(to_bottom,#1D4ED8,#E11D48)_1] bg-[#F8FAFC] rounded-r-xl pr-5"
                      >
                        <p className="italic text-[#0F172A] text-lg leading-relaxed">{block.text}</p>
                        {block.citation && (
                          <footer className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                            — {block.citation}
                          </footer>
                        )}
                      </blockquote>
                    )
                  case 'pullquote':
                    return (
                      <div key={idx} className="my-6 py-6 border-y border-slate-200 text-center">
                        <p className="text-xl sm:text-2xl font-medium brand-gradient-text leading-snug">
                          “{block.text}”
                        </p>
                      </div>
                    )
                  case 'image':
                    return (
                      <figure key={idx} className="space-y-2">
                        <img
                          src={block.url}
                          alt={block.alt || post.title}
                          loading="lazy"
                          onClick={() => setLightboxUrl(block.url)}
                          className="w-full rounded-xl border border-[#E2E8F0] cursor-zoom-in"
                        />
                        {block.caption && (
                          <figcaption className="text-xs text-slate-500 text-center">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    )
                  case 'gallery':
                    return (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {block.images.map((img, i) => (
                          <img
                            key={i}
                            src={img.url}
                            alt={img.alt || post.title}
                            loading="lazy"
                            onClick={() => setLightboxUrl(img.url)}
                            className="w-full aspect-video object-cover rounded-xl border border-[#E2E8F0] cursor-zoom-in"
                          />
                        ))}
                      </div>
                    )
                  case 'video':
                    return (
                      <div key={idx} className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-black">
                        <video src={block.url} controls className="w-full aspect-video" />
                        {block.caption && (
                          <p className="p-2.5 text-xs text-slate-300">{block.caption}</p>
                        )}
                      </div>
                    )
                  case 'audio':
                    return (
                      <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2">
                        {block.title && <p className="text-sm font-semibold text-[#0F172A]">{block.title}</p>}
                        <audio src={block.url} controls className="w-full" />
                      </div>
                    )
                  case 'file':
                    return (
                      <a
                        key={idx}
                        href={block.url}
                        download
                        className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0F172A] hover:border-[#1D4ED8]"
                      >
                        <span>{block.name}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                          <Download className="w-4 h-4" /> Download {block.size ? `(${block.size})` : ''}
                        </span>
                      </a>
                    )
                  case 'table':
                    return (
                      <div key={idx} className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-[#F8FAFC] text-xs uppercase text-slate-600">
                            <tr>
                              {block.headers.map((h, i) => (
                                <th key={i} className="px-4 py-3 font-semibold">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {block.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="px-4 py-3 text-slate-700">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )
                  case 'code':
                    return (
                      <pre key={idx} className="rounded-xl bg-slate-950 text-slate-100 p-4 text-sm overflow-x-auto">
                        <code>{block.code}</code>
                      </pre>
                    )
                  case 'buttons':
                    return (
                      <div key={idx} className="flex flex-wrap gap-3 pt-2">
                        {block.items.map((btn, i) => (
                          <GalaxyButton
                            key={i}
                            href={btn.url}
                            variant={btn.variant === 'secondary' ? 'outline' : 'gradient'}
                          >
                            {btn.label}
                          </GalaxyButton>
                        ))}
                      </div>
                    )
                  case 'columns':
                    return (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {block.columns.map((col, i) => (
                          <div key={i} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-1.5">
                            {col.title && <h4 className="text-base font-semibold text-[#0F172A]">{col.title}</h4>}
                            <p className="text-sm text-[#475569] leading-relaxed">{col.text}</p>
                          </div>
                        ))}
                      </div>
                    )
                  case 'separator':
                    return <hr key={idx} className="border-slate-200 my-6" />
                  default:
                    return null
                }
              })}
            </>
          )}

          {/* Source, Via & Tags */}
          {(post.source_name || post.via_name || post.tags.length > 0) && (
            <div className="pt-6 border-t border-slate-200 space-y-3 text-xs text-slate-500">
              {post.source_name && (
                <div>
                  Source:{' '}
                  {post.source_url ? (
                    <a href={post.source_url} target="_blank" rel="noreferrer" className="text-[#1D4ED8] hover:underline">
                      {post.source_name}
                    </a>
                  ) : (
                    post.source_name
                  )}
                </div>
              )}
              {post.via_name && (
                <div>
                  Via:{' '}
                  {post.via_url ? (
                    <a href={post.via_url} target="_blank" rel="noreferrer" className="text-[#1D4ED8] hover:underline">
                      {post.via_name}
                    </a>
                  ) : (
                    post.via_name
                  )}
                </div>
              )}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag.slug}
                      href={`/posts/tag/${tag.slug}`}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#1D4ED8] transition-colors"
                    >
                      #{tag.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Share Row */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Share2 className="w-3.5 h-3.5" /> Share this article
            </span>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on WhatsApp"
                title="Share on WhatsApp"
                className="inline-flex items-center justify-center text-[#0F172A] hover:text-[#25D366] hover:scale-110 transition-all"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.125-1.344c1.469.797 3.156 1.219 4.906 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.906-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.484.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.688-.141.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                </svg>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on LinkedIn"
                title="Share on LinkedIn"
                className="inline-flex items-center justify-center hover:scale-110 transition-transform"
              >
                <SocialAnimatedIcon platform="linkedin" size={28} />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on X"
                title="Share on X"
                className="inline-flex items-center justify-center text-[#0F172A] hover:text-[#1D4ED8] hover:scale-110 transition-all"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on Facebook"
                title="Share on Facebook"
                className="inline-flex items-center justify-center hover:scale-110 transition-transform"
              >
                <SocialAnimatedIcon platform="facebook" size={28} />
              </a>
              <button
                type="button"
                onClick={copyLink}
                aria-label={copied ? 'Link copied' : 'Copy link'}
                title={copied ? 'Link copied' : 'Copy link'}
                className="inline-flex items-center justify-center text-slate-600 hover:text-[#1D4ED8] hover:scale-110 transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

        </div>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="bg-[#F8FAFC] py-14 border-t border-slate-200/80">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 space-y-6">
            <h2 className="text-2xl sm:text-[30px] font-medium text-[#0F172A]">
              Related articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.slice(0, 3).map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxUrl && (
        <div
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
            aria-label="Close image preview"
          >
            <X className="w-6 h-6" />
          </button>
          <img src={lightboxUrl} alt="Enlarged view" className="max-h-[90vh] max-w-full rounded-xl" />
        </div>
      )}

      <ClosingCtaSection />
    </div>
  )
}
