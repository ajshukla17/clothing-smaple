import { BRAND_NAME, CATEGORY_TILES } from '../data/products'
import { useStore } from '../context/StoreContext'

export function Footer() {
  const { navigate, setBagOpen, setSearchOpen, setAccountOpen } = useStore()

  return (
    <footer className="w-full bg-white border-t border-[#E5E5E5] mt-10">
      <div className="w-full px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
        {/* Brand column */}
        <div className="col-span-2 md:col-span-1 flex flex-col justify-between gap-4">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault()
              navigate('#/')
            }}
            className="text-[15px] font-semibold tracking-[0.26em] uppercase text-[#111111]"
          >
            {BRAND_NAME}
          </a>
          <p className="text-[12px] font-light text-[#6B6B6B] leading-relaxed max-w-[26ch]">
            Minimal menswear. Easy fits. Built from heavyweight natural fabrics.
          </p>
        </div>

        {/* Shop links */}
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-4">
            Categories
          </h3>
          <ul className="space-y-2.5">
            {CATEGORY_TILES.map((cat) => (
              <li key={cat.slug}>
                <button
                  type="button"
                  onClick={() => navigate(`#/category/${cat.slug}`)}
                  className="text-[13px] font-light text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Store actions */}
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-4">
            Store
          </h3>
          <ul className="space-y-2.5">
            <li>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="text-[13px] font-light text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
              >
                Search
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="text-[13px] font-light text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
              >
                Shopping Bag
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('#/wishlist')}
                className="text-[13px] font-light text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
              >
                Wishlist
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                className="text-[13px] font-light text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
              >
                Account
              </button>
            </li>
          </ul>
        </div>

        {/* Info column */}
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-4">
            Information
          </h3>
          <p className="text-[13px] font-light text-[#6B6B6B] leading-relaxed">
            studio@sample-store.example
          </p>
          <p className="mt-2 text-[12px] font-light text-[#6B6B6B] leading-relaxed">
            India · Prices in INR (₹)
          </p>
        </div>
      </div>

      {/* Bottom baseline */}
      <div className="w-full px-4 sm:px-6 lg:px-10 py-5 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-light text-[#6B6B6B]">
        <span>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</span>
        <span>Editorial preview — checkout and accounts coming soon.</span>
      </div>
    </footer>
  )
}
