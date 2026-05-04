'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { ChevronDown, Menu, X, Globe } from 'lucide-react'
import { navigation } from '@/lib/navigation'
import { LinkButton } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-300',
        scrolled || openMenu || mobileOpen
          ? 'border-b border-steel bg-obsidian shadow-[0_1px_0_0_rgba(0,0,0,0.04)]'
          : 'border-b border-transparent bg-obsidian/80 backdrop-blur-md'
      )}
    >
      <a href="#main" className="skip-link">Skip to content</a>
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-6 lg:h-20 lg:px-8" aria-label="Main">
        <Link href="/" className="flex items-center gap-3" aria-label="Desert Dragon Data Centers — Home">
          <Image
            src="/brand/logo-dark.svg"
            alt="Desert Dragon"
            width={180}
            height={48}
            priority
            className="h-9 w-auto lg:h-10"
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((group) => (
            <li
              key={group.label}
              className="relative"
              onMouseEnter={() => group.items && setOpenMenu(group.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              {group.href ? (
                <Link
                  href={group.href}
                  className="flex items-center gap-1 rounded-sm px-4 py-2 text-body-sm font-medium text-bone transition-colors hover:text-sand"
                >
                  {group.label}
                </Link>
              ) : (
                <button
                  className="flex items-center gap-1 rounded-sm px-4 py-2 text-body-sm font-medium text-bone transition-colors hover:text-sand"
                  aria-expanded={openMenu === group.label}
                  aria-haspopup="true"
                >
                  {group.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </button>
              )}
              {group.items && openMenu === group.label && (
                <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
                  <div className="card-highlight w-[460px] rounded-lg border border-steel bg-obsidian p-3 shadow-[0_24px_48px_-12px_rgba(15,20,25,0.18),0_0_0_1px_rgba(15,20,25,0.04)]">
                    <ul className="grid gap-1">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="block rounded-md p-3 transition-colors hover:bg-midnight"
                          >
                            <span className="block text-body-sm font-semibold text-bone">{item.label}</span>
                            {item.description && (
                              <span className="mt-1 block text-body-sm text-mist">{item.description}</span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            aria-label="Switch language"
            className="flex items-center gap-1.5 rounded-sm border border-steel bg-obsidian px-3 py-2 text-body-sm font-medium text-mist transition-colors hover:border-sand hover:text-sand"
            onClick={() => {
              const html = document.documentElement
              const isAr = html.dir === 'rtl'
              html.dir = isAr ? 'ltr' : 'rtl'
              html.lang = isAr ? 'en' : 'ar'
            }}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>EN / AR</span>
          </button>
          <LinkButton href="/contact?intent=sales" size="sm" withArrow>
            Reserve Capacity
          </LinkButton>
        </div>

        <button
          type="button"
          className="flex items-center justify-center rounded-sm border border-steel p-2 text-bone lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-steel bg-obsidian lg:hidden">
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto px-5 py-6 sm:px-6">
            <ul className="space-y-1">
              {navigation.map((group) => (
                <li key={group.label} className="border-b border-steel/60 pb-3">
                  {group.href ? (
                    <Link
                      href={group.href}
                      className="block py-2 text-body font-medium text-bone"
                      onClick={() => setMobileOpen(false)}
                    >
                      {group.label}
                    </Link>
                  ) : (
                    <details className="group">
                      <summary className="flex cursor-pointer items-center justify-between py-2 text-body font-medium text-bone">
                        {group.label}
                        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="mt-2 space-y-1 pl-2">
                        {group.items?.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block py-1.5 text-body-sm text-mist hover:text-sand"
                              onClick={() => setMobileOpen(false)}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <LinkButton href="/contact?intent=sales" withArrow>
                Reserve Capacity
              </LinkButton>
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-md border border-steel py-3 text-body-sm text-mist"
                onClick={() => {
                  const html = document.documentElement
                  const isAr = html.dir === 'rtl'
                  html.dir = isAr ? 'ltr' : 'rtl'
                  html.lang = isAr ? 'en' : 'ar'
                }}
              >
                <Globe className="h-4 w-4" /> EN / AR
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
