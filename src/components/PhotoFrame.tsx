import { useEffect, useState } from 'react'
import { cx } from '../lib/format'

type PhotoFrameProps = {
  src?: string
  alt: string
  /** Flat background colour when showing placeholder (e.g. "#F2F1EE") */
  bgHex?: string
  /** Set true if bgHex is dark so placeholder labels render in light ink */
  isDark?: boolean
  /** Top-left micro code (e.g. "BS-JK-01" or "HERO 01") */
  code?: string
  /** Top-right ratio/view hint (e.g. "2:3" or "FRONT") */
  tag?: string
  /** Center editorial label */
  label: string
  /** Optional subtle note beneath label (e.g. upload size hint) */
  note?: string
  /** Cut-out style on pure white background (for Shop by Category) */
  cutout?: boolean
  /** Compact mode for thumbnails / bag drawer items */
  compact?: boolean
  /** Hide bottom corner metadata (hex/PHOTO) when overlaid by UI controls */
  showFooterMeta?: boolean
  /** Group top-right tag next to code on the left when heart icon occupies top-right */
  metaLeftOnly?: boolean
  /** Optional CSS object-position focal point (e.g. "50% 15%") */
  objectPosition?: string
  className?: string
  imgClassName?: string
  loading?: 'lazy' | 'eager'
}

export function PhotoFrame({
  src,
  alt,
  bgHex = '#F4F4F2',
  isDark = false,
  code,
  tag,
  label,
  note,
  cutout = false,
  compact = false,
  showFooterMeta = true,
  metaLeftOnly = false,
  objectPosition = '50% 20%',
  className,
  imgClassName,
  loading = 'lazy',
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  const showImage = Boolean(src && src.trim().length > 0 && !failed)

  if (showImage) {
    return (
      <div
        className={cx('relative w-full h-full overflow-hidden', cutout ? 'bg-white' : 'bg-[#F4F4F2]', className)}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailed(true)}
          style={{ objectPosition: cutout ? '50% 50%' : objectPosition }}
          className={cx(
            'w-full h-full object-cover transition-transform duration-500 ease-out',
            imgClassName
          )}
        />
      </div>
    )
  }

  const fgPrimary = isDark ? 'text-[#F5F5F3]' : 'text-[#111111]'
  const fgMuted = isDark ? 'text-[#B5B5B0]' : 'text-[#6B6B6B]'
  const tickColor = isDark ? 'border-white/25' : 'border-black/15'

  return (
    <div
      role="img"
      aria-label={alt}
      style={{ backgroundColor: cutout ? '#FFFFFF' : bgHex }}
      className={cx(
        'relative w-full h-full select-none overflow-hidden flex flex-col justify-between',
        cutout ? 'border border-[#EBEBEB] p-3' : compact ? 'p-2' : 'p-3 sm:p-4',
        className
      )}
    >
      {/* Subtle architectural registration ticks for non-compact placeholders */}
      {!compact && (
        <>
          <span
            aria-hidden="true"
            className={cx('pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l', tickColor)}
          />
          <span
            aria-hidden="true"
            className={cx('pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r', tickColor)}
          />
          <span
            aria-hidden="true"
            className={cx('pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l', tickColor)}
          />
          <span
            aria-hidden="true"
            className={cx('pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r', tickColor)}
          />
        </>
      )}

      {/* Top metadata row */}
      <div className="flex items-start justify-between gap-2 min-w-0">
        {metaLeftOnly ? (
          <div className="flex items-center gap-1.5 min-w-0">
            {code ? (
              <span
                className={cx(
                  'uppercase tracking-[0.12em] font-medium leading-none truncate',
                  compact ? 'text-[9px]' : 'text-[10px]',
                  fgMuted
                )}
              >
                {code}
              </span>
            ) : null}
            {tag && !compact ? (
              <span
                className={cx(
                  'uppercase tracking-[0.1em] font-light leading-none shrink-0 text-[9px] opacity-80',
                  fgMuted
                )}
              >
                · {tag}
              </span>
            ) : null}
          </div>
        ) : (
          <>
            {code ? (
              <span
                className={cx(
                  'uppercase tracking-[0.12em] font-medium leading-none truncate',
                  compact ? 'text-[9px]' : 'text-[10px]',
                  fgMuted
                )}
              >
                {code}
              </span>
            ) : (
              <span />
            )}
            {tag && !compact ? (
              <span
                className={cx(
                  'uppercase tracking-[0.12em] font-normal leading-none shrink-0',
                  'text-[10px]',
                  fgMuted
                )}
              >
                {tag}
              </span>
            ) : null}
          </>
        )}
      </div>

      {/* Center placeholder callout */}
      <div className="my-auto flex flex-col items-center justify-center text-center px-1.5">
        {cutout ? (
          <div className="flex flex-col items-center gap-2.5">
            <div
              aria-hidden="true"
              className="w-16 h-20 sm:w-20 sm:h-24 border border-[#D8D8D8] bg-[#F7F7F5] flex items-center justify-center"
            >
              <span className="text-[9px] uppercase tracking-[0.16em] text-[#6B6B6B]">
                CUT-OUT
              </span>
            </div>
            <span className="text-[10px] tracking-[0.06em] uppercase text-[#6B6B6B] font-normal">
              {label}
            </span>
          </div>
        ) : (
          <>
            <span
              className={cx(
                'uppercase tracking-[0.14em] leading-tight',
                compact
                  ? 'text-[9px] font-medium'
                  : 'text-[11px] sm:text-xs font-medium',
                fgPrimary
              )}
            >
              {label}
            </span>
            {note && !compact ? (
              <span
                className={cx(
                  'mt-1.5 text-[10px] sm:text-[11px] font-light leading-snug max-w-[26ch]',
                  fgMuted
                )}
              >
                {note}
              </span>
            ) : null}
          </>
        )}
      </div>

      {/* Bottom baseline spacer for clean vertical balance */}
      {!compact && showFooterMeta ? (
        <div className="flex items-center justify-between">
          <span
            className={cx(
              'text-[9px] uppercase tracking-[0.12em] opacity-75',
              fgMuted
            )}
          >
            {cutout ? '#FFFFFF' : bgHex.toUpperCase()}
          </span>
          <span
            className={cx(
              'text-[9px] uppercase tracking-[0.12em] opacity-75',
              fgMuted
            )}
          >
            PHOTO
          </span>
        </div>
      ) : (
        <span aria-hidden="true" className="h-3" />
      )}
    </div>
  )
}
