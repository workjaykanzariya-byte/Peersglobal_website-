export type AwardType = 'honorary' | 'rated'

export type AwardPackageKey = 'identity' | 'change_maker' | 'fame_of_india' | 'impact_creator'

export interface AwardPackage {
  key: AwardPackageKey
  name: string
  baseRupees: number
  gstRupees: number
  totalRupees: number
  basePaise: number
  gstPaise: number
  totalPaise: number
}

const GST_RATE = 18

function withGst(baseRupees: number): Pick<AwardPackage, 'baseRupees' | 'gstRupees' | 'totalRupees' | 'basePaise' | 'gstPaise' | 'totalPaise'> {
  const basePaise = baseRupees * 100
  const gstPaise = Math.round((basePaise * GST_RATE) / 100)
  const totalPaise = basePaise + gstPaise
  return {
    baseRupees,
    gstRupees: gstPaise / 100,
    totalRupees: totalPaise / 100,
    basePaise,
    gstPaise,
    totalPaise,
  }
}

export const AWARD_PACKAGES: AwardPackage[] = [
  { key: 'identity', name: 'Identity Package', ...withGst(2000) },
  { key: 'change_maker', name: 'Change Maker', ...withGst(3000) },
  { key: 'fame_of_india', name: 'Fame of India', ...withGst(5000) },
  { key: 'impact_creator', name: 'Impact Creator', ...withGst(10000) },
]

export const GST_PERCENT = GST_RATE

export function getAwardPackage(key: string | null | undefined): AwardPackage | null {
  if (!key) return null
  return AWARD_PACKAGES.find((pkg) => pkg.key === key) || null
}

export function formatInr(rupees: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: rupees % 1 === 0 ? 0 : 2,
  }).format(rupees)
}
