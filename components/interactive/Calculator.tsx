'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import {
  type CalculatorInput,
  type CoolingType,
  type WorkloadType,
  type Redundancy,
  calculate,
  DENSITY_OPTIONS,
  COOLING_OPTIONS,
  WORKLOAD_OPTIONS,
  REDUNDANCY_OPTIONS,
} from '@/lib/calculator'
import { formatNumber, formatCurrency } from '@/lib/utils'

const DEFAULT_INPUT: CalculatorInput = {
  racks: 50,
  densityPerRack: 65,
  coolingType: 'immersion',
  workloadType: 'training',
  redundancy: 'n+1',
}

interface CalculatorProps {
  detailed?: boolean
}

export function Calculator({ detailed = false }: CalculatorProps) {
  const [input, setInput] = useState<CalculatorInput>(DEFAULT_INPUT)
  const result = useMemo(() => calculate(input), [input])

  const update = <K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }))

  const contactQuery = new URLSearchParams({
    intent: 'sales',
    racks: String(input.racks),
    density: String(input.densityPerRack),
    cooling: input.coolingType,
    workload: input.workloadType,
    redundancy: input.redundancy,
  }).toString()

  return (
    <div className="grid gap-10 lg:grid-cols-5 lg:gap-8">
      {/* Inputs */}
      <div className="rounded-lg border border-steel bg-midnight p-7 lg:col-span-2 lg:p-8">
        <h3 className="font-display text-h4 text-bone">Your deployment</h3>
        <p className="mt-2 text-body-sm text-mist">Adjust the inputs. Numbers update live.</p>

        <div className="mt-8 space-y-7">
          {/* Racks slider */}
          <div>
            <div className="mb-3 flex items-baseline justify-between">
              <label htmlFor="racks" className="text-body-sm font-medium text-bone">
                Number of racks
              </label>
              <span className="font-display text-h4 text-sand">{input.racks}</span>
            </div>
            <input
              id="racks"
              type="range"
              min={1}
              max={500}
              value={input.racks}
              onChange={(e) => update('racks', Number(e.target.value))}
              className="w-full accent-[var(--dd-sand)]"
              aria-valuemin={1}
              aria-valuemax={500}
              aria-valuenow={input.racks}
            />
            <div className="mt-1 flex justify-between text-caption text-mist">
              <span>1</span>
              <span>500</span>
            </div>
          </div>

          {/* Density */}
          <div>
            <label htmlFor="density" className="mb-2 block text-body-sm font-medium text-bone">
              Power density per rack
            </label>
            <select
              id="density"
              value={input.densityPerRack}
              onChange={(e) => update('densityPerRack', Number(e.target.value))}
              className="w-full appearance-none rounded-md border border-steel bg-obsidian px-4 py-3 text-body-sm text-bone focus:border-sand focus:outline-none"
            >
              {DENSITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-obsidian">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Cooling */}
          <fieldset>
            <legend className="mb-3 text-body-sm font-medium text-bone">Cooling preference</legend>
            <div className="space-y-2">
              {COOLING_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-3.5 transition-colors ${
                    input.coolingType === opt.value
                      ? 'border-sand bg-sand/[0.06]'
                      : 'border-steel hover:border-mist'
                  }`}
                >
                  <input
                    type="radio"
                    name="cooling"
                    value={opt.value}
                    checked={input.coolingType === opt.value}
                    onChange={() => update('coolingType', opt.value as CoolingType)}
                    className="mt-1 accent-[var(--dd-sand)]"
                  />
                  <span className="flex-1">
                    <span className="block text-body-sm font-medium text-bone">{opt.label}</span>
                    <span className="mt-0.5 block text-caption text-mist">{opt.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Workload */}
          <div>
            <label htmlFor="workload" className="mb-2 block text-body-sm font-medium text-bone">
              Workload type
            </label>
            <select
              id="workload"
              value={input.workloadType}
              onChange={(e) => update('workloadType', e.target.value as WorkloadType)}
              className="w-full rounded-md border border-steel bg-obsidian px-4 py-3 text-body-sm text-bone focus:border-sand focus:outline-none"
            >
              {WORKLOAD_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-obsidian">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Redundancy */}
          <fieldset>
            <legend className="mb-3 text-body-sm font-medium text-bone">Redundancy</legend>
            <div className="grid grid-cols-2 gap-2">
              {REDUNDANCY_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex cursor-pointer flex-col gap-1 rounded-md border p-3 text-center transition-colors ${
                    input.redundancy === opt.value
                      ? 'border-sand bg-sand/[0.06]'
                      : 'border-steel hover:border-mist'
                  }`}
                >
                  <input
                    type="radio"
                    name="redundancy"
                    value={opt.value}
                    checked={input.redundancy === opt.value}
                    onChange={() => update('redundancy', opt.value as Redundancy)}
                    className="sr-only"
                  />
                  <span className="text-body-sm font-medium text-bone">{opt.label}</span>
                  <span className="text-caption text-mist">{opt.description}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-3">
        <div className="grid gap-px overflow-hidden rounded-lg border border-steel bg-steel sm:grid-cols-2">
          <ResultCell
            label="Total power"
            primary={`${result.totalMW.toFixed(2)} MW`}
            secondary={`${formatNumber(result.totalFacilityLoadKw)} kW facility load`}
          />
          <ResultCell
            label="Annualized PUE"
            primary={result.pue.toFixed(2)}
            secondary={input.coolingType === 'immersion' ? 'Among the lowest in operation' : 'Industry-aligned'}
          />
          <ResultCell
            label="Annual energy"
            primary={`${formatNumber(Math.round(result.annualMWh))} MWh`}
            secondary="At 85% utilization"
          />
          <ResultCell
            label="Estimated annual cost"
            primary={formatCurrency(result.annualCostUSD)}
            secondary="At KSA reference rate $0.04/kWh"
          />
        </div>

        <div className="mt-6 rounded-lg border border-sand/30 bg-sand/[0.03] p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-sand/10 text-sand">
              <Sparkles className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="font-display text-body-lg font-semibold text-bone">Our recommendation</h4>
              <p className="mt-2 text-body text-mist">{result.recommendation}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-steel bg-midnight p-7">
          <h4 className="text-caption uppercase text-mist">Carbon comparison · annual</h4>
          <div className="mt-4 space-y-3">
            <CarbonRow label="At a Desert Dragon (KSA grid mix)" value={result.co2KsaTons} max={result.co2KsaTons} tone="sand" />
            <CarbonRow label="If deployed at a US average facility" value={result.co2UsTons} max={result.co2KsaTons} tone="amber" />
            <CarbonRow label="If deployed at an EU average facility" value={result.co2EuTons} max={result.co2KsaTons} tone="emerald" />
          </div>
          <p className="mt-4 text-caption text-mist">
            Reference grid factors. KSA factor improves as renewable integration scales through 2029.
          </p>
        </div>

        {detailed && (
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-steel bg-steel sm:grid-cols-2">
            <ResultCell label="3-year TCO estimate" primary={formatCurrency(result.threeYearTcoUSD)} secondary="Energy + amortized capex" />
            <ResultCell label="5-year TCO estimate" primary={formatCurrency(result.fiveYearTcoUSD)} secondary="Energy + amortized capex" />
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/contact?${contactQuery}`}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-sand px-6 text-body font-medium text-white transition-colors hover:bg-amber"
          >
            Get a precision quote
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/calculator"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-steel px-6 text-body text-bone transition-colors hover:border-sand hover:text-sand"
          >
            {detailed ? 'Save & share' : 'Open detailed calculator'}
          </Link>
        </div>

        <p className="mt-4 text-caption text-mist">
          Reference estimate for planning. We respond to qualified RFPs with site-specific pricing within one business day.
        </p>
      </div>
    </div>
  )
}

function ResultCell({ label, primary, secondary }: { label: string; primary: string; secondary?: string }) {
  return (
    <div className="bg-obsidian p-6">
      <div className="text-caption uppercase text-mist">{label}</div>
      <div className="mt-2 font-display text-h3 text-bone">{primary}</div>
      {secondary && <div className="mt-2 text-caption text-mist">{secondary}</div>}
    </div>
  )
}

function CarbonRow({ label, value, max, tone }: { label: string; value: number; max: number; tone: 'sand' | 'amber' | 'emerald' }) {
  const pct = max === 0 ? 0 : Math.min(100, (value / max) * 100)
  const colors = {
    sand: 'bg-sand',
    amber: 'bg-amber/60',
    emerald: 'bg-emerald/60',
  }
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-body-sm text-bone">{label}</span>
        <span className="font-display text-body-sm text-mist">{formatNumber(Math.round(value))} t CO₂e</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-obsidian">
        <div
          className={`h-full rounded-full transition-all duration-700 ${colors[tone]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
