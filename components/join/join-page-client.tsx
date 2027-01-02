'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AlertCircle, Camera, User } from 'lucide-react'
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

const PEER_REGISTRATION_ENDPOINT =
  'https://unity.peersglobal.com/api/v1/public/peer-registrations'
const MAX_PHOTO_BYTES = 5 * 1024 * 1024
const ALLOWED_PHOTO_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp'])
const CONSENT_TEXT =
  'I agree to share my registration details with Peers Global in accordance with the Privacy Policy.'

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
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [consent, setConsent] = useState(false)
  const [websiteTrap, setWebsiteTrap] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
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
    if (!ALLOWED_PHOTO_TYPES.has(file.type)) {
      setError('Please select a valid image file (JPG, PNG, or WEBP).')
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setError('Profile photo must be 5 MB or smaller.')
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }
    setError(null)
    setFieldErrors((prev) => {
      if (!prev.photo) return prev
      const next = { ...prev }
      delete next.photo
      return next
    })
    if (photoPreview && photoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(photoPreview)
    }
    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
  }

  const handleRemovePhoto = () => {
    if (photoPreview && photoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(photoPreview)
    }
    setPhotoFile(null)
    setPhotoPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  async function submitRegistration() {
    const body = new FormData()
    body.append('full_name', name.trim())
    body.append('company_name', companyName.trim())
    body.append('email', email.trim())
    body.append('phone', phone.trim())
    body.append('circle_category', selectedCategory)
    if (photoFile) body.append('photo', photoFile)
    if (consent) {
      body.append('consent', '1')
      body.append('consent_text', CONSENT_TEXT)
    }
    body.append('website', websiteTrap)

    const page = new URLSearchParams(window.location.search)
    if (page.get('ref')) body.append('ref', page.get('ref')!)
    for (const key of ['source', 'medium', 'campaign']) {
      const value = page.get(`utm_${key}`)
      if (value) body.append(`utm[${key}]`, value)
    }

    const response = await fetch(PEER_REGISTRATION_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
    })
    const result = await response.json().catch(() => ({}))

    if (!response.ok) {
      if (response.status === 422 && result.errors && typeof result.errors === 'object') {
        setFieldErrors(result.errors as Record<string, string[]>)
        const firstGroup = Object.values(result.errors)[0]
        const firstMsg = Array.isArray(firstGroup) ? firstGroup[0] : null
        throw new Error(firstMsg || result.message || 'Please check the highlighted fields.')
      }
      if (response.status === 429) {
        throw new Error('Too many attempts from your address. Please try again in a minute.')
      }
      throw new Error(result.message || 'Could not send your details. Please try again.')
    }

    return result
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setFieldErrors({})

    const trimmedName = name.trim()
    if (!trimmedName || trimmedName.length > 150) {
      setError('Please enter your full name (up to 150 characters).')
      return
    }
    const trimmedCompany = companyName.trim()
    if (!trimmedCompany || trimmedCompany.length > 150) {
      setError('Please enter your company name (up to 150 characters).')
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    const phoneDigits = phone.replace(/\D/g, '')
    if (!phone.trim() || phoneDigits.length < 8 || phoneDigits.length > 15) {
      setError('Please enter a valid phone number (8 to 15 digits).')
      return
    }
    if (!selectedCategory) {
      setError('Please select your Circle category.')
      return
    }
    if (!consent) {
      setError('Please agree to the Privacy Policy before submitting.')
      return
    }

    setIsSubmitting(true)
    try {
      await submitRegistration()
      window.location.href = getSmartAppUrl()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your details. Please try again.')
      setIsSubmitting(false)
    }
  }

  const initials = getInitials(name)

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 font-sans py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        <div className="relative rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-xl overflow-hidden">
          {/* Top signature gradient accent matching voting form */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#E11D48]" />

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Honeypot spam trap */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="peer-reg-website">Website</label>
              <input
                id="peer-reg-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteTrap}
                onChange={(e) => setWebsiteTrap(e.target.value)}
              />
            </div>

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
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoChange}
                className="hidden"
              />
              {fieldErrors.photo?.[0] && (
                <p className="text-xs text-rose-600 font-medium">{fieldErrors.photo[0]}</p>
              )}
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
                maxLength={150}
                autoComplete="name"
                placeholder="e.g. Hardik Parmar"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 focus:border-[#1D4ED8]"
              />
              {fieldErrors.full_name?.[0] && (
                <p className="text-xs text-rose-600 font-medium">{fieldErrors.full_name[0]}</p>
              )}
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
                maxLength={150}
                autoComplete="organization"
                placeholder="e.g. Acme Industries Pvt. Ltd."
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 focus:border-[#1D4ED8]"
              />
              {fieldErrors.company_name?.[0] && (
                <p className="text-xs text-rose-600 font-medium">{fieldErrors.company_name[0]}</p>
              )}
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
              {fieldErrors.email?.[0] && (
                <p className="text-xs text-rose-600 font-medium">{fieldErrors.email[0]}</p>
              )}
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
              {fieldErrors.phone?.[0] && (
                <p className="text-xs text-rose-600 font-medium">{fieldErrors.phone[0]}</p>
              )}
            </div>

            {/* 18 Main Categories Dropdown */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="peer-reg-category" className="text-xs font-semibold text-slate-700 block">
                Select Circle Category *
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
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {fieldErrors.circle_category?.[0] && (
                <p className="text-xs text-rose-600 font-medium">{fieldErrors.circle_category[0]}</p>
              )}
            </div>

            {/* Privacy Consent Checkbox */}
            <div className="pt-1 text-left">
              <label htmlFor="peer-reg-consent" className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  id="peer-reg-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 size-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]/20 cursor-pointer shrink-0"
                />
                <span className="text-xs text-slate-600 leading-relaxed">
                  I agree to share my registration details with Peers Global in accordance with the{' '}
                  <Link
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  . *
                </span>
              </label>
              {fieldErrors.consent?.[0] && (
                <p className="text-xs text-rose-600 font-medium mt-1">{fieldErrors.consent[0]}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <GalaxyButton
                type="submit"
                disabled={isSubmitting}
                variant="gradient-white"
                size="lg"
                className="w-full justify-center"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Details'}
              </GalaxyButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
