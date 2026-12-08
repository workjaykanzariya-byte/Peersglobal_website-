'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Info,
  Search,
  ShieldCheck,
  UploadCloud,
  X,
} from 'lucide-react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import {
  AWARD_PACKAGES,
  formatInr,
  getAwardPackage,
  type AwardPackageKey,
  type AwardType,
} from '@/lib/awards/packages'
import { isValidEmail } from '@/lib/utils/form-validators'

interface SubCategory {
  id: string
  name: string
  description?: string
}

interface MasterCategory {
  id: string
  name: string
  description?: string
  sub_categories: SubCategory[]
}

interface CityOption {
  id: string
  name: string
  state: string | null
  district: string | null
  country?: string | null
  formatted_location?: string
  full_location?: string
}

interface MemberProfile {
  user_id?: string
  full_name?: string
  email?: string
  mobile?: string
  phone?: string
  company_name?: string
  company?: string
  city?: string
  state?: string
  district?: string
  country?: string
  photo_url?: string | null
  profile_photo_url?: string | null
  formatted_location?: string
  full_location?: string
}

interface Receipt {
  nomination_id: string
  application_number: string
  full_name: string
  organisation_name: string
  master_category_name: string
  sub_category_name: string
  award_type: string
  package_name?: string | null
  base_amount: number
  gst_amount: number
  total_amount: number
  payment_id?: string | null
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void }
  }
}

function formatLocationDisplay(city: CityOption | MemberProfile): string {
  if (city.formatted_location) return city.formatted_location
  if (city.full_location) return city.full_location
  const name = ('name' in city ? city.name : city.city) || ''
  const state = city.state || ''
  const country = city.country || 'India'
  return [name, state, country].filter(Boolean).join(', ')
}

function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

function loadRazorpay(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false)
  if (window.Razorpay) return Promise.resolve(true)
  return new Promise((resolve) => {
    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]')
    if (existing) {
      existing.addEventListener('load', () => resolve(true))
      existing.addEventListener('error', () => resolve(false))
      return
    }
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

function readImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Upload an image file.'))
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      reject(new Error('Image must be under 2 MB.'))
      return
    }
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Could not read the image.'))
    reader.readAsDataURL(file)
  })
}

export function AwardNominationForm() {
  const [categories, setCategories] = useState<MasterCategory[]>([])
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [categoriesError, setCategoriesError] = useState<string | null>(null)
  const [masterId, setMasterId] = useState('')
  const [subId, setSubId] = useState('')
  const [awardType, setAwardType] = useState<AwardType | ''>('')
  const [packageKey, setPackageKey] = useState<AwardPackageKey | ''>('')

  const [contactInput, setContactInput] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [verificationId, setVerificationId] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [isSendingOtp, setIsSendingOtp] = useState(false)
  const [isResendingOtp, setIsResendingOtp] = useState(false)
  const [resendTimer, setResendTimer] = useState(0)
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [isExistingMember, setIsExistingMember] = useState(false)
  const [verificationMessage, setVerificationMessage] = useState<string | null>(null)
  const [verificationError, setVerificationError] = useState<string | null>(null)

  const [fullName, setFullName] = useState('')
  const [organisationName, setOrganisationName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [verifiedEmail, setVerifiedEmail] = useState('')
  const [userId, setUserId] = useState<string | null>(null)
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null)
  const [businessLogo, setBusinessLogo] = useState<string | null>(null)
  const [photoError, setPhotoError] = useState<string | null>(null)
  const [logoError, setLogoError] = useState<string | null>(null)

  const [selectedCity, setSelectedCity] = useState('')
  const [selectedCityId, setSelectedCityId] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [cityName, setCityName] = useState('')
  const [citySearchOpen, setCitySearchOpen] = useState(false)
  const [citySearchQuery, setCitySearchQuery] = useState('')
  const [citySearchResults, setCitySearchResults] = useState<CityOption[]>([])
  const [isSearchingCities, setIsSearchingCities] = useState(false)
  const cityDropdownRef = useRef<HTMLDivElement>(null)
  const photoInputRef = useRef<HTMLInputElement>(null)
  const logoInputRef = useRef<HTMLInputElement>(null)

  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [pendingNominationId, setPendingNominationId] = useState('')
  const [receipt, setReceipt] = useState<Receipt | null>(null)

  useEffect(() => {
    if (submitError || receipt) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [submitError, receipt])

  const [packages, setPackages] = useState(AWARD_PACKAGES)
  const [awardTypes, setAwardTypes] = useState<
    Array<{
      key: 'honorary' | 'rated'
      badge?: string
      title?: string
      label?: string
      description?: string
      features?: string[]
    }>
  >([
    { key: 'honorary', badge: '100% FREE', title: 'Honorary Awards', description: 'Free — ₹0', features: [] },
    { key: 'rated', badge: 'RATED CHALLENGE', title: 'Rated Awards', description: 'Paid — choose a package', features: [] },
  ])
  const master = categories.find((item) => item.id === masterId) || null
  const sub = master?.sub_categories.find((item) => item.id === subId) || null
  const selectedPackage = packages.find((item) => item.key === packageKey) || null
  const selectionReady = Boolean(master && sub && awardType && (awardType === 'honorary' || selectedPackage))
  const phoneDigits = digitsOnly(whatsapp)
  const phoneValid = phoneDigits.length >= 10 && phoneDigits.length <= 15
  const profileReady = Boolean(
    fullName.trim().length >= 2 &&
      organisationName.trim() &&
      phoneValid &&
      isValidEmail(verifiedEmail) &&
      selectedCityId &&
      profilePhoto
  )

  useEffect(() => {
    let active = true
    fetch('/api/awards/categories', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return
        setCategories(Array.isArray(data.categories) ? data.categories : [])
        if (Array.isArray(data.packages) && data.packages.length > 0) {
          setPackages(data.packages)
        }
        if (Array.isArray(data.award_types) && data.award_types.length > 0) {
          setAwardTypes(data.award_types)
        }
        if (!data.success && data.message) setCategoriesError(data.message)
      })
      .catch(() => {
        if (active) setCategoriesError('Could not load award categories.')
      })
      .finally(() => {
        if (active) setCategoriesLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (resendTimer <= 0) return
    const interval = setInterval(() => setResendTimer((prev) => prev - 1), 1000)
    return () => clearInterval(interval)
  }, [resendTimer])

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        setIsSearchingCities(true)
        const res = await fetch(`/api/leadership/cities?q=${encodeURIComponent(citySearchQuery)}&limit=30`, {
          signal: controller.signal,
        })
        if (res.ok && !controller.signal.aborted) {
          const data = await res.json()
          setCitySearchResults(Array.isArray(data.cities) ? data.cities : [])
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
      } finally {
        if (!controller.signal.aborted) setIsSearchingCities(false)
      }
    }, 280)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [citySearchQuery])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target as Node)) {
        setCitySearchOpen(false)
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setCitySearchOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const requestOtp = async (resend = false) => {
    const email = contactInput.trim().toLowerCase()
    if (!selectionReady) {
      setVerificationError('Select the master category, sub-category, and award type before verifying your email.')
      return
    }
    if (!isValidEmail(email)) {
      setVerificationError('Please enter a valid email address.')
      return
    }
    if (resend) setIsResendingOtp(true)
    else setIsSendingOtp(true)
    setVerificationError(null)

    try {
      const res = await fetch('/api/awards/nomination/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact: email, email }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setOtpSent(true)
        setVerificationId(data.data?.verification_id || data.verification_id || '')
        setResendTimer(60)
        setVerificationMessage(
          resend
            ? `A new 6-digit verification code has been sent to ${email}.`
            : `A 6-digit verification code has been sent to ${email}.`
        )
      } else {
        setVerificationError(data.message || 'Could not send the verification code.')
      }
    } catch {
      setVerificationError('Network error while sending the verification code.')
    } finally {
      setIsSendingOtp(false)
      setIsResendingOtp(false)
    }
  }

  const verifyOtp = async () => {
    if (otpCode.trim().length < 6) {
      setVerificationError('Enter the 6-digit verification code.')
      return
    }
    setIsVerifyingOtp(true)
    setVerificationError(null)
    const email = contactInput.trim().toLowerCase()
    try {
      const res = await fetch('/api/awards/nomination/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          verification_id: verificationId,
          otp: otpCode.trim(),
          contact: email,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success || !data.verified) {
        setVerificationError(data.message || 'Invalid or expired verification code.')
        return
      }
      setIsVerified(true)
      setVerifiedEmail(email)
      const profile = data.profile as MemberProfile | null
      if (data.is_existing_member && profile) {
        setIsExistingMember(true)
        setUserId(profile.user_id || null)
        setFullName(profile.full_name || '')
        setOrganisationName(profile.company_name || profile.company || '')
        setWhatsapp(profile.mobile || profile.phone || '')
        setVerifiedEmail(profile.email || email)
        const photo = profile.photo_url || profile.profile_photo_url || null
        if (photo) setProfilePhoto(photo)
        if (profile.city) {
          setCityName(profile.city)
          setSelectedState(profile.state || '')
          setSelectedCity(formatLocationDisplay(profile))
          setSelectedCityId(profile.city || 'member-city')
        }
        setVerificationMessage('Identity verified. Your Peers Global profile has been loaded.')
      } else {
        setIsExistingMember(false)
        setVerificationMessage("Email verified. You're not yet in Peers Global. Continue as a new nominee.")
      }
    } catch {
      setVerificationError('Error verifying the code.')
    } finally {
      setIsVerifyingOtp(false)
    }
  }

  const payload = () => ({
    master_category_id: master?.id,
    master_category_name: master?.name,
    sub_category_id: sub?.id,
    sub_category_name: sub?.name,
    award_type: awardType,
    package_key: awardType === 'rated' ? packageKey : undefined,
    full_name: fullName.trim(),
    organisation_name: organisationName.trim(),
    whatsapp_mobile: whatsapp.trim(),
    email: verifiedEmail,
    city: cityName,
    state: selectedState,
    city_id: selectedCityId,
    location_label: selectedCity,
    profile_photo: profilePhoto,
    business_logo: businessLogo,
    user_id: userId,
    is_existing_member: isExistingMember,
    nomination_id: pendingNominationId || undefined,
  })

  const finish = (data: Receipt) => {
    setReceipt(data)
    setSubmitError(null)
  }

  const handleSubmit = async () => {
    if (!selectionReady || !profileReady || !master || !sub || !awardType) {
      setSubmitError('Complete every required field before submitting.')
      return
    }
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      if (awardType === 'honorary') {
        const res = await fetch('/api/awards/nominations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload()),
        })
        const data = await res.json()
        if (!res.ok || !data.success) {
          setSubmitError(data.message || 'Could not submit the nomination.')
          return
        }
        finish(data)
        return
      }

      const orderRes = await fetch('/api/awards/payment/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload()),
      })
      const order = await orderRes.json()
      if (!orderRes.ok || !order.success) {
        setSubmitError(order.message || 'Could not start checkout.')
        return
      }
      setPendingNominationId(order.nomination_id)

      const ready = await loadRazorpay()
      if (!ready || !window.Razorpay) {
        setSubmitError('Payment checkout could not be loaded. Please try again.')
        return
      }

      const checkout = new window.Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'Peers Global',
        description: `${order.package_name} · ${master.name}`,
        order_id: order.order_id,
        prefill: {
          name: fullName.trim(),
          email: verifiedEmail,
          contact: phoneDigits,
        },
        theme: { color: '#1D4ED8' },
        handler: async (response: {
          razorpay_order_id: string
          razorpay_payment_id: string
          razorpay_signature: string
        }) => {
          try {
            const verifyRes = await fetch('/api/awards/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...payload,
                nomination_id: order.nomination_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            })
            const verified = await verifyRes.json()
            if (!verifyRes.ok || !verified.success) {
              setSubmitError(verified.message || 'Payment was received but confirmation failed. Contact accounts with your payment id.')
              setIsSubmitting(false)
              return
            }
            finish(verified)
          } catch {
            setSubmitError('Payment succeeded, but confirmation could not be completed. Please contact support with your payment reference.')
          } finally {
            setIsSubmitting(false)
          }
        },
        modal: {
          ondismiss: () => {
            setIsSubmitting(false)
            setSubmitError('Checkout was closed before payment completed.')
          },
        },
      })
      checkout.open()
    } catch {
      setSubmitError('Something went wrong while submitting. Please try again.')
      setIsSubmitting(false)
    }
  }

  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return (
    <div className="min-h-screen bg-[#F3F5FA] font-sans text-[#0F172A] flex flex-col antialiased">
      <div className="w-full max-w-[760px] mx-auto px-4 py-8 sm:py-12 flex flex-col gap-6 flex-1">
        {receipt ? (
          <div className="bg-white border border-[#DDE3EE] rounded-2xl p-8 sm:p-12 flex flex-col items-center gap-5 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-r from-[#1D4ED8] to-[#E11D48] flex items-center justify-center shadow-sm">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <Check className="w-8 h-8 stroke-[2.5] text-[#1D4ED8]" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl tracking-tight text-[#0F172A]">Nomination submitted</h1>
              <p className="text-base text-slate-600 max-w-lg leading-relaxed">
                Thank you, <strong className="text-slate-900">{(receipt.full_name || 'Nominee').split(' ')[0]}</strong>. Your nomination for{' '}
                <span className="brand-gradient-text font-medium">{receipt.sub_category_name}</span> has been received.
              </p>
            </div>

            <div className="w-full max-w-md bg-slate-50 border border-slate-200 rounded-xl p-5 text-left space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Application No.</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#047857] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5" /> {receipt.payment_id ? 'PAID' : 'FILED'}
                </span>
              </div>
              <p className="text-2xl tracking-tight text-[#0F172A]">{receipt.application_number}</p>
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div>
                  <span className="text-slate-500 block">Nominee</span>
                  <span className="font-semibold text-slate-800">{receipt.full_name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Organisation</span>
                  <span className="font-semibold text-slate-800">{receipt.organisation_name}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-500 block">Category</span>
                  <span className="font-semibold text-slate-800">
                    {receipt.master_category_name} · {receipt.sub_category_name}
                  </span>
                </div>
                {receipt.payment_id ? (
                  <>
                    <div>
                      <span className="text-slate-500 block">Base amount</span>
                      <span className="font-semibold text-slate-800">{formatInr(receipt.base_amount)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">GST 18%</span>
                      <span className="font-semibold text-slate-800">{formatInr(receipt.gst_amount)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Total paid</span>
                      <span className="font-semibold text-slate-800">{formatInr(receipt.total_amount)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Payment receipt</span>
                      <span className="font-semibold text-slate-800 break-all">{receipt.payment_id}</span>
                    </div>
                  </>
                ) : (
                  <div className="col-span-2">
                    <span className="text-slate-500 block">Award type</span>
                    <span className="font-semibold text-slate-800">Honorary Award · Free</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-2">
              <Link
                href="/awards"
                className="h-12 px-6 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm inline-flex items-center justify-center hover:bg-slate-50 transition-colors"
              >
                Back to Awards
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <header className="px-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">Peers Global Awards</p>
              <h1 className="text-3xl sm:text-4xl tracking-tight text-[#0F172A] leading-tight">
                Nominate for an <span className="brand-gradient-text">Award</span>
              </h1>
            </header>

            {submitError && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between gap-3">
                <span>{submitError}</span>
                <button type="button" onClick={() => setSubmitError(null)} className="text-xs font-bold underline shrink-0">
                  Dismiss
                </button>
              </div>
            )}

            <section className="bg-white border border-[#DDE3EE] rounded-2xl p-6 sm:p-7 flex flex-col gap-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-xl text-[#0F172A]">Award category</h2>
                  {selectionReady && (
                    <span className="w-5 h-5 rounded-full bg-[#047857] flex items-center justify-center text-white">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#E3EAFD] text-[#1E3A8A]">Required</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Master Category <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={masterId}
                    onChange={(e) => {
                      setMasterId(e.target.value)
                      setSubId('')
                    }}
                    className="w-full h-12 px-3.5 pr-10 bg-white border border-[#8190A7] rounded-xl text-sm font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] appearance-none"
                  >
                    <option value="">{categoriesLoading ? 'Loading categories...' : '-- Choose Master Category --'}</option>
                    {categories.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-4 pointer-events-none" />
                </div>
                {categoriesError && <p className="text-xs text-rose-600">{categoriesError}</p>}
                {!categoriesLoading && categories.length === 0 && (
                  <p className="text-xs text-slate-500">Master categories are created by the admin team and will appear here once published.</p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Sub-Category <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={subId}
                    disabled={!master}
                    onChange={(e) => setSubId(e.target.value)}
                    className="w-full h-12 px-3.5 pr-10 bg-white border border-[#8190A7] rounded-xl text-sm font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] appearance-none disabled:bg-slate-100 disabled:cursor-not-allowed"
                  >
                    <option value="">{master ? '-- Choose Sub-Category --' : 'Select a master category first'}</option>
                    {(master?.sub_categories || []).map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-4 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Award Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {awardTypes.map((option) => {
                    const active = awardType === option.key
                    const title = option.title || option.label || option.key
                    const features = Array.isArray(option.features) ? option.features : []
                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => {
                          setAwardType(option.key)
                          if (option.key === 'honorary') setPackageKey('')
                        }}
                        className={`text-left rounded-xl border p-4 transition-all ${
                          active ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20 bg-[#F6F8FC]' : 'border-[#DDE3EE] bg-white hover:border-[#8190A7]'
                        }`}
                      >
                        {option.badge && (
                          <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8] mb-2">
                            {option.badge}
                          </span>
                        )}
                        <span className="block text-sm font-semibold text-[#0F172A]">{title}</span>
                        {option.description && (
                          <span className={`block text-xs mt-1 ${active ? 'brand-gradient-text' : 'text-slate-500'}`}>
                            {option.description}
                          </span>
                        )}
                        {features.length > 0 && (
                          <ul className="mt-2.5 space-y-1">
                            {features.map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
                                <span className="text-emerald-600 font-bold">✓</span>
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {awardType === 'rated' && (
                <div className="flex flex-col gap-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Rated Awards Package <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {packages.map((pkg) => {
                      const active = packageKey === pkg.key
                      return (
                        <button
                          key={pkg.key}
                          type="button"
                          onClick={() => setPackageKey(pkg.key)}
                          className={`text-left rounded-xl border p-4 transition-all ${
                            active ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20 bg-[#F6F8FC]' : 'border-[#DDE3EE] bg-white hover:border-[#8190A7]'
                          }`}
                        >
                          <span className="block text-sm font-semibold text-[#0F172A]">{pkg.name}</span>
                          {pkg.tagline && (
                            <span className="block text-xs italic text-slate-500 mt-0.5">{pkg.tagline}</span>
                          )}
                          <span className="block text-xs text-slate-500 mt-1">
                            {formatInr(pkg.baseRupees)} + 18% GST = <strong className="text-slate-800">{formatInr(pkg.totalRupees)}</strong>
                          </span>
                          {Array.isArray(pkg.features) && pkg.features.length > 0 && (
                            <ul className="mt-2.5 space-y-1">
                              {pkg.features.map((feat, idx) => (
                                <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
                                  <span className="text-emerald-600 font-bold">✓</span>
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </button>
                      )
                    })}
                  </div>
                  {selectedPackage && (
                    <div className="rounded-xl border border-[#DDE3EE] bg-slate-50 p-4 text-sm">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Price summary</p>
                      <div className="flex justify-between py-1">
                        <span>Base amount</span>
                        <span className="font-semibold">{formatInr(selectedPackage.baseRupees)}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span>GST 18%</span>
                        <span className="font-semibold">{formatInr(selectedPackage.gstRupees)}</span>
                      </div>
                      <div className="flex justify-between py-1 border-t border-slate-200 mt-1 pt-2">
                        <span className="font-semibold">Total payable</span>
                        <span className="brand-gradient-text font-medium">{formatInr(selectedPackage.totalRupees)}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-1 p-4 sm:p-5 bg-[#F6F8FC] border border-[#DDE3EE] rounded-xl flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800">Email verification</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Enter your email address to receive a 6-digit verification code. If you are an existing Peers Global Unity member, your profile details are loaded after verification.
                </p>

                {!isVerified ? (
                  <div className="flex flex-col gap-3">
                    {!selectionReady && (
                      <div className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2">
                        Select the master category, sub-category, and award type{awardType === 'rated' ? ' and package' : ''} before verifying your email.
                      </div>
                    )}
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="email"
                        disabled={!selectionReady || otpSent || isSendingOtp}
                        value={contactInput}
                        onChange={(e) => setContactInput(e.target.value)}
                        placeholder="Email address"
                        className="flex-1 h-11 px-3.5 bg-white border border-[#8190A7] rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] disabled:bg-slate-100 disabled:cursor-not-allowed"
                      />
                      {!otpSent ? (
                        <button
                          type="button"
                          disabled={!selectionReady || isSendingOtp || !contactInput.trim()}
                          onClick={() => requestOtp(false)}
                          className="h-11 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                        >
                          {isSendingOtp ? 'Sending...' : 'Enter'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setOtpSent(false)
                            setOtpCode('')
                            setVerificationError(null)
                          }}
                          className="h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0"
                        >
                          Change Email
                        </button>
                      )}
                    </div>

                    {otpSent && (
                      <div className="flex flex-col sm:flex-row gap-2.5 items-start sm:items-center">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          placeholder="6-digit code"
                          className="w-44 h-11 px-3.5 bg-white border border-[#8190A7] rounded-xl text-center text-sm font-mono tracking-widest font-bold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                        <button
                          type="button"
                          disabled={isVerifyingOtp || otpCode.length < 6}
                          onClick={verifyOtp}
                          className="h-11 px-6 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold disabled:opacity-50"
                        >
                          {isVerifyingOtp ? 'Verifying...' : 'Verify & Proceed'}
                        </button>
                        <button
                          type="button"
                          disabled={resendTimer > 0 || isResendingOtp}
                          onClick={() => requestOtp(true)}
                          className="text-xs text-[#1D4ED8] font-semibold disabled:opacity-50"
                        >
                          {isResendingOtp ? 'Resending...' : resendTimer > 0 ? `Resend code in ${resendTimer}s` : 'Resend code'}
                        </button>
                      </div>
                    )}

                    {verificationMessage && !isVerified && (
                      <div className="text-xs font-medium p-2.5 rounded-lg border text-blue-700 bg-blue-50/80 border-blue-200/80 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 shrink-0" />
                        <span>{verificationMessage}</span>
                      </div>
                    )}
                    {verificationError && (
                      <div className="text-xs font-medium text-rose-600 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {verificationError}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#047857] stroke-[3]" />
                      <span className="text-xs font-bold text-[#047857]">
                        {isExistingMember ? 'Identity verified: Peers Global member' : 'Email verified'}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-600">{verifiedEmail}</span>
                  </div>
                )}
              </div>
            </section>

            {isVerified && (
              <section className="bg-white border border-[#DDE3EE] rounded-2xl p-6 sm:p-7 flex flex-col gap-5 shadow-sm">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-xl text-[#0F172A]">Nominee information</h2>
                    {profileReady && (
                      <span className="w-5 h-5 rounded-full bg-[#047857] flex items-center justify-center text-white">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#E3EAFD] text-[#1E3A8A]">Required</span>
                </div>

                {!isExistingMember && (
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-[#1E3A8A] flex items-center gap-3">
                    <Info className="w-5 h-5 text-[#1D4ED8] shrink-0" />
                    <div>
                      <span className="font-bold text-sm block">You&apos;re not yet in Peers Global. Continue as a new nominee.</span>
                      <span className="text-slate-600 mt-0.5 block">Enter the nominee profile below to complete the filing.</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Nominee full name <span className="text-red-500">*</span>
                    </label>
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className="h-12 px-3.5 bg-white border border-[#8190A7] rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Business / organisation name <span className="text-red-500">*</span>
                    </label>
                    <input
                      value={organisationName}
                      onChange={(e) => setOrganisationName(e.target.value)}
                      placeholder="Business or organisation"
                      className="h-12 px-3.5 bg-white border border-[#8190A7] rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      WhatsApp mobile number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value.replace(/[^\d\s+\-()]/g, '').slice(0, 18))}
                      placeholder="10–15 digit mobile number"
                      className={`h-12 px-3.5 bg-white border rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 ${
                        !whatsapp || phoneValid ? 'border-[#8190A7] focus:ring-[#1D4ED8]' : 'border-rose-500 focus:ring-rose-500/30'
                      }`}
                    />
                    {whatsapp && !phoneValid && (
                      <span className="text-xs text-rose-600">Enter a number with 10 to 15 digits.</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Email address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={verifiedEmail}
                      readOnly
                      className="h-12 px-3.5 bg-slate-100 border border-[#8190A7] rounded-xl text-sm text-[#0F172A] cursor-not-allowed"
                    />
                  </div>
                </div>

                <div ref={cityDropdownRef} className="flex flex-col gap-1.5 relative">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    City & State <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search city, district, or state"
                      value={selectedCity}
                      onFocus={() => setCitySearchOpen(true)}
                      onChange={(e) => {
                        setSelectedCity(e.target.value)
                        setCitySearchQuery(e.target.value)
                        setSelectedCityId('')
                        setCitySearchOpen(true)
                      }}
                      className="w-full h-12 px-3.5 pr-20 bg-white border border-[#8190A7] rounded-xl text-sm font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                    <div className="absolute right-3 top-3.5 flex items-center gap-1.5">
                      {selectedCity ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCity('')
                            setSelectedCityId('')
                            setCityName('')
                            setSelectedState('')
                            setCitySearchQuery('')
                          }}
                          className="p-1 text-slate-400 hover:text-slate-700"
                          aria-label="Clear city"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      ) : null}
                      <Search className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                  {citySearchOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 max-h-60 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl z-50">
                      {citySearchResults.length > 0 ? (
                        citySearchResults.map((city) => (
                          <button
                            key={city.id}
                            type="button"
                            onClick={() => {
                              setSelectedCity(formatLocationDisplay(city))
                              setSelectedCityId(city.id)
                              setCityName(city.name)
                              setSelectedState(city.state || '')
                              setCitySearchOpen(false)
                            }}
                            className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50 text-xs flex items-center justify-between"
                          >
                            <span className="font-semibold text-slate-800">{city.name}</span>
                            <span className="text-slate-500">{city.state}</span>
                          </button>
                        ))
                      ) : (
                        <div className="px-3.5 py-3 text-xs text-slate-500 text-center">
                          {isSearchingCities ? 'Searching locations...' : 'No matching locations found'}
                        </div>
                      )}
                    </div>
                  )}
                  {selectedCity && !selectedCityId && (
                    <span className="text-xs text-rose-600">Choose a location from the list.</span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Profile picture <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-3">
                      {profilePhoto ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={profilePhoto} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-[#1D4ED8]" />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-slate-200 text-slate-600 font-semibold flex items-center justify-center border border-slate-300">
                          {initials || <UploadCloud className="w-5 h-5" />}
                        </div>
                      )}
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={() => photoInputRef.current?.click()}
                          className="h-8 px-3 rounded-lg border border-[#8190A7] bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50"
                        >
                          {profilePhoto ? 'Change photo' : 'Upload photo'}
                        </button>
                        {photoError && <span className="text-xs text-rose-600">{photoError}</span>}
                      </div>
                    </div>
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        try {
                          setProfilePhoto(await readImageFile(file))
                          setPhotoError(null)
                        } catch (err) {
                          setPhotoError(err instanceof Error ? err.message : 'Could not upload the photo.')
                        }
                      }}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Business logo (optional)</label>
                    <div className="flex items-center gap-3">
                      {businessLogo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={businessLogo} alt="" className="w-16 h-16 rounded-xl object-contain border border-[#DDE3EE] bg-white p-1" />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-slate-100 border border-dashed border-[#8190A7] flex items-center justify-center text-slate-400">
                          <UploadCloud className="w-5 h-5" />
                        </div>
                      )}
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={() => logoInputRef.current?.click()}
                          className="h-8 px-3 rounded-lg border border-[#8190A7] bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50"
                        >
                          {businessLogo ? 'Change logo' : 'Upload logo'}
                        </button>
                        {businessLogo && (
                          <button type="button" onClick={() => setBusinessLogo(null)} className="text-xs text-rose-600 font-semibold text-left">
                            Remove
                          </button>
                        )}
                        {logoError && <span className="text-xs text-rose-600">{logoError}</span>}
                      </div>
                    </div>
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        try {
                          setBusinessLogo(await readImageFile(file))
                          setLogoError(null)
                        } catch (err) {
                          setLogoError(err instanceof Error ? err.message : 'Could not upload the logo.')
                        }
                      }}
                    />
                  </div>
                </div>

                {isExistingMember && (
                  <div className="flex items-center gap-2 text-xs text-[#047857] bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Profile details were loaded from Peers Global Unity. Review them before you submit.
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </div>

      {!receipt && isVerified && (
        <div className="sticky bottom-0 bg-white border-t border-[#C9D2E3] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] z-40">
          <div className="max-w-[760px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col flex-1 min-w-[200px]">
              <span className={`text-sm font-bold ${profileReady ? 'text-[#047857]' : 'text-slate-900'}`}>
                {profileReady
                  ? awardType === 'rated' && selectedPackage
                    ? `Total payable ${formatInr(selectedPackage.totalRupees)}`
                    : 'Ready to submit'
                  : 'Complete the nominee profile'}
              </span>
              <span className="text-xs text-slate-500 leading-tight">
                {awardType === 'rated' && selectedPackage
                  ? `${formatInr(selectedPackage.baseRupees)} + GST ${formatInr(selectedPackage.gstRupees)}`
                  : 'Honorary award · no payment'}
              </span>
            </div>
            <GalaxyButton
              type="button"
              variant="gradient-white"
              disabled={!profileReady || isSubmitting}
              onClick={handleSubmit}
              showIcon={!isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : awardType === 'rated' ? 'Pay & submit' : 'Submit nomination'}
            </GalaxyButton>
          </div>
        </div>
      )}
    </div>
  )
}
