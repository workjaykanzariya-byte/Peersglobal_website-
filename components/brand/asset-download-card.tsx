'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Download, Check, FileText, Image as ImageIcon } from 'lucide-react'
import { BrandAsset } from '@/lib/data/brand-hub'
import { cn } from '@/lib/utils'
import { GalaxyButton } from '@/components/ui/galaxy-button'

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

  const downloadButton = (
    <GalaxyButton
      href={asset.downloadUrl}
      download
      onClick={handleDownload}
      variant="gradient-white"
      size="sm"
      icon={
        downloading ? (
          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
        ) : (
          <Download className="w-3.5 h-3.5" strokeWidth={2.5} />
        )
      }
      className="shrink-0 text-xs font-bold"
    >
      {downloading ? 'Downloaded' : 'Download'}
    </GalaxyButton>
  )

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
          'w-full relative flex items-center justify-center border-b border-slate-100 overflow-hidden',
          asset.category === 'founder' ? 'h-64 p-3 bg-slate-50/70' : 'h-48 p-6',
          asset.bgPreview === 'dark' && 'bg-slate-900',
          asset.bgPreview === 'white' && asset.category !== 'founder' && 'bg-white',
          asset.bgPreview === 'grid' &&
            'bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0]'
        )}
      >
        {asset.previewUrl ? (
          <div
            className={cn(
              'relative w-full h-full transition-transform duration-300 group-hover:scale-105',
              asset.category === 'founder' ? 'max-h-56' : 'max-h-32'
            )}
          >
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
      {asset.category === 'founder' ? (
        <div className="px-4 sm:px-5 py-4 flex flex-col items-center text-center gap-3">
          <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors font-poppins">
            {asset.founderName || asset.title}
          </h4>
          {downloadButton}
        </div>
      ) : (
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

            {downloadButton}
          </div>
        </div>
      )}
    </div>
  )
}
