/**
 * Shared client-side form field validators for Leadership Nomination and Form 2 (Jury Dossier).
 */

export function sanitizeDigitsInput(value: string, maxLen = 4): string {
  return value.replace(/\D/g, '').slice(0, maxLen)
}

export function isValidIntegerInRange(
  value: string,
  min: number,
  max: number,
  optional = false
): boolean {
  const trimmed = value.trim()
  if (trimmed === '') return optional
  if (!/^\d+$/.test(trimmed)) return false
  const num = Number(trimmed)
  return Number.isInteger(num) && num >= min && num <= max
}

export function isValidPhone(value: string): boolean {
  const clean = value.replace(/[\s\-_()]/g, '')
  return /^(\+91|0)?[6-9]\d{9}$/.test(clean) || /^\+?[1-9]\d{6,14}$/.test(clean)
}

export function isValidEmail(value: string): boolean {
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value.trim())
}

export function isValidOptionalUrl(value: string): boolean {
  const trimmed = value.trim()
  if (trimmed === '') return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}
