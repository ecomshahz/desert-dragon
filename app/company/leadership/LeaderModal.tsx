'use client'

import { useState, useEffect } from 'react'
import { X, Linkedin } from 'lucide-react'
import type { Leader } from '@/lib/leadership'

export function LeaderCard({ leader }: { leader: Leader }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    if (open) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const initials = leader.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="card-highlight group block h-full w-full rounded-lg border border-steel bg-midnight p-7 text-left transition-all duration-300 hover:border-sand/40 hover:bg-graphite"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sand/20 to-ember/20 font-display text-h4 text-sand">
          {initials}
        </div>
        <h3 className="mt-6 font-display text-body-lg font-semibold text-bone">{leader.name}</h3>
        <p className="mt-1 text-body-sm text-mist">{leader.title}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {leader.tags.map((tag) => (
            <span key={tag} className="rounded-sm border border-steel bg-obsidian px-2 py-0.5 text-caption uppercase text-mist">
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-6 inline-flex text-body-sm font-medium text-sand">View profile →</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`leader-${leader.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-bone/40 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-steel bg-midnight p-8 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-sm border border-steel text-mist transition-colors hover:border-sand hover:text-sand"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sand/30 to-ember/30 font-display text-h2 text-sand">
              {initials}
            </div>
            <h2 id={`leader-${leader.name}`} className="mt-6 font-display text-h3 text-bone">
              {leader.name}
            </h2>
            <p className="mt-2 text-body text-mist">{leader.title}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {leader.tags.map((tag) => (
                <span key={tag} className="rounded-sm border border-steel bg-graphite px-2 py-0.5 text-caption uppercase text-mist">
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-7 text-body-lg text-mist">{leader.bio}</p>
            {leader.linkedin && (
              <a
                href={leader.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-body-sm font-medium text-sand hover:text-amber"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn profile
              </a>
            )}
          </div>
        </div>
      )}
    </>
  )
}
