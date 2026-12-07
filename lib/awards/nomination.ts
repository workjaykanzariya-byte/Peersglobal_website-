import { createHmac, randomUUID, timingSafeEqual } from 'crypto'
import pool from '@/lib/db'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { getAwardPackage, type AwardPackage, type AwardType } from '@/lib/awards/packages'
import { ensureAwardTables, makeApplicationNumber } from '@/lib/awards/schema'
import { isValidEmail } from '@/lib/utils/form-validators'

export interface NominationInput {
  master_category_id?: string
  master_category_name?: string
  sub_category_id?: string
  sub_category_name?: string
  award_type?: string
  package_key?: string
  full_name?: string
  organisation_name?: string
  business_name?: string
  whatsapp_mobile?: string
  mobile?: string
  email?: string
  city?: string
  state?: string
  city_id?: string
  location_label?: string
  profile_photo?: string
  profile_photo_url?: string
  business_logo?: string
  business_logo_url?: string
  user_id?: string
  is_existing_member?: boolean
  nomination_id?: string
}

export interface PreparedNomination {
  masterCategoryId: string
  masterCategoryName: string
  subCategoryId: string
  subCategoryName: string
  awardType: AwardType
  pkg: AwardPackage | null
  fullName: string
  organisationName: string
  mobile: string
  email: string
  city: string
  state: string
  cityId: string
  locationLabel: string
  profilePhoto: string
  businessLogo: string | null
  userId: string | null
  isExistingMember: boolean
}

export function isValidWhatsapp(value: string): boolean {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15
}

export function prepareNomination(body: NominationInput): { ok: true; data: PreparedNomination } | { ok: false; message: string } {
  const masterCategoryId = String(body.master_category_id || '').trim()
  const masterCategoryName = String(body.master_category_name || '').trim()
  const subCategoryId = String(body.sub_category_id || '').trim()
  const subCategoryName = String(body.sub_category_name || '').trim()
  const awardType = String(body.award_type || '').trim() as AwardType
  const fullName = String(body.full_name || '').trim()
  const organisationName = String(body.organisation_name || body.business_name || '').trim()
  const mobile = String(body.whatsapp_mobile || body.mobile || '').trim()
  const email = String(body.email || '').trim().toLowerCase()
  const city = String(body.city || '').trim()
  const state = String(body.state || '').trim()
  const cityId = String(body.city_id || '').trim()
  const locationLabel = String(body.location_label || '').trim() || [city, state].filter(Boolean).join(', ')
  const profilePhoto = String(body.profile_photo || body.profile_photo_url || '').trim()
  const businessLogoRaw = String(body.business_logo || body.business_logo_url || '').trim()

  if (!masterCategoryId || !masterCategoryName) {
    return { ok: false, message: 'Select a master category.' }
  }
  if (!subCategoryId || !subCategoryName) {
    return { ok: false, message: 'Select a sub-category.' }
  }
  if (awardType !== 'honorary' && awardType !== 'rated') {
    return { ok: false, message: 'Select an award type.' }
  }

  const pkg = awardType === 'rated' ? getAwardPackage(body.package_key) : null
  if (awardType === 'rated' && !pkg) {
    return { ok: false, message: 'Select a Rated Awards package.' }
  }
  if (fullName.length < 2) {
    return { ok: false, message: 'Enter the nominee full name.' }
  }
  if (!organisationName) {
    return { ok: false, message: 'Enter the business or organisation name.' }
  }
  if (!isValidWhatsapp(mobile)) {
    return { ok: false, message: 'Enter a valid WhatsApp number with 10 to 15 digits.' }
  }
  if (!isValidEmail(email)) {
    return { ok: false, message: 'Enter a valid email address.' }
  }
  if (!locationLabel) {
    return { ok: false, message: 'Select a city and state.' }
  }
  if (!profilePhoto.startsWith('data:image/') && !profilePhoto.startsWith('http')) {
    return { ok: false, message: 'Upload a profile picture.' }
  }
  if (profilePhoto.length > 2_800_000) {
    return { ok: false, message: 'Profile picture is too large. Use an image under 2 MB.' }
  }
  if (businessLogoRaw && businessLogoRaw.length > 2_800_000) {
    return { ok: false, message: 'Business logo is too large. Use an image under 2 MB.' }
  }

  return {
    ok: true,
    data: {
      masterCategoryId,
      masterCategoryName,
      subCategoryId,
      subCategoryName,
      awardType,
      pkg,
      fullName,
      organisationName,
      mobile,
      email,
      city,
      state,
      cityId,
      locationLabel,
      profilePhoto,
      businessLogo: businessLogoRaw || null,
      userId: body.user_id ? String(body.user_id) : null,
      isExistingMember: Boolean(body.is_existing_member),
    },
  }
}

async function insertApplicationNumber(): Promise<string> {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const applicationNumber = makeApplicationNumber()
    const existing = await pool.query(
      `SELECT 1 FROM public.award_nominations WHERE application_number = $1 LIMIT 1`,
      [applicationNumber]
    )
    if (existing.rowCount === 0) return applicationNumber
  }
  return `PGA-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`
}

function snapshot(data: PreparedNomination) {
  return {
    full_name: data.fullName,
    organisation_name: data.organisationName,
    email: data.email,
    whatsapp_mobile: data.mobile,
    master_category_id: data.masterCategoryId,
    master_category_name: data.masterCategoryName,
    sub_category_id: data.subCategoryId,
    sub_category_name: data.subCategoryName,
    award_type: data.awardType,
    package_key: data.pkg?.key || null,
    package_name: data.pkg?.name || null,
    city: data.city,
    state: data.state,
    location_label: data.locationLabel,
    user_id: data.userId,
    is_existing_member: data.isExistingMember,
  }
}

async function syncUnity(data: PreparedNomination, applicationNumber: string, nominationId: string, payment?: {
  orderId?: string | null
  paymentId?: string | null
}) {
  const payload = {
    ...snapshot(data),
    id: nominationId,
    application_number: applicationNumber,
    base_amount: data.pkg?.baseRupees || 0,
    gst_percent: 18,
    gst_amount: data.pkg?.gstRupees || 0,
    total_amount: data.pkg?.totalRupees || 0,
    profile_photo_url: data.profilePhoto.startsWith('http') ? data.profilePhoto : null,
    business_logo_url: data.businessLogo && data.businessLogo.startsWith('http') ? data.businessLogo : null,
    razorpay_order_id: payment?.orderId || null,
    razorpay_payment_id: payment?.paymentId || null,
    form_type: 'award_nomination',
  }

  try {
    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/awards/public/nominations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })
    const json = await res.json().catch(() => ({}))
    if (res.ok && (json?.success || json?.data || json?.application_number)) {
      const remote = json.data || json
      return {
        applicationNumber: String(remote.application_number || applicationNumber),
        nominationId: String(remote.id || remote.nomination_id || nominationId),
      }
    }
    if (res.status === 404 || res.status === 405) return null
    if (res.status >= 400 && res.status < 500 && json?.message) {
      throw new Error(String(json.message))
    }
  } catch (err) {
    if (err instanceof Error && !/fetch/i.test(err.message)) throw err
    console.warn('[awards/nominations] Unity sync skipped:', err)
  }
  return null
}

export async function saveHonoraryNomination(data: PreparedNomination) {
  await ensureAwardTables()
  const nominationId = randomUUID()
  let applicationNumber = await insertApplicationNumber()
  const remote = await syncUnity(data, applicationNumber, nominationId)
  if (remote) {
    applicationNumber = remote.applicationNumber || applicationNumber
  }
  const id = remote?.nominationId && /^[0-9a-f-]{36}$/i.test(remote.nominationId) ? remote.nominationId : nominationId

  await pool.query(
    `INSERT INTO public.award_nominations (
      id, application_number, master_category_id, master_category_name, sub_category_id, sub_category_name,
      award_type, package_key, package_name, base_amount_paise, gst_amount_paise, total_amount_paise,
      full_name, organisation_name, whatsapp_mobile, email, city, state, city_id, location_label,
      profile_photo_url, business_logo_url, user_id, is_existing_member, status, payment_status, profile_snapshot
    ) VALUES (
      $1,$2,$3,$4,$5,$6,
      'honorary', NULL, NULL, 0, 0, 0,
      $7,$8,$9,$10,$11,$12,$13,$14,
      $15,$16,$17,$18,'submitted','not_required',$19
    )`,
    [
      id,
      applicationNumber,
      data.masterCategoryId,
      data.masterCategoryName,
      data.subCategoryId,
      data.subCategoryName,
      data.fullName,
      data.organisationName,
      data.mobile,
      data.email,
      data.city || null,
      data.state || null,
      data.cityId || null,
      data.locationLabel,
      data.profilePhoto,
      data.businessLogo,
      data.userId,
      data.isExistingMember,
      JSON.stringify(snapshot(data)),
    ]
  )

  return publicNomination({
    id,
    application_number: applicationNumber,
    status: 'submitted',
    payment_status: 'not_required',
    data,
  })
}

export async function createPaidNominationOrder(data: PreparedNomination, existingId?: string) {
  await ensureAwardTables()
  const pkg = data.pkg
  if (!pkg) throw new Error('Select a Rated Awards package.')

  const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || ''
  const keySecret = process.env.RAZORPAY_KEY_SECRET || ''
  if (!keyId || !keySecret) {
    const error = new Error('Payment gateway is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.')
    ;(error as Error & { status?: number }).status = 503
    throw error
  }

  let nominationId = existingId && /^[0-9a-f-]{36}$/i.test(existingId) ? existingId : ''
  let applicationNumber = ''

  if (nominationId) {
    const existing = await pool.query(
      `SELECT id::text, application_number, email, status
       FROM public.award_nominations
       WHERE id::text = $1
       LIMIT 1`,
      [nominationId]
    )
    const row = existing.rows[0]
    if (!row || row.email !== data.email || !['pending_payment', 'submitted'].includes(row.status)) {
      nominationId = ''
    } else if (row.status === 'submitted') {
      const error = new Error('This nomination is already submitted.')
      ;(error as Error & { status?: number }).status = 409
      throw error
    } else {
      applicationNumber = row.application_number
    }
  }

  if (!nominationId) {
    nominationId = randomUUID()
    applicationNumber = await insertApplicationNumber()
  }

  const orderRes = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: pkg.totalPaise,
      currency: 'INR',
      receipt: applicationNumber.slice(0, 40),
      notes: {
        nomination_id: nominationId,
        application_number: applicationNumber,
        package: pkg.key,
        email: data.email,
      },
    }),
  })
  const orderJson = await orderRes.json().catch(() => ({}))
  if (!orderRes.ok || !orderJson?.id) {
    const error = new Error(orderJson?.error?.description || 'Could not open the payment order.')
    ;(error as Error & { status?: number }).status = 502
    throw error
  }

  await pool.query(
    `INSERT INTO public.award_nominations (
      id, application_number, master_category_id, master_category_name, sub_category_id, sub_category_name,
      award_type, package_key, package_name, base_amount_paise, gst_amount_paise, total_amount_paise,
      full_name, organisation_name, whatsapp_mobile, email, city, state, city_id, location_label,
      profile_photo_url, business_logo_url, user_id, is_existing_member, status, payment_status,
      razorpay_order_id, profile_snapshot
    ) VALUES (
      $1,$2,$3,$4,$5,$6,
      'rated',$7,$8,$9,$10,$11,
      $12,$13,$14,$15,$16,$17,$18,$19,
      $20,$21,$22,$23,'pending_payment','pending',
      $24,$25
    )
    ON CONFLICT (id) DO UPDATE SET
      master_category_id = EXCLUDED.master_category_id,
      master_category_name = EXCLUDED.master_category_name,
      sub_category_id = EXCLUDED.sub_category_id,
      sub_category_name = EXCLUDED.sub_category_name,
      package_key = EXCLUDED.package_key,
      package_name = EXCLUDED.package_name,
      base_amount_paise = EXCLUDED.base_amount_paise,
      gst_amount_paise = EXCLUDED.gst_amount_paise,
      total_amount_paise = EXCLUDED.total_amount_paise,
      full_name = EXCLUDED.full_name,
      organisation_name = EXCLUDED.organisation_name,
      whatsapp_mobile = EXCLUDED.whatsapp_mobile,
      city = EXCLUDED.city,
      state = EXCLUDED.state,
      city_id = EXCLUDED.city_id,
      location_label = EXCLUDED.location_label,
      profile_photo_url = EXCLUDED.profile_photo_url,
      business_logo_url = EXCLUDED.business_logo_url,
      razorpay_order_id = EXCLUDED.razorpay_order_id,
      profile_snapshot = EXCLUDED.profile_snapshot,
      updated_at = NOW()`,
    [
      nominationId,
      applicationNumber,
      data.masterCategoryId,
      data.masterCategoryName,
      data.subCategoryId,
      data.subCategoryName,
      pkg.key,
      pkg.name,
      pkg.basePaise,
      pkg.gstPaise,
      pkg.totalPaise,
      data.fullName,
      data.organisationName,
      data.mobile,
      data.email,
      data.city || null,
      data.state || null,
      data.cityId || null,
      data.locationLabel,
      data.profilePhoto,
      data.businessLogo,
      data.userId,
      data.isExistingMember,
      orderJson.id,
      JSON.stringify(snapshot(data)),
    ]
  )

  return {
    key_id: keyId,
    order_id: String(orderJson.id),
    amount: pkg.totalPaise,
    currency: 'INR',
    nomination_id: nominationId,
    application_number: applicationNumber,
    package_name: pkg.name,
    base_amount: pkg.baseRupees,
    gst_amount: pkg.gstRupees,
    total_amount: pkg.totalRupees,
  }
}

function signaturesMatch(expected: string, actual: string): boolean {
  const a = Buffer.from(expected)
  const b = Buffer.from(actual)
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

export async function verifyAndFinalizePayment(input: {
  nomination_id?: string
  razorpay_order_id?: string
  razorpay_payment_id?: string
  razorpay_signature?: string
}) {
  await ensureAwardTables()
  const nominationId = String(input.nomination_id || '').trim()
  const orderId = String(input.razorpay_order_id || '').trim()
  const paymentId = String(input.razorpay_payment_id || '').trim()
  const signature = String(input.razorpay_signature || '').trim()
  const keySecret = process.env.RAZORPAY_KEY_SECRET || ''

  if (!nominationId || !orderId || !paymentId || !signature) {
    const error = new Error('Payment confirmation is incomplete.')
    ;(error as Error & { status?: number }).status = 400
    throw error
  }
  if (!keySecret) {
    const error = new Error('Payment gateway is not configured.')
    ;(error as Error & { status?: number }).status = 503
    throw error
  }

  const expected = createHmac('sha256', keySecret).update(`${orderId}|${paymentId}`).digest('hex')
  if (!signaturesMatch(expected, signature)) {
    const error = new Error('Payment signature could not be verified.')
    ;(error as Error & { status?: number }).status = 400
    throw error
  }

  const existing = await pool.query(
    `SELECT id::text, application_number, email, status, payment_status, razorpay_order_id,
            master_category_name, sub_category_name, package_name,
            base_amount_paise, gst_amount_paise, total_amount_paise,
            full_name, organisation_name, award_type
     FROM public.award_nominations
     WHERE id::text = $1
     LIMIT 1`,
    [nominationId]
  )
  const row = existing.rows[0]
  if (!row) {
    const error = new Error('Nomination was not found for this payment.')
    ;(error as Error & { status?: number }).status = 404
    throw error
  }
  if (row.razorpay_order_id && row.razorpay_order_id !== orderId) {
    const error = new Error('Payment order does not match this nomination.')
    ;(error as Error & { status?: number }).status = 400
    throw error
  }
  if (row.payment_status === 'paid' && row.status === 'submitted') {
    return receiptFromRow(row, paymentId)
  }

  await pool.query(
    `UPDATE public.award_nominations
     SET status = 'submitted',
         payment_status = 'paid',
         razorpay_order_id = $2,
         razorpay_payment_id = $3,
         razorpay_signature = $4,
         updated_at = NOW()
     WHERE id::text = $1`,
    [nominationId, orderId, paymentId, signature]
  )

  try {
    await fetch(`${UNITY_API_ORIGIN}/api/v1/awards/public/nominations/${nominationId}/payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        application_number: row.application_number,
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: signature,
      }),
    })
  } catch (err) {
    console.warn('[awards/payment] Unity payment sync skipped:', err)
  }

  return receiptFromRow({ ...row, payment_status: 'paid', status: 'submitted' }, paymentId)
}

function receiptFromRow(row: {
  id: string
  application_number: string
  full_name: string
  organisation_name: string
  master_category_name: string
  sub_category_name: string
  package_name: string | null
  award_type: string
  base_amount_paise: number
  gst_amount_paise: number
  total_amount_paise: number
  status: string
  payment_status: string
}, paymentId: string) {
  return {
    success: true,
    nomination_id: row.id,
    application_number: row.application_number,
    full_name: row.full_name,
    organisation_name: row.organisation_name,
    master_category_name: row.master_category_name,
    sub_category_name: row.sub_category_name,
    award_type: row.award_type,
    package_name: row.package_name,
    base_amount: Number(row.base_amount_paise || 0) / 100,
    gst_amount: Number(row.gst_amount_paise || 0) / 100,
    total_amount: Number(row.total_amount_paise || 0) / 100,
    payment_id: paymentId,
    payment_status: row.payment_status,
    status: row.status,
  }
}

function publicNomination(input: {
  id: string
  application_number: string
  status: string
  payment_status: string
  data: PreparedNomination
}) {
  return {
    success: true,
    nomination_id: input.id,
    application_number: input.application_number,
    full_name: input.data.fullName,
    organisation_name: input.data.organisationName,
    master_category_name: input.data.masterCategoryName,
    sub_category_name: input.data.subCategoryName,
    award_type: input.data.awardType,
    package_name: input.data.pkg?.name || null,
    base_amount: input.data.pkg?.baseRupees || 0,
    gst_amount: input.data.pkg?.gstRupees || 0,
    total_amount: input.data.pkg?.totalRupees || 0,
    payment_id: null,
    payment_status: input.payment_status,
    status: input.status,
  }
}

export function errorStatus(err: unknown, fallback = 500): number {
  if (err && typeof err === 'object' && 'status' in err && typeof (err as { status?: number }).status === 'number') {
    return (err as { status: number }).status
  }
  return fallback
}
