import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { HERO_SLIDES } from '../data/products'
import { useStore } from '../context/StoreContext'
import { PhotoFrame } from './PhotoFrame'

export function HeroSlider() {
  const { navigate } = useStore()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const total = HERO_SLIDES.length

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [isPaused, total])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
    setIsPaused(true)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const diff = touchStartX.current - endX
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext()
      else goPrev()
    }
    touchStartX.current = null
    setIsPaused(false)
  }

  const activeSlide = HERO_SLIDES[activeIndex]

  return (
    <section
      aria-label="Featured collections"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goNext()
        if (e.key === 'ArrowLeft') goPrev()
      }}
      className="relative w-full border-b border-[#E5E5E5] overflow-hidden"
    >
      {/* Slide viewport */}
      <div className="relative w-full aspect-[3/4] sm:aspect-auto sm:h-[72svh] sm:min-h-[480px] sm:max-h-[760px] lg:h-[78svh]">
        <div
          className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              aria-hidden={idx !== activeIndex}
              className="relative w-full h-full shrink-0"
            >
              {slide.mobileImage && slide.image ? (
                <div className="splash-hero-media relative w-full h-full overflow-hidden bg-[#F4F4F2]">
                  <img
                    src={slide.mobileImage}
                    alt={`${slide.titleLight} ${slide.titleBold}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    style={{ objectPosition: slide.mobileObjectPosition ?? '60% 20%' }}
                    className="sm:hidden w-full h-full object-cover"
                  />
                  <img
                    src={slide.image}
                    alt={`${slide.titleLight} ${slide.titleBold}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    style={{ objectPosition: slide.objectPosition ?? '65% 20%' }}
                    className="hidden sm:block w-full h-full object-cover"
                  />
                </div>
              ) : (
                <PhotoFrame
                  src={slide.image}
                  alt={`${slide.titleLight} ${slide.titleBold}`}
                  bgHex={slide.bgHex}
                  isDark={slide.isDark}
                  code={slide.indexLabel}
                  tag="16:9"
                  label={slide.placeholderLabel}
                  note={slide.placeholderNote}
                  objectPosition={slide.objectPosition}
                  showFooterMeta={false}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
              )}

              {/* Subtle flat scrim ONLY when a real photo is supplied */}
              {slide.image ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/30"
                />
              ) : null}

              {/* Minimal editorial copy anchor — bottom left */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pointer-events-none">
                <div className="pointer-events-auto">
                  <p
                    className={`text-[11px] uppercase tracking-[0.18em] mb-2 ${
                      slide.isDark || slide.image ? 'text-[#D4D4CE]' : 'text-[#555555]'
                    }`}
                  >
                    {slide.eyebrow}
                  </p>
                  <h1
                    className={`text-[34px] sm:text-[52px] lg:text-[64px] leading-[0.98] tracking-[-0.03em] ${
                      slide.isDark || slide.image ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    <span className="font-light">{slide.titleLight} </span>
                    <span className="font-semibold">{slide.titleBold}</span>
                  </h1>
                  <button
                    type="button"
                    tabIndex={idx === activeIndex ? 0 : -1}
                    onClick={() => navigate(slide.ctaHref)}
                    className={`mt-5 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] font-medium pb-1 border-b transition-colors cursor-pointer ${
                      slide.isDark || slide.image
                        ? 'text-white border-white/70 hover:text-[#C8462B] hover:border-[#C8462B]'
                        : 'text-[#111111] border-[#111111] hover:text-[#C8462B] hover:border-[#C8462B]'
                    }`}
                  >
                    {slide.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom-right minimal slide controls */}
        <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 lg:bottom-12 lg:right-12 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className={`h-9 w-9 border inline-flex items-center justify-center transition-colors cursor-pointer ${
              activeSlide.isDark || activeSlide.image
                ? 'border-white/40 text-white hover:border-white'
                : 'border-[#111111]/25 text-[#111111] hover:border-[#111111]'
            }`}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className={`h-9 w-9 border inline-flex items-center justify-center transition-colors cursor-pointer ${
              activeSlide.isDark || activeSlide.image
                ? 'border-white/40 text-white hover:border-white'
                : 'border-[#111111]/25 text-[#111111] hover:border-[#111111]'
            }`}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
          </button>
        </div>
      </div>

      {/* Sharp hairline progress indicator strip */}
      <div
        className="w-full grid grid-cols-3 bg-white"
        role="tablist"
        aria-label="Select slide"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Slide ${idx + 1}: ${slide.titleLight} ${slide.titleBold}`}
              onClick={() => setActiveIndex(idx)}
              className="group py-3 px-3 sm:px-6 text-left border-r last:border-r-0 border-[#E5E5E5] cursor-pointer"
            >
              <div
                className={`h-[2px] w-full mb-2 transition-colors ${
                  isActive ? 'bg-[#C8462B]' : 'bg-[#E5E5E5] group-hover:bg-[#9A9A9A]'
                }`}
              />
              <span
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-[#111111] font-medium' : 'text-[#6B6B6B] font-light'
                }`}
              >
                0{idx + 1}
                <span className="hidden sm:inline"> — {slide.titleBold}</span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
