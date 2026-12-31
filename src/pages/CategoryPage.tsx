import { useMemo } from 'react'
import { ArrowLeft } from 'lucide-react'
import { CATEGORY_TILES, getCategoryBySlug, PRODUCTS } from '../data/products'
import { useStore } from '../context/StoreContext'
import { ProductCard } from '../components/ProductCard'

export function CategoryPage({ slug }: { slug: string }) {
  const { navigate } = useStore()
  const category = useMemo(() => getCategoryBySlug(slug), [slug])

  const products = useMemo(() => {
    if (!category) return []
    return PRODUCTS.filter((p) => p.shopCategories.includes(category.name))
  }, [category])

  if (!category) {
    return (
      <main className="w-full px-4 sm:px-6 lg:px-10 py-24 text-center">
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B]">
          Not found
        </p>
        <h1 className="mt-3 text-[28px] font-light text-[#111111]">
          Category not found.
        </h1>
        <button
          type="button"
          onClick={() => navigate('#/')}
          className="mt-6 px-6 py-3 bg-[#111111] text-white text-[11px] uppercase tracking-[0.16em] hover:bg-[#C8462B] transition-colors cursor-pointer"
        >
          Back to store
        </button>
      </main>
    )
  }

  return (
    <main className="w-full bg-white min-h-[70svh]">
      <div className="w-full px-4 sm:px-6 lg:px-10 py-4 border-b border-[#E5E5E5]">
        <button
          type="button"
          onClick={() => navigate('#/')}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B] hover:text-[#111111] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          Back to store
        </button>
      </div>

      <section className="w-full px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#E5E5E5]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-2">
              Shop by Category
            </p>
            <h1 className="text-[32px] sm:text-[44px] leading-none tracking-[-0.03em] text-[#111111]">
              <span className="font-semibold">{category.name}</span>
            </h1>
          </div>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B]">
            {String(products.length).padStart(2, '0')} Pieces
          </span>
        </div>

        {/* Switch between the 5 Shop by Category collections */}
        <div className="mb-10 flex items-center gap-5 overflow-x-auto no-scrollbar border-b border-[#E5E5E5]">
          {CATEGORY_TILES.map((tile) => {
            const isActive = tile.slug === category.slug
            return (
              <button
                key={tile.slug}
                type="button"
                onClick={() => navigate(`#/category/${tile.slug}`)}
                className={`relative pb-3 text-[12px] sm:text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#111111] font-semibold'
                    : 'text-[#6B6B6B] font-light hover:text-[#111111]'
                }`}
              >
                {tile.name}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${
                    isActive ? 'bg-[#C8462B]' : 'bg-transparent'
                  }`}
                />
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}
