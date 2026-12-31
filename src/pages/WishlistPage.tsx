import { useMemo } from 'react'
import { ArrowLeft, Plus, X } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../lib/format'
import { PhotoFrame } from '../components/PhotoFrame'

export function WishlistPage() {
  const { wishlistIds, toggleWishlist, addToBag, navigate } = useStore()

  const items = useMemo(
    () =>
      wishlistIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [wishlistIds]
  )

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
        <div className="flex items-end justify-between gap-4 mb-10 pb-6 border-b border-[#E5E5E5]">
          <h1 className="text-[32px] sm:text-[44px] leading-none tracking-[-0.03em] text-[#111111]">
            <span className="font-light">Saved </span>
            <span className="font-semibold">Wishlist</span>
          </h1>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B]">
            {String(items.length).padStart(2, '0')} Saved
          </span>
        </div>

        {items.length === 0 ? (
          <div className="py-20 border border-[#E5E5E5] text-center flex flex-col items-center">
            <p className="text-[16px] font-light text-[#111111]">
              Nothing saved yet.
            </p>
            <p className="mt-2 text-[13px] font-light text-[#6B6B6B] max-w-[34ch]">
              Tap the heart icon on any piece to keep it here for later.
            </p>
            <button
              type="button"
              onClick={() => navigate('#trending-section')}
              className="mt-6 px-6 py-3 bg-[#111111] text-white text-[11px] uppercase tracking-[0.16em] hover:bg-[#C8462B] transition-colors cursor-pointer"
            >
              Browse collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-10">
            {items.map((product) => {
              const color = product.colors[0]
              return (
                <article key={product.id} className="group flex flex-col">
                  <div className="relative aspect-[2/3] w-full overflow-hidden">
                    <button
                      type="button"
                      onClick={() => navigate(`#/product/${product.slug}`)}
                      className="block w-full h-full cursor-pointer"
                    >
                      <PhotoFrame
                        src={color.image || product.gallery[0]?.src}
                        alt={product.gallery[0]?.alt || product.name}
                        bgHex={color.hex}
                        isDark={color.isDark}
                        code={product.sku}
                        tag="2:3"
                        label={product.gallery[0]?.label ?? 'FRONT'}
                        note={color.name}
                        objectPosition={product.gallery[0]?.objectPosition}
                        showFooterMeta={false}
                        metaLeftOnly
                        loading="lazy"
                        imgClassName="group-hover:scale-[1.03]"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="absolute top-2.5 right-2.5 h-8 w-8 bg-white border border-[#E5E5E5] text-[#111111] inline-flex items-center justify-center hover:border-[#C8462B] hover:text-[#C8462B] transition-colors cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="pt-3 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <button
                        type="button"
                        onClick={() => navigate(`#/product/${product.slug}`)}
                        className="text-left text-[13.5px] font-medium text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className="mt-1 text-[13px] font-normal text-[#111111] tabular-nums">
                        {formatINR(product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addToBag({ product, colorIndex: 0, openDrawer: true })
                      }
                      className="mt-2 h-9 w-full border border-[#111111] text-[11px] uppercase tracking-[0.14em] text-[#111111] inline-flex items-center justify-center gap-1.5 hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Move to bag
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
