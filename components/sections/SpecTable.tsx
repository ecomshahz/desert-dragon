interface Spec {
  label: string
  value: string
}

export function SpecTable({ specs, title }: { specs: Spec[]; title?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-steel bg-midnight">
      {title && (
        <div className="border-b border-steel bg-midnight px-7 py-4">
          <span className="text-caption uppercase text-sand">{title}</span>
        </div>
      )}
      <dl className="divide-y divide-steel">
        {specs.map((spec) => (
          <div key={spec.label} className="grid grid-cols-3 gap-4 px-7 py-4 sm:grid-cols-2">
            <dt className="col-span-1 text-body-sm text-mist">{spec.label}</dt>
            <dd className="col-span-2 text-body-sm font-medium text-bone sm:col-span-1 sm:text-right">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
