export type CoolingType = 'air' | 'dtc' | 'immersion'
export type WorkloadType = 'general' | 'training' | 'inference' | 'hft'
export type Redundancy = 'n+1' | '2n'

export interface CalculatorInput {
  racks: number
  densityPerRack: number // kW
  coolingType: CoolingType
  workloadType: WorkloadType
  redundancy: Redundancy
}

export interface CalculatorOutput {
  totalITLoadKw: number
  totalFacilityLoadKw: number
  totalMW: number
  pue: number
  annualMWh: number
  annualCostUSD: number
  co2KsaTons: number
  co2UsTons: number
  co2EuTons: number
  recommendedCooling: CoolingType
  recommendedRedundancy: Redundancy
  recommendation: string
  threeYearTcoUSD: number
  fiveYearTcoUSD: number
}

const PUE_LOOKUP: Record<CoolingType, number> = {
  air: 1.30,
  dtc: 1.12,
  immersion: 1.06,
}

const KSA_RATE_USD_PER_KWH = 0.04
const UTILIZATION = 0.85
const HOURS_PER_YEAR = 24 * 365

const CO2_FACTORS = {
  ksa: 0.65,
  us: 0.40,
  eu: 0.25,
}

export function calculate(input: CalculatorInput): CalculatorOutput {
  const totalITLoadKw = input.racks * input.densityPerRack
  const pue = PUE_LOOKUP[input.coolingType]
  const totalFacilityLoadKw = totalITLoadKw * pue
  const totalMW = totalFacilityLoadKw / 1000
  const annualMWh = (totalMW * HOURS_PER_YEAR * UTILIZATION)
  const annualCostUSD = annualMWh * 1000 * KSA_RATE_USD_PER_KWH

  const co2KsaTons = annualMWh * CO2_FACTORS.ksa
  const co2UsTons = annualMWh * CO2_FACTORS.us
  const co2EuTons = annualMWh * CO2_FACTORS.eu

  let recommendedCooling: CoolingType = 'air'
  if (input.densityPerRack >= 65) recommendedCooling = 'immersion'
  else if (input.densityPerRack >= 40) recommendedCooling = 'dtc'

  const recommendedRedundancy: Redundancy =
    input.workloadType === 'training' || input.workloadType === 'hft' ? '2n' : 'n+1'

  const tier = recommendedCooling === 'immersion' ? 'immersion-cooled pods' : recommendedCooling === 'dtc' ? 'direct-to-chip cooled halls' : 'air-cooled halls'
  const recommendation = `Based on your inputs, we recommend a deployment of ${tier} with ${recommendedRedundancy.toUpperCase()} power architecture. ${
    input.densityPerRack >= 65
      ? 'At this rack density, immersion cooling is required to maintain GPU thermal envelopes and protect hardware investment.'
      : input.densityPerRack >= 40
      ? 'At this density, direct-to-chip cooling delivers the thermal headroom you need with familiar operations.'
      : 'Standard air cooling with hot-aisle containment will meet your requirements.'
  }`

  // TCO assumes annual cost + capex amortization estimate (placeholder model)
  const threeYearTcoUSD = annualCostUSD * 3 + totalMW * 1_500_000
  const fiveYearTcoUSD = annualCostUSD * 5 + totalMW * 1_800_000

  return {
    totalITLoadKw,
    totalFacilityLoadKw,
    totalMW,
    pue,
    annualMWh,
    annualCostUSD,
    co2KsaTons,
    co2UsTons,
    co2EuTons,
    recommendedCooling,
    recommendedRedundancy,
    recommendation,
    threeYearTcoUSD,
    fiveYearTcoUSD,
  }
}

export const DENSITY_OPTIONS = [
  { value: 8, label: '8 kW (Traditional)' },
  { value: 20, label: '20 kW (Modern)' },
  { value: 40, label: '40 kW (High-density)' },
  { value: 65, label: '65 kW (AI inference)' },
  { value: 100, label: '100 kW (AI training)' },
]

export const COOLING_OPTIONS: { value: CoolingType; label: string; description: string }[] = [
  { value: 'air', label: 'Air-cooled', description: 'Up to 20 kW · PUE 1.30 · Fastest deploy' },
  { value: 'dtc', label: 'Direct-to-Chip', description: 'Up to 80 kW · PUE 1.12 · Liquid where it matters' },
  { value: 'immersion', label: 'Immersion', description: 'Up to 100 kW · PUE 1.06 · Zero water consumption' },
]

export const WORKLOAD_OPTIONS: { value: WorkloadType; label: string }[] = [
  { value: 'general', label: 'General colocation' },
  { value: 'training', label: 'AI training' },
  { value: 'inference', label: 'AI inference' },
  { value: 'hft', label: 'High-frequency trading' },
]

export const REDUNDANCY_OPTIONS: { value: Redundancy; label: string; description: string }[] = [
  { value: 'n+1', label: 'N+1', description: 'Tier III standard. One spare component per system.' },
  { value: '2n', label: '2N', description: 'Tier IV-class. Fully duplicated power paths.' },
]
