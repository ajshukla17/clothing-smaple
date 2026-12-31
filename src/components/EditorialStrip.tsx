import { ArrowUpRight } from 'lucide-react'
import { EDITORIAL_PHOTOS } from '../data/products'
import { useStore } from '../context/StoreContext'
import { PhotoFrame } from './PhotoFrame'

export function EditorialStrip() {
  const { navigate } = useStore()

  return (
    <section
      aria-labelledby="editorial-heading"
      className="w-full bg-white py-14 sm:py-20 lg:py-28 border-b border-[#E5E5E5]"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: Large grey headline */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-5 sm:mb-7">
              Editorial / 04
            </p>
            <h2
              id="editorial-heading"
              className="text-[44px] sm:text-[62px] lg:text-[72px] xl:text-[84px] leading-[0.94] tracking-[-0.035em] text-[#9A9A9A]"
            >
              <span className="font-light block">New season.</span>
              <span className="font-semibold block text-[#7E7E7E]">Easy fits.</span>
            </h2>
          </div>

          <div className="mt-8 lg:mt-16 pt-5 border-t border-[#E5E5E5] flex items-center justify-between gap-4">
            <p className="text-[13px] font-light text-[#6B6B6B] max-w-[34ch] leading-relaxed">
              Relaxed shoulders, heavy cotton weights, and clean straight lines built for daily wear.
            </p>
            <button
              type="button"
              onClick={() => navigate('#trending-section')}
              className="shrink-0 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] font-medium text-[#111111] border-b border-[#111111] pb-1 hover:text-[#C8462B] hover:border-[#C8462B] transition-colors cursor-pointer"
            >
              Explore
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Right: Two tall model photo frames */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
          {EDITORIAL_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => navigate(`#/product/${photo.productSlug}`)}
              className="group text-left cursor-pointer"
            >
              <div className="aspect-[2/3] w-full overflow-hidden">
                <PhotoFrame
                  src={photo.image}
                  alt={photo.label}
                  bgHex={photo.bgHex}
                  isDark={photo.isDark}
                  code={photo.code}
                  tag={photo.ratioLabel}
                  label={photo.label}
                  note="Replace with portrait model photo — 1200 × 1800"
                  imgClassName="group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B] group-hover:text-[#111111] transition-colors">
                <span className="truncate">{photo.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.4} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
