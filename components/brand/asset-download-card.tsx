'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Download, Check, FileText, Image as ImageIcon } from 'lucide-react'
import { BrandAsset } from '@/lib/data/brand-hub'
import { cn } from '@/lib/utils'

interface AssetDownloadCardProps {
  asset: BrandAsset
  className?: string
}

export function AssetDownloadCard({ asset, className }: AssetDownloadCardProps) {
  const [downloading, setDownloading] = useState(false)

  const handleDownload = () => {
    setDownloading(true)
    setTimeout(() => {
      setDownloading(false)
    }, 2500)
  }

  return (
    <div
      className={cn(
        'group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between',
        className
      )}
    >
      {/* Top Preview Canvas (No PNG overlay tag) */}
      <div
        className={cn(
          'h-48 w-full relative flex items-center justify-center p-6 border-b border-slate-100 overflow-hidden',
          asset.bgPreview === 'dark' && 'bg-slate-900',
          asset.bgPreview === 'white' && 'bg-white',
          asset.bgPreview === 'grid' &&
            'bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0]'
        )}
      >
        {asset.previewUrl ? (
          <div className="relative w-full h-full max-h-32 transition-transform duration-300 group-hover:scale-105">
            <Image
              src={asset.previewUrl}
              alt={asset.title}
              fill
              className="object-contain"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-400">
            {asset.format === 'PDF' ? (
              <FileText className="w-12 h-12 text-rose-500 mb-2" />
            ) : (
              <ImageIcon className="w-12 h-12 text-blue-500 mb-2" />
            )}
            <span className="text-xs font-semibold">{asset.format} Document</span>
          </div>
        )}
      </div>

      {/* Info & Download Action */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors font-poppins">
            {asset.title}
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{asset.description}</p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
          <div className="text-[11px] text-slate-500 font-mono space-y-0.5">
            <div>
              <span className="font-semibold text-slate-700">{asset.format}</span> • {asset.fileSize}
            </div>
            {asset.dimensions && <div className="text-slate-400">{asset.dimensions}</div>}
          </div>

          <a
            href={asset.downloadUrl}
            download
            onClick={handleDownload}
            className={cn(
              'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-xs transition-all cursor-pointer',
              downloading
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 hover:bg-blue-600 text-white hover:shadow-sm active:scale-95'
            )}
          >
            {downloading ? (
              <>
                <Check className="w-3.5 h-3.5 text-white shrink-0" strokeWidth={2.5} />
                <span className="text-white">Downloaded</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-white shrink-0" strokeWidth={2.5} />
                <span className="text-white">Download</span>
              </>
            )}
          </a>
        </div>
      </div>
    </div>
  )
}
