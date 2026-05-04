'use client'

import { cn } from '@/lib/utils'
import { useState, type ReactNode } from 'react'

interface Tab {
  id: string
  label: string
  content: ReactNode
}

export function Tabs({ tabs, defaultId, ariaLabel }: { tabs: Tab[]; defaultId?: string; ariaLabel?: string }) {
  const [active, setActive] = useState(defaultId ?? tabs[0]?.id)
  const activeTab = tabs.find((t) => t.id === active) ?? tabs[0]

  return (
    <div>
      <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap gap-1 rounded-md border border-steel bg-midnight p-1">
        {tabs.map((tab) => {
          const isActive = tab.id === active
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(tab.id)}
              className={cn(
                'rounded-sm px-5 py-2.5 text-body-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-sand text-white shadow-sm'
                  : 'text-mist hover:text-bone'
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div role="tabpanel" className="mt-8">
        {activeTab?.content}
      </div>
    </div>
  )
}
