'use client'

import React, { useEffect, useRef, useState } from 'react'
import { AlertCircle, Camera, Smartphone, User } from 'lucide-react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { MAIN_18_CIRCLES } from '@/lib/data/main-18-circles'
import { getSmartAppUrl } from '@/lib/utils/app-link'

export interface MainCategoryOption {
  id: number | string
  name: string
}

const FALLBACK_CATEGORIES: MainCategoryOption[] = MAIN_18_CIRCLES.map((c, idx) => ({
  id: idx + 1,
  name: c.name,
}))

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function JoinPageClient({
  initialCategories = FALLBACK_CATEGORIES,
}: {
  initialCategories?: MainCategoryOption[]
}) {
  const [categories, setCategories] = useState<MainCategoryOption[]>(
    initialCategories.length > 0 ? initialCategories : FALLBACK_CATEGORIES
  )
  const [name, setName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let mounted = true
    fetch('/api/business-categories/main', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.data) && json.data.length > 0) {
          setCategories(json.data)
        }
      })
      .catch(() => {})
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    return () => {
      if (photoPreview && photoPreview.startsWith('blob:')) {
        URL.revokeObjectURL(photoPreview)
      }
    }
  }, [photoPreview])

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).')
      return
    }
    setError(null)
    if (photoPreview && photoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(photoPreview)
    }
    setPhotoPreview(URL.createObjectURL(file))
  }

  const handleRemovePhoto = () => {
    if (photoPreview && photoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(photoPreview)
    }
    setPhotoPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!name.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (!companyName.trim()) {
      setError('Please enter your company name.')
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number.')
      return
    }
    if (!selectedCategory) {
      setError('Please select your Circle category.')
      return
    }

    setIsSubmitting(true)
    const downloadUrl = getSmartAppUrl()
    window.location.href = downloadUrl
  }

  const initials = getInitials(name)

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 font-sans py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        <div className="relative rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-xl overflow-hidden">
          {/* Top signature gradient accent matching voting form */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#E11D48]" />

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Centered Header */}
            <div className="text-center space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Peer Registration <span className="brand-gradient-text">Details</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Enter your profile details and choose your Circle category to continue to the Peers Global Unity App.
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2.5 text-left shadow-xs">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed font-medium">{error}</span>
              </div>
            )}

            {/* Centered Profile Picture Uploader */}
            <div className="flex flex-col items-center gap-3 py-2 border-y border-slate-100">
              <div className="relative size-20 rounded-full p-[2px] bg-gradient-to-br from-[#1D4ED8] to-[#E11D48] shadow-sm">
                <div className="w-full h-full rounded-full bg-slate-50 overflow-hidden flex items-center justify-center">
                  {photoPreview ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={photoPreview}
                      alt="Profile preview"
                      className="w-full h-full object-cover"
                    />
                  ) : initials ? (
                    <span className="text-xl font-bold brand-gradient-text">{initials}</span>
                  ) : (
                    <User className="size-8 text-slate-400" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Upload profile photo"
                  className="absolute -bottom-1 -right-1 size-8 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#E11D48] text-white border-2 border-white shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                >
                  <Camera className="size-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors cursor-pointer"
                >
                  {photoPreview ? 'Change Profile Photo' : 'Upload Profile Photo'}
                </button>
                {photoPreview && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </div>

            {/* Full Name */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="peer-reg-name" className="text-xs font-semibold text-slate-700 block">
                Full Name *
              </label>
              <input
                id="peer-reg-name"
                type="text"
                required
                autoComplete="name"
                placeholder="e.g. Hardik Parmar"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 focus:border-[#1D4ED8]"
              />
            </div>

            {/* Company Name */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="peer-reg-company" className="text-xs font-semibold text-slate-700 block">
                Company Name *
              </label>
              <input
                id="peer-reg-company"
                type="text"
                required
                autoComplete="organization"
                placeholder="e.g. Acme Industries Pvt. Ltd."
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 focus:border-[#1D4ED8]"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="peer-reg-email" className="text-xs font-semibold text-slate-700 block">
                Email Address *
              </label>
              <input
                id="peer-reg-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 focus:border-[#1D4ED8]"
              />
            </div>

            {/* Phone */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="peer-reg-phone" className="text-xs font-semibold text-slate-700 block">
                Phone Number *
              </label>
              <input
                id="peer-reg-phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 focus:border-[#1D4ED8]"
              />
            </div>

            {/* 18 Main Categories Dropdown */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="peer-reg-category" className="text-xs font-semibold text-slate-700 block">
                Select Circle Category (18 Main Categories) *
              </label>
              <select
                id="peer-reg-category"
                required
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 focus:border-[#1D4ED8]"
              >
                <option value="">Choose Industry or Interest Circle...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={String(cat.id)}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="pt-2 space-y-3">
              <GalaxyButton
                type="submit"
                disabled={isSubmitting}
                variant="gradient-white"
                size="lg"
                className="w-full justify-center"
              >
                {isSubmitting ? 'Redirecting to App...' : 'Submit Details'}
              </GalaxyButton>
              <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
                <Smartphone className="size-3.5 text-[#1D4ED8]" />
                <span>Redirects to download the Peers Global Unity App</span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
