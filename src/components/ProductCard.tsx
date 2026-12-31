import { useState } from 'react'
import { Heart, Plus } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { cx, formatINR } from '../lib/format'
import type { Product } from '../types'
import { PhotoFrame } from './PhotoFrame'

type ProductCardProps = {
  product: Product
  onAfterNavigate?: () => void
}

export function ProductCard({ product, onAfterNavigate }: ProductCardProps) {
  const { navigate, isWishlisted, toggleWishlist, addToBag } = useStore()
  const [selectedColorIdx, setSelectedColorIdx] = useState(0)

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0]
  const activeImage = activeColor?.image || product.gallery[0]?.src || ''
  const wishlisted = isWishlisted(product.id)

  const handleOpenProduct = () => {
    navigate(`#/product/${product.slug}`)
    onAfterNavigate?.()
  }

  return (
    <article className="group flex flex-col">
      {/* Tall 2:3 photo frame with sharp wishlist + quick add controls */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#F4F4F2]">
        <button
          type="button"
          onClick={handleOpenProduct}
          aria-label={`View ${product.name}`}
          className="block w-full h-full text-left cursor-pointer"
        >
          <PhotoFrame
            src={activeImage}
            alt={product.gallery[0]?.alt || `${product.name} in ${activeColor.name}`}
            bgHex={activeColor.hex}
            isDark={activeColor.isDark}
            code={product.sku}
            tag="2:3"
            label={product.gallery[0]?.label ?? 'FRONT'}
            note={activeColor.name}
            objectPosition={product.gallery[0]?.objectPosition}
            showFooterMeta={false}
            metaLeftOnly
            loading="lazy"
            imgClassName="group-hover:scale-[1.03]"
          />
        </button>

        {/* Wishlist heart — top right */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={cx(
            'absolute top-2.5 right-2.5 h-8 w-8 bg-white border border-[#E5E5E5] inline-flex items-center justify-center transition-colors cursor-pointer',
            wishlisted
              ? 'text-[#C8462B] border-[#C8462B]'
              : 'text-[#111111] hover:border-[#111111]'
          )}
        >
          <Heart
            className="h-3.5 w-3.5"
            strokeWidth={1.5}
            fill={wishlisted ? 'currentColor' : 'none'}
          />
        </button>

        {/* Quick add "+" — bottom right */}
        <button
          type="button"
          onClick={() =>
            addToBag({
              product,
              colorIndex: selectedColorIdx,
            })
          }
          aria-label={`Quick add ${product.name} (${activeColor.name}) to bag`}
          title={`Quick add (${activeColor.name})`}
          className="absolute bottom-2.5 right-2.5 h-8 w-8 bg-white text-[#111111] border border-[#111111] inline-flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Product meta */}
      <div className="pt-3 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={handleOpenProduct}
            className="text-left text-[13px] sm:text-[13.5px] font-medium leading-snug text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </div>

        <p className="text-[13px] font-normal text-[#111111] tabular-nums">
          {formatINR(product.price)}
        </p>

        {/* Colour swatches */}
        <div className="pt-1 flex items-center gap-1.5" role="group" aria-label={`Colours for ${product.name}`}>
          {product.colors.map((color, idx) => {
            const isSelected = idx === selectedColorIdx
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                aria-label={`${color.name}${isSelected ? ' (selected)' : ''}`}
                aria-pressed={isSelected}
                title={color.name}
                className={cx(
                  'h-3.5 w-3.5 p-[1.5px] border transition-colors cursor-pointer',
                  isSelected ? 'border-[#111111]' : 'border-transparent hover:border-[#9A9A9A]'
                )}
              >
                <span
                  className="block w-full h-full border border-black/15"
                  style={{ backgroundColor: color.hex }}
                />
              </button>
            )
          })}
          <span className="ml-1 text-[10px] font-light text-[#6B6B6B] truncate">
            {activeColor.name}
          </span>
        </div>
      </div>
    </article>
  )
}
