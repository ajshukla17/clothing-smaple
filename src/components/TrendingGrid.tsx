import { useMemo } from 'react'
import { PRODUCTS, TRENDING_TABS } from '../data/products'
import { useStore } from '../context/StoreContext'
import { cx } from '../lib/format'
import { ProductCard } from './ProductCard'

export function TrendingGrid() {
  const { activeTrendingTab, setActiveTrendingTab } = useStore()

  const filteredProducts = useMemo(() => {
    if (activeTrendingTab === 'All') return PRODUCTS
    return PRODUCTS.filter((p) => p.trendingCategory === activeTrendingTab)
  }, [activeTrendingTab])

  return (
    <section
      id="trending-section"
      aria-labelledby="trending-heading"
      className="w-full bg-white py-14 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {/* Header + count */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <h2
            id="trending-heading"
            className="text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.02] tracking-[-0.025em] text-[#111111]"
          >
            <span className="font-light">Trending </span>
            <span className="font-semibold">Now</span>
          </h2>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B]">
            {String(filteredProducts.length).padStart(2, '0')} Pieces
          </p>
        </div>

        {/* Text filter tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-8 sm:mb-10 border-b border-[#E5E5E5] flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar"
        >
          {TRENDING_TABS.map((tab) => {
            const isActive = tab === activeTrendingTab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTrendingTab(tab)}
                className={cx(
                  'relative pb-3 pt-1 text-[12px] sm:text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  isActive
                    ? 'text-[#111111] font-semibold'
                    : 'text-[#6B6B6B] font-light hover:text-[#111111]'
                )}
              >
                {tab}
                <span
                  aria-hidden="true"
                  className={cx(
                    'absolute inset-x-0 bottom-0 h-[2px] transition-colors',
                    isActive ? 'bg-[#C8462B]' : 'bg-transparent'
                  )}
                />
              </button>
            )
          })}
        </div>

        {/* Product grid: 2 columns mobile, 5 columns desktop */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-8 sm:gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 border border-[#E5E5E5] text-center">
            <p className="text-[14px] text-[#6B6B6B] font-light">
              No pieces found in {activeTrendingTab}.
            </p>
            <button
              type="button"
              onClick={() => setActiveTrendingTab('All')}
              className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[#111111] border-b border-[#111111] pb-1 cursor-pointer"
            >
              Show all
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
