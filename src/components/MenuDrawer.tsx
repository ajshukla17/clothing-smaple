import { useEffect } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { BRAND_NAME, CATEGORY_TILES, TRENDING_TABS } from '../data/products'
import { useStore } from '../context/StoreContext'

export function MenuDrawer() {
  const {
    isMenuOpen,
    setMenuOpen,
    navigate,
    setActiveTrendingTab,
    setBagOpen,
    setAccountOpen,
    wishlistIds,
    bagCount,
  } = useStore()

  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isMenuOpen, setMenuOpen])

  if (!isMenuOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={() => setMenuOpen(false)}
        className="fixed inset-0 z-0 bg-black/40 cursor-pointer"
      />

      <nav className="relative z-10 w-full max-w-[380px] h-full bg-white border-r border-[#E5E5E5] flex flex-col">
        <div className="h-14 sm:h-16 px-5 border-b border-[#E5E5E5] flex items-center justify-between">
          <span className="text-[14px] font-semibold tracking-[0.26em] uppercase text-[#111111]">
            {BRAND_NAME}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="h-9 w-9 inline-flex items-center justify-center text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.4} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-8">
          {/* Primary Home */}
          <div className="pb-6 border-b border-[#E5E5E5]">
            <button
              type="button"
              onClick={() => navigate('#/')}
              className="text-[22px] tracking-[-0.02em] text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
            >
              <span className="font-light">Store </span>
              <span className="font-semibold">Home</span>
            </button>
          </div>

          {/* Shop by Category */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B] mb-4">
              Shop by Category
            </p>
            <ul className="space-y-3">
              {CATEGORY_TILES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => navigate(`#/category/${cat.slug}`)}
                    className="w-full flex items-center justify-between text-[18px] font-light text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
                  >
                    <span>{cat.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#9A9A9A]" strokeWidth={1.3} />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Trending Filters */}
          <div className="pt-6 border-t border-[#E5E5E5]">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B] mb-4">
              Trending Edits
            </p>
            <div className="flex flex-wrap gap-2">
              {TRENDING_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveTrendingTab(tab)
                    navigate('#trending-section')
                  }}
                  className="px-3 py-1.5 border border-[#E5E5E5] text-[12px] font-light text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Utility footer */}
        <div className="p-5 border-t border-[#E5E5E5] grid grid-cols-3 gap-2 text-[11px] uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              setBagOpen(true)
            }}
            className="py-2.5 border border-[#E5E5E5] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            Bag ({bagCount})
          </button>
          <button
            type="button"
            onClick={() => navigate('#/wishlist')}
            className="py-2.5 border border-[#E5E5E5] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            Saved ({wishlistIds.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              setAccountOpen(true)
            }}
            className="py-2.5 border border-[#E5E5E5] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            Account
          </button>
        </div>
      </nav>
    </div>
  )
}
