import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BRAND_NAME } from '../data/products'

const SPLASH_SESSION_KEY = 'sample_splash_seen_v1'
const SPLIT_START_MS = 2100
const FULL_DURATION_MS = 2800
const HERO_ZOOM_CLEANUP_MS = 900
const REDUCED_HOLD_MS = 700
const REDUCED_FADE_MS = 350
const SKIP_FADE_MS = 240

type StitchSegment = {
  x1: number
  y1: number
  x2: number
  y2: number
  delayMs: number
}

function shouldForceSplashViaUrl(): boolean {
  if (typeof window === 'undefined') return false
  const searchParams = new URLSearchParams(window.location.search)
  if (searchParams.get('splash') === '1') return true
  const hashQuery = window.location.hash.split('?')[1]
  if (hashQuery) {
    return new URLSearchParams(hashQuery).get('splash') === '1'
  }
  return false
}

function hasSeenSplash(): boolean {
  if (typeof window === 'undefined') return true
  if (shouldForceSplashViaUrl()) return false
  try {
    return window.sessionStorage.getItem(SPLASH_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markSplashSeen(): void {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1')
  } catch {
    // Ignore restricted browsing storage failures
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function forceScrollTop(): void {
  if (typeof window === 'undefined') return
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual'
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
}

/**
 * Generates clockwise dashed stitch segments around a rectangular woven-label border
 * in SVG coordinates (viewBox 0 0 600 220). Animates from 600ms to 1600ms.
 */
function buildLabelStitches(): StitchSegment[] {
  const left = 10
  const top = 10
  const right = 590
  const bottom = 210
  const inset = 0
  const gap = 8

  const segs: Array<Omit<StitchSegment, 'delayMs'>> = []

  const addHorizontal = (y: number, fromX: number, toX: number, count: number) => {
    const dir = toX > fromX ? 1 : -1
    const total = Math.abs(toX - fromX)
    const pitch = total / count
    const dashLen = Math.max(8, pitch - gap)
    for (let i = 0; i < count; i++) {
      const start = fromX + dir * (i * pitch + gap * 0.5)
      const end = start + dir * dashLen
      segs.push({ x1: start, y1: y, x2: end, y2: y })
    }
  }

  const addVertical = (x: number, fromY: number, toY: number, count: number) => {
    const dir = toY > fromY ? 1 : -1
    const total = Math.abs(toY - fromY)
    const pitch = total / count
    const dashLen = Math.max(8, pitch - gap)
    for (let i = 0; i < count; i++) {
      const start = fromY + dir * (i * pitch + gap * 0.5)
      const end = start + dir * dashLen
      segs.push({ x1: x, y1: start, x2: x, y2: end })
    }
  }

  // Clockwise: top -> right -> bottom -> left
  addHorizontal(top + inset, left, right, 18)
  addVertical(right - inset, top, bottom, 7)
  addHorizontal(bottom - inset, right, left, 18)
  addVertical(left + inset, bottom, top, 7)

  const totalCount = segs.length
  return segs.map((s, idx) => ({
    ...s,
    delayMs: Math.round(600 + (idx / Math.max(1, totalCount - 1)) * 960),
  }))
}

export function SplashIntro() {
  const [visible, setVisible] = useState<boolean>(() => !hasSeenSplash())
  const [reduced] = useState<boolean>(() => prefersReducedMotion())
  const [skipping, setSkipping] = useState(false)
  const [reducedFading, setReducedFading] = useState(false)
  const dismissedRef = useRef(false)
  const timersRef = useRef<number[]>([])

  const labelStitches = useMemo(() => buildLabelStitches(), [])
  const letters = useMemo(() => BRAND_NAME.split(''), [])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  const unlockScroll = useCallback(() => {
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
  }, [])

  const triggerHeroReveal = useCallback((instant = false) => {
    if (reduced || instant) {
      delete document.documentElement.dataset.splash
      return
    }
    document.documentElement.dataset.splash = 'reveal'
    window.setTimeout(() => {
      delete document.documentElement.dataset.splash
    }, HERO_ZOOM_CLEANUP_MS)
  }, [reduced])

  const finish = useCallback(() => {
    if (dismissedRef.current) return
    dismissedRef.current = true
    clearTimers()
    if (!shouldForceSplashViaUrl()) {
      markSplashSeen()
    }
    unlockScroll()
    forceScrollTop()
    setVisible(false)
  }, [clearTimers, unlockScroll])

  const handleSkip = useCallback(() => {
    if (dismissedRef.current || skipping) return
    clearTimers()
    if (!shouldForceSplashViaUrl()) {
      markSplashSeen()
    }
    forceScrollTop()
    setSkipping(true)
    triggerHeroReveal(false)
    const id = window.setTimeout(() => {
      finish()
    }, SKIP_FADE_MS)
    timersRef.current.push(id)
  }, [clearTimers, finish, skipping, triggerHeroReveal])

  useEffect(() => {
    if (!visible) return

    // Bug fix: guarantee page starts at top & cannot scroll underneath splash
    forceScrollTop()
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    if (!reduced) {
      document.documentElement.dataset.splash = 'hold'
    }

    if (reduced) {
      const fadeTimer = window.setTimeout(() => {
        setReducedFading(true)
      }, REDUCED_HOLD_MS)
      const endTimer = window.setTimeout(() => {
        finish()
      }, REDUCED_HOLD_MS + REDUCED_FADE_MS)
      timersRef.current.push(fadeTimer, endTimer)
    } else {
      const revealTimer = window.setTimeout(() => {
        forceScrollTop()
        triggerHeroReveal(false)
      }, SPLIT_START_MS)
      const endTimer = window.setTimeout(() => {
        finish()
      }, FULL_DURATION_MS)
      timersRef.current.push(revealTimer, endTimer)
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        handleSkip()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      clearTimers()
      unlockScroll()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [visible, reduced, finish, handleSkip, clearTimers, unlockScroll, triggerHeroReveal])

  if (!visible) return null

  const overlayOpacityClass = skipping || reducedFading ? 'opacity-0' : 'opacity-100'
  const overlayTransitionStyle = skipping
    ? { transition: `opacity ${SKIP_FADE_MS}ms ease-out` }
    : reduced
      ? { transition: `opacity ${REDUCED_FADE_MS}ms ease-out` }
      : undefined

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${BRAND_NAME} intro`}
      onClick={handleSkip}
      style={overlayTransitionStyle}
      className={`fixed inset-0 z-[100] overflow-hidden cursor-pointer select-none touch-none ${
        reduced ? 'splash-reduced-exempt' : ''
      } ${overlayOpacityClass}`}
    >
      {/* Left ink-fabric curtain panel with stitched seam edge & soft shadow */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 splash-dark-fabric shadow-[10px_0_32px_rgba(0,0,0,0.48)] ${
          reduced || skipping ? '' : 'splash-curtain-left'
        }`}
      >
        <div aria-hidden="true" className="absolute inset-0 splash-vignette pointer-events-none" />
        {/* Stitched split edge (visible once panels part) */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 right-1.5 w-[1.5px] opacity-55 splash-seam-stitches pointer-events-none"
        />
      </div>

      {/* Right ink-fabric curtain panel with stitched seam edge & soft shadow */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 splash-dark-fabric shadow-[-10px_0_32px_rgba(0,0,0,0.48)] ${
          reduced || skipping ? '' : 'splash-curtain-right'
        }`}
      >
        <div aria-hidden="true" className="absolute inset-0 splash-vignette pointer-events-none" />
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-1.5 w-[1.5px] opacity-55 splash-seam-stitches pointer-events-none"
        />
      </div>

      {/* Center stage (fades out cleanly BEFORE split so wordmark is never cut in half) */}
      <div
        className={`absolute inset-0 pointer-events-none flex items-center justify-center ${
          reduced || skipping ? '' : 'splash-stage-exit'
        }`}
      >
        {/* 1. Curved #C8462B thread (2px) pulled across the screen */}
        {!reduced ? (
          <div aria-hidden="true" className="absolute inset-x-0 top-1/2 -translate-y-1/2">
            <svg
              viewBox="0 0 1200 220"
              preserveAspectRatio="none"
              className="w-full h-[140px] sm:h-[220px] overflow-visible"
            >
              <path
                d="M -20 132 C 210 52, 410 176, 620 98 C 820 26, 1020 162, 1220 92"
                pathLength="100"
                fill="none"
                stroke="#C8462B"
                strokeWidth="2"
                strokeLinecap="round"
                className="splash-curve-thread"
              />
            </svg>
          </div>
        ) : null}

        {/* Clearly visible SVG sewing needle pulling the curved thread */}
        {!reduced ? (
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-0 -mt-3 sm:-mt-4 splash-needle-glide"
          >
            <svg
              viewBox="0 0 112 24"
              className="w-20 h-[18px] sm:w-28 sm:h-6 overflow-visible"
            >
              {/* Trailing thread looped cleanly through the needle eye */}
              <path
                d="M 2 14 Q 14 10, 26 12"
                fill="none"
                stroke="#C8462B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Steel needle shaft — sunlit upper bevel & darker lower bevel */}
              <path
                d="M 18 9.2 L 106 12 L 18 12 Z"
                fill="#E3DDD2"
              />
              <path
                d="M 18 12 L 106 12 L 18 14.8 Q 14 12, 18 9.2 Z"
                fill="#8F8A81"
              />
              {/* Cutout needle eye */}
              <ellipse cx="26" cy="12" rx="4.2" ry="1.1" fill="#0E0D0C" />
              {/* Tiny thread glint exiting eye */}
              <path
                d="M 22 12 L 29 12"
                stroke="#C8462B"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ) : null}

        {/* 2 & 3. Stitched rectangular woven garment label + Bodoni Moda wordmark */}
        <div className="relative px-6 sm:px-10 py-8 sm:py-12 w-[min(92vw,960px)] flex flex-col items-center justify-center splash-label-surface">
          {/* Rectangular woven-label stitch border (stitch by stitch clockwise) */}
          <svg
            viewBox="0 0 600 220"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full overflow-visible"
          >
            {labelStitches.map((seg, idx) => (
              <line
                key={idx}
                x1={seg.x1}
                y1={seg.y1}
                x2={seg.x2}
                y2={seg.y2}
                stroke="#C8462B"
                strokeWidth="2"
                strokeLinecap="square"
                className={reduced ? undefined : 'splash-stitch-seg'}
                style={reduced ? undefined : { animationDelay: `${seg.delayMs}ms` }}
              />
            ))}
          </svg>

          {/* Wordmark + EST. 2026 container with single soft light sweep */}
          <div className="relative overflow-hidden flex flex-col items-center px-3 py-1">
            {/* High-contrast Bodoni Moda wordmark rising from mask */}
            <span
              className="splash-serif-wordmark flex items-center uppercase text-[#F3EEE4] font-normal leading-[0.95] whitespace-nowrap"
              style={{
                fontSize: 'clamp(48px, 11vw, 150px)',
                letterSpacing: '0.2em',
                paddingLeft: '0.2em',
              }}
            >
              {letters.map((char, idx) => (
                <span key={`${char}-${idx}`} className="inline-block overflow-hidden">
                  <span
                    className={reduced ? 'inline-block' : 'inline-block splash-word-letter'}
                    style={
                      reduced
                        ? undefined
                        : { animationDelay: `${1000 + idx * 72}ms` }
                    }
                  >
                    {char}
                  </span>
                </span>
              ))}
            </span>

            {/* EST. 2026 subtitle */}
            <span
              className={`mt-3 sm:mt-5 text-[10px] sm:text-[12px] font-light uppercase tracking-[0.42em] pl-[0.42em] text-[#B9B2A4] ${
                reduced ? '' : 'splash-est-text'
              }`}
            >
              EST. 2026
            </span>

            {/* Soft single light sweep across the letters */}
            {!reduced ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 splash-light-sweep"
              />
            ) : null}
          </div>
        </div>
      </div>

      {/* Minimal Skip link */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          handleSkip()
        }}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 h-11 px-3 inline-flex items-center justify-center text-[11px] uppercase tracking-[0.18em] font-light text-[#B9B2A4] hover:text-[#F3EEE4] transition-colors cursor-pointer"
      >
        Skip
      </button>
    </div>
  )
}
