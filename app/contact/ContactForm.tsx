'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react'

const intentLabels: Record<string, string> = {
  sales: 'Sales & reservations',
  hyperscale: 'Hyperscale wholesale',
  sovereign: 'Sovereign engagement',
  engineering: 'Engineering consultation',
  press: 'Press & media',
  careers: 'Careers',
  tour: 'Site tour',
  brief: 'Technical brief request',
}

const schema = z.object({
  intent: z.string(),
  name: z.string().min(2, 'Required'),
  company: z.string().min(2, 'Required'),
  role: z.string().optional(),
  country: z.string().optional(),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  estimatedMW: z.string().optional(),
  targetDate: z.string().optional(),
  workload: z.string().optional(),
  message: z.string().min(20, 'Please provide at least 20 characters of context'),
  honeypot: z.string().max(0, 'Bot detected'),
})

type FormData = z.infer<typeof schema>

export function ContactForm() {
  const searchParams = useSearchParams()
  const [intent, setIntent] = useState<string>('sales')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [reference, setReference] = useState<string | null>(null)

  const intentParam = searchParams.get('intent')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { intent: intentParam ?? 'sales', honeypot: '' },
  })

  useEffect(() => {
    if (intentParam && intentLabels[intentParam]) {
      setIntent(intentParam)
      setValue('intent', intentParam)
    }
    // Carry calculator state into message field
    const racks = searchParams.get('racks')
    const density = searchParams.get('density')
    const cooling = searchParams.get('cooling')
    const workload = searchParams.get('workload')
    const redundancy = searchParams.get('redundancy')
    const role = searchParams.get('role')
    const product = searchParams.get('product')
    const industry = searchParams.get('industry')
    if (racks || density || cooling) {
      const parts = [
        `Capacity calculator inputs:`,
        racks && `Racks: ${racks}`,
        density && `Density per rack: ${density} kW`,
        cooling && `Cooling: ${cooling}`,
        workload && `Workload: ${workload}`,
        redundancy && `Redundancy: ${redundancy}`,
      ].filter(Boolean) as string[]
      setValue('message', parts.join('\n') + '\n\nNotes: ')
    } else if (role) {
      setValue('message', `Interested in: ${role}\n\nBackground: `)
    } else if (product || industry) {
      const parts = [product && `Product interest: ${product}`, industry && `Industry: ${industry}`].filter(Boolean) as string[]
      setValue('message', parts.join('\n') + '\n\nContext: ')
    }
  }, [intentParam, searchParams, setValue])

  const onSubmit = async (data: FormData) => {
    setStatus('submitting')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Submission failed')
      setReference(json.reference ?? null)
      setStatus('success')
      reset()
    } catch (e) {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-emerald/30 bg-emerald/[0.05] p-10 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald" strokeWidth={1.5} />
        <h2 className="mt-6 font-display text-h3 text-bone">Inquiry received.</h2>
        <p className="mx-auto mt-4 max-w-md text-body-lg text-mist">
          We respond to qualified inquiries within one business day. A team member from the appropriate function will be in touch directly.
        </p>
        {reference && (
          <p className="mt-6 text-caption uppercase text-mist">
            Reference: <span className="text-sand">{reference}</span>
          </p>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-lg border border-steel bg-midnight p-8 lg:p-10" noValidate>
      <input type="text" {...register('honeypot')} className="hidden" tabIndex={-1} autoComplete="off" />

      <fieldset className="mb-8">
        <legend className="mb-3 text-body-sm font-medium text-bone">What are you reaching out about?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {Object.entries(intentLabels).map(([value, label]) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center justify-center rounded-md border p-3 text-center text-body-sm font-medium transition-colors ${
                intent === value
                  ? 'border-sand bg-sand/[0.08] text-sand'
                  : 'border-steel text-mist hover:border-mist hover:text-bone'
              }`}
            >
              <input
                type="radio"
                value={value}
                {...register('intent')}
                onChange={() => setIntent(value)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" register={register('name')} error={errors.name?.message} />
        <Field id="company" label="Company" register={register('company')} error={errors.company?.message} />
        <Field id="role" label="Role" register={register('role')} placeholder="e.g. Director of Infrastructure" />
        <Field id="country" label="Country" register={register('country')} placeholder="Saudi Arabia, UAE, ..." />
        <Field id="email" label="Email" type="email" register={register('email')} error={errors.email?.message} />
        <Field id="phone" label="Phone (optional)" register={register('phone')} />

        {(intent === 'sales' || intent === 'hyperscale' || intent === 'engineering') && (
          <>
            <Field id="estimatedMW" label="Estimated MW need" register={register('estimatedMW')} placeholder="e.g. 5 MW" />
            <Field id="targetDate" label="Target deployment date" register={register('targetDate')} placeholder="e.g. Q3 2026" />
            <div className="sm:col-span-2">
              <label htmlFor="workload" className="mb-2 block text-body-sm font-medium text-bone">
                Workload type (optional)
              </label>
              <select
                id="workload"
                {...register('workload')}
                className="w-full rounded-md border border-steel bg-obsidian px-4 py-3 text-body-sm text-bone focus:border-sand focus:outline-none"
              >
                <option value="">Select…</option>
                <option value="general">General colocation</option>
                <option value="training">AI training</option>
                <option value="inference">AI inference</option>
                <option value="hft">High-frequency trading</option>
                <option value="sovereign">Sovereign / classified</option>
              </select>
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-body-sm font-medium text-bone">
            How can we help?
          </label>
          <textarea
            id="message"
            rows={6}
            {...register('message')}
            className="w-full rounded-md border border-steel bg-obsidian px-4 py-3 text-body-sm text-bone focus:border-sand focus:outline-none"
            placeholder="Brief context — workload, timeline, key constraints, what you'd like to achieve."
          />
          {errors.message && <p className="mt-1.5 text-caption text-ember">{errors.message.message}</p>}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-caption uppercase text-mist">
          We respond to qualified inquiries within one business day.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-sand px-6 text-body font-medium text-white transition-colors hover:bg-amber disabled:opacity-60"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
            </>
          ) : (
            'Submit inquiry'
          )}
        </button>
      </div>

      {status === 'error' && (
        <div className="mt-6 flex items-start gap-3 rounded-md border border-ember/30 bg-ember/[0.05] p-4 text-body-sm text-bone">
          <AlertTriangle className="h-4 w-4 flex-shrink-0 text-ember" />
          <span>Something went wrong submitting the form. Please try again, or email us directly at reservations@dragon-datacenter.com.</span>
        </div>
      )}
    </form>
  )
}

function Field({
  id,
  label,
  type = 'text',
  register,
  error,
  placeholder,
}: {
  id: string
  label: string
  type?: string
  register: ReturnType<ReturnType<typeof useForm>['register']>
  error?: string
  placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-body-sm font-medium text-bone">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        {...register}
        className="w-full rounded-md border border-steel bg-obsidian px-4 py-3 text-body-sm text-bone focus:border-sand focus:outline-none"
      />
      {error && <p className="mt-1.5 text-caption text-ember">{error}</p>}
    </div>
  )
}
