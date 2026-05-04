'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, MapPin, X, Info, ArrowRight, AlertCircle, Camera } from 'lucide-react'
import { tourStops, type TourHotspot } from '@/lib/tour'

declare global {
  interface Window {
    pannellum?: {
      viewer: (containerId: string, config: Record<string, unknown>) => PannellumViewer
    }
  }
}

interface PannellumViewer {
  destroy: () => void
}

const PANNELLUM_CSS = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css'
const PANNELLUM_JS = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js'

function loadPannellum(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject('SSR')
  if (window.pannellum) return Promise.resolve()

  return new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${PANNELLUM_CSS}"]`)) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = PANNELLUM_CSS
      document.head.appendChild(link)
    }
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${PANNELLUM_JS}"]`)
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', reject)
      if (window.pannellum) resolve()
      return
    }
    const s = document.createElement('script')
    s.src = PANNELLUM_JS
    s.async = true
    s.onload = () => resolve()
    s.onerror = reject
    document.head.appendChild(s)
  })
}

export function TourViewer() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [activeHotspot, setActiveHotspot] = useState<TourHotspot | null>(null)
  const [imageStatus, setImageStatus] = useState<'unknown' | 'available' | 'missing'>('unknown')
  const [pannellumReady, setPannellumReady] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const viewerRef = useRef<PannellumViewer | null>(null)
  const stop = tourStops[currentIndex]

  useEffect(() => {
    setImageStatus('unknown')
    setActiveHotspot(null)
    const img = new window.Image()
    img.onload = () => setImageStatus('available')
    img.onerror = () => setImageStatus('missing')
    img.src = stop.panorama
  }, [stop.panorama])

  useEffect(() => {
    if (imageStatus === 'available' && !pannellumReady) {
      loadPannellum()
        .then(() => setPannellumReady(true))
        .catch(() => setPannellumReady(false))
    }
  }, [imageStatus, pannellumReady])

  useEffect(() => {
    if (imageStatus !== 'available' || !pannellumReady || !window.pannellum || !containerRef.current) return
    if (viewerRef.current) {
      try {
        viewerRef.current.destroy()
      } catch {}
      viewerRef.current = null
    }
    containerRef.current.innerHTML = ''
    const id = `pano-${stop.id}-${Date.now()}`
    containerRef.current.id = id

    viewerRef.current = window.pannellum.viewer(id, {
      type: 'equirectangular',
      panorama: stop.panorama,
      autoLoad: true,
      autoRotate: -1.5,
      compass: false,
      showZoomCtrl: false,
      showFullscreenCtrl: true,
      hfov: 100,
      yaw: stop.initialYaw ?? 0,
      hotSpots: stop.hotspots.map((h) => ({
        pitch: h.pitch,
        yaw: h.yaw,
        type: 'info',
        text: h.title,
        clickHandlerFunc: () => setActiveHotspot(h),
      })),
      backgroundColor: [0.96, 0.94, 0.91],
    })

    return () => {
      if (viewerRef.current) {
        try {
          viewerRef.current.destroy()
        } catch {}
        viewerRef.current = null
      }
    }
  }, [stop, imageStatus, pannellumReady])

  const next = () => setCurrentIndex((i) => (i + 1) % tourStops.length)
  const prev = () => setCurrentIndex((i) => (i - 1 + tourStops.length) % tourStops.length)

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="rounded-lg border border-steel bg-midnight p-4">
          <h2 className="px-2 pb-3 text-caption font-semibold uppercase text-mist">Tour Stops</h2>
          <ul className="space-y-1">
            {tourStops.map((s, i) => (
              <li key={s.id}>
                <button
                  onClick={() => setCurrentIndex(i)}
                  className={`flex w-full items-start gap-3 rounded-md px-3 py-3 text-left transition-colors ${
                    currentIndex === i ? 'bg-sand/[0.08] text-sand' : 'text-mist hover:bg-graphite hover:text-bone'
                  }`}
                >
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={1.5} />
                  <span className="text-body-sm font-medium">{s.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href="/contact?intent=tour"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-md border border-sand/30 bg-sand/[0.06] px-4 py-3 text-body-sm font-medium text-sand transition-colors hover:bg-sand/[0.12]"
        >
          Schedule an in-person tour
          <ArrowRight className="h-4 w-4" />
        </Link>
      </aside>

      <div className="lg:col-span-9">
        <div className="relative overflow-hidden rounded-lg border border-steel bg-bone">
          <div className="relative aspect-[16/9]">
            {imageStatus === 'available' && <div ref={containerRef} className="h-full w-full" />}

            {imageStatus === 'unknown' && (
              <div className="absolute inset-0 flex items-center justify-center bg-midnight">
                <div className="text-caption uppercase text-mist">Loading panorama…</div>
              </div>
            )}

            {imageStatus === 'missing' && <PlaceholderPanorama stop={stop} onHotspotClick={setActiveHotspot} />}

            <div className="pointer-events-none absolute left-4 top-4 z-30 rounded-sm border border-steel bg-obsidian/95 px-3 py-1.5 text-caption font-semibold uppercase text-sand">
              {stop.title}
            </div>

            <button
              onClick={prev}
              className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-steel bg-obsidian text-bone shadow-md transition-colors hover:border-sand hover:text-sand"
              aria-label="Previous stop"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-steel bg-obsidian text-bone shadow-md transition-colors hover:border-sand hover:text-sand"
              aria-label="Next stop"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <AnimatePresence>
              {activeHotspot && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-4 left-4 right-4 z-30 max-w-md rounded-lg border border-steel bg-obsidian p-5 shadow-2xl sm:left-auto sm:right-4"
                >
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="absolute right-3 top-3 text-mist hover:text-bone"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-sand/15 text-sand">
                      <Info className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-display text-body-lg font-semibold text-bone">{activeHotspot.title}</h4>
                      <p className="mt-2 text-body-sm text-mist">{activeHotspot.description}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="border-t border-steel bg-midnight p-7">
            <h3 className="font-display text-h4 text-bone">{stop.title}</h3>
            <p className="mt-3 text-body text-mist">{stop.description}</p>
            {imageStatus === 'missing' && (
              <div className="mt-4 flex items-start gap-3 rounded-md border border-amber/40 bg-sand/[0.04] p-3 text-body-sm text-mist">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber" />
                <span>
                  Awaiting production photography. Drop an equirectangular JPEG at{' '}
                  <code className="rounded-sm bg-graphite px-1.5 py-0.5 font-mono text-caption text-bone">{stop.panorama}</code> to
                  enable live 360° viewing.
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-caption uppercase text-mist">
          <span className="font-medium">
            Stop {currentIndex + 1} of {tourStops.length}
          </span>
          <span>{stop.hotspots.length} hotspots · drag to look around</span>
        </div>
      </div>
    </div>
  )
}

function PlaceholderPanorama({
  stop,
  onHotspotClick,
}: {
  stop: { id: string; title: string; hotspots: TourHotspot[] }
  onHotspotClick: (h: TourHotspot) => void
}) {
  const positionFor = (h: TourHotspot) => ({
    left: `${50 + (h.yaw / 180) * 40}%`,
    top: `${50 - (h.pitch / 90) * 30}%`,
  })

  return (
    <div className="relative h-full w-full overflow-hidden bg-bone">
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-midnight to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,85,28,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,85,28,0.12) 1px, transparent 1px)',
          backgroundSize: '80px 40px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-end gap-2 opacity-30">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="w-12 rounded-sm border border-sand/40 bg-gradient-to-b from-sand/20 to-transparent"
              style={{ height: `${180 + ((i * 13) % 60)}px` }}
            />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-sm border border-steel bg-obsidian/90 px-3 py-1.5 text-caption font-medium uppercase text-mist">
        <Camera className="h-3 w-3" strokeWidth={2} /> Awaiting production capture
      </div>

      {stop.hotspots.map((h, i) => (
        <button
          key={i}
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={positionFor(h)}
          onClick={() => onHotspotClick(h)}
          aria-label={h.title}
        >
          <span className="relative flex h-8 w-8 items-center justify-center">
            <span className="absolute h-8 w-8 animate-ping rounded-full bg-sand/30" />
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-sand bg-obsidian text-sand shadow-lg">
              <Info className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
