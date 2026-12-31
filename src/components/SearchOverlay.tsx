import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { PRODUCTS, TRENDING_TABS } from '../data/products'
import { useStore } from '../context/StoreContext'
import { ProductCard } from './ProductCard'

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, setActiveTrendingTab, navigate } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isSearchOpen) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [isSearchOpen, setSearchOpen])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS.slice(0, 5)
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.sku,
        p.trendingCategory,
        ...p.shopCategories,
        ...p.colors.map((c) => c.name),
        ...p.tags,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query])

  if (!isSearchOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search store"
    >
      <button
        type="button"
        aria-label="Close search"
        onClick={() => setSearchOpen(false)}
        className="fixed inset-0 z-0 bg-black/40 cursor-pointer"
      />

      <div className="relative z-10 w-full max-h-[90svh] bg-white border-b border-[#E5E5E5] flex flex-col">
        {/* Search input bar */}
        <div className="h-16 sm:h-20 px-4 sm:px-6 lg:px-10 border-b border-[#E5E5E5] flex items-center gap-3">
          <Search className="h-[18px] w-[18px] text-[#6B6B6B] shrink-0" strokeWidth={1.4} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jackets, tees, black, wool, plus size..."
            aria-label="Search products"
            className="w-full h-full bg-transparent text-[16px] sm:text-[18px] font-light text-[#111111] placeholder:text-[#9A9A9A] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B] hover:text-[#111111] px-2 cursor-pointer shrink-0"
            >
              Clear
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search overlay"
            className="h-10 w-10 inline-flex items-center justify-center text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" strokeWidth={1.4} />
          </button>
        </div>

        {/* Results body */}
        <div className="overflow-y-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-6">
          {/* Quick filter tags */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] mr-1 shrink-0">
              Quick:
            </span>
            {TRENDING_TABS.filter((t) => t !== 'All').map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setQuery(tab)}
                className="px-3 py-1 border border-[#E5E5E5] text-[11px] font-light text-[#111111] hover:border-[#111111] transition-colors shrink-0 cursor-pointer"
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B]">
            <span>
              {query.trim()
                ? `${results.length} Result${results.length === 1 ? '' : 's'} for "${query.trim()}"`
                : 'Featured Pieces'}
            </span>
            {query.trim() ? null : (
              <button
                type="button"
                onClick={() => {
                  setActiveTrendingTab('All')
                  setSearchOpen(false)
                  navigate('#trending-section')
                }}
                className="text-[#111111] border-b border-[#111111] pb-0.5 cursor-pointer"
              >
                View all
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-3 sm:gap-x-4 gap-y-8">
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAfterNavigate={() => setSearchOpen(false)}
                />
              ))}
            </div>
          ) : (
            <div className="py-14 border border-[#E5E5E5] text-center">
              <p className="text-[15px] font-light text-[#111111]">
                No matches found for &ldquo;{query.trim()}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[#111111] border-b border-[#111111] pb-1 cursor-pointer"
              >
                Reset search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
