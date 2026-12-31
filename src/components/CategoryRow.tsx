import { CATEGORY_TILES } from '../data/products'
import { useStore } from '../context/StoreContext'
import { PhotoFrame } from './PhotoFrame'

export function CategoryRow() {
  const { navigate } = useStore()

  return (
    <section
      aria-labelledby="category-heading"
      className="w-full bg-white py-14 sm:py-20 lg:py-24 border-b border-[#E5E5E5]"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {/* Heading — light + bold mix */}
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <h2
            id="category-heading"
            className="text-[26px] sm:text-[34px] lg:text-[40px] leading-[1.05] tracking-[-0.025em] text-[#111111]"
          >
            <span className="font-light">Shop by </span>
            <span className="font-semibold">Category</span>
          </h2>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B] shrink-0">
            05 Edits
          </span>
        </div>

        {/* Mobile horizontal scroll / Desktop 5 columns */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex lg:grid lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory">
          {CATEGORY_TILES.map((tile) => (
            <button
              key={tile.slug}
              type="button"
              onClick={() => navigate(`#/category/${tile.slug}`)}
              className="group w-[44vw] sm:w-[30vw] lg:w-auto shrink-0 snap-start text-left cursor-pointer"
            >
              <div className="aspect-[4/5] w-full bg-white overflow-hidden">
                <PhotoFrame
                  src={tile.image}
                  alt={`${tile.name} cut-out photo`}
                  cutout
                  code={tile.placeholderCode}
                  tag="4:5"
                  label={tile.placeholderHint}
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 pt-2 border-t border-[#E5E5E5] flex items-center justify-between gap-2">
                <span className="text-[13px] sm:text-[14px] font-medium text-[#111111] group-hover:text-[#C8462B] transition-colors">
                  {tile.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B] group-hover:text-[#111111] transition-colors">
                  View
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
