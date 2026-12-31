import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { BRAND_NAME } from '../data/products'

export function Header() {
  const {
    navigate,
    bagCount,
    wishlistIds,
    setBagOpen,
    setMenuOpen,
    setSearchOpen,
    setAccountOpen,
    route,
  } = useStore()

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E5E5E5]">
      <div className="relative w-full h-14 sm:h-16 px-1.5 sm:px-4 lg:px-6 flex items-center justify-between">
        {/* Left: Menu Icon */}
        <div className="flex items-center justify-start z-10">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="h-9 w-9 sm:h-11 sm:w-11 inline-flex items-center justify-center text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
          >
            <Menu className="h-[19px] w-[19px]" strokeWidth={1.4} />
          </button>
        </div>

        {/* Centre: Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault()
            navigate('#/')
          }}
          aria-label="Sample Home"
          className="absolute left-1/2 -translate-x-1/2 text-[13px] sm:text-[17px] font-semibold tracking-[0.2em] sm:tracking-[0.26em] uppercase text-[#111111] hover:opacity-75 transition-opacity whitespace-nowrap px-1"
        >
          {BRAND_NAME}
        </a>

        {/* Right: Search, Bag, Wishlist, Account */}
        <div className="flex items-center justify-end gap-0 sm:gap-1 z-10">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="h-8 w-8 sm:h-11 sm:w-11 inline-flex items-center justify-center text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
          >
            <Search className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]" strokeWidth={1.4} />
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="relative h-8 w-8 sm:h-11 sm:w-11 inline-flex items-center justify-center text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]" strokeWidth={1.4} />
            {bagCount > 0 ? (
              <span
                aria-hidden="true"
                className="absolute top-0.5 right-0 sm:top-1.5 sm:right-1 min-w-[14px] h-[14px] sm:min-w-[15px] sm:h-[15px] px-0.5 bg-[#C8462B] text-white text-[9px] font-medium leading-none inline-flex items-center justify-center"
              >
                {bagCount > 99 ? '99+' : bagCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => navigate('#/wishlist')}
            aria-label={`Open wishlist (${wishlistIds.length} saved)`}
            className={`relative h-8 w-8 sm:h-11 sm:w-11 inline-flex items-center justify-center transition-colors cursor-pointer ${
              route.view === 'wishlist'
                ? 'text-[#C8462B]'
                : 'text-[#111111] hover:text-[#C8462B]'
            }`}
          >
            <Heart
              className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]"
              strokeWidth={1.4}
              fill={route.view === 'wishlist' ? 'currentColor' : 'none'}
            />
            {wishlistIds.length > 0 ? (
              <span
                aria-hidden="true"
                className="absolute top-0.5 right-0 sm:top-1.5 sm:right-1 min-w-[14px] h-[14px] sm:min-w-[15px] sm:h-[15px] px-0.5 bg-[#111111] text-white text-[9px] font-medium leading-none inline-flex items-center justify-center"
              >
                {wishlistIds.length}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            aria-label="Account"
            className="h-8 w-8 sm:h-11 sm:w-11 inline-flex items-center justify-center text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
          >
            <User className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]" strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </header>
  )
}
