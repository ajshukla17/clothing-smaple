import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ChevronDown, Heart } from 'lucide-react'
import { getProductBySlug, PRODUCTS } from '../data/products'
import { useStore } from '../context/StoreContext'
import { cx, formatINR } from '../lib/format'
import { PhotoFrame } from '../components/PhotoFrame'
import { ProductCard } from '../components/ProductCard'

type AccordionKey = 'fabric' | 'fit' | 'shipping'

export function ProductPage({ slug }: { slug: string }) {
  const { navigate, addToBag, isWishlisted, toggleWishlist } = useStore()
  const product = useMemo(() => getProductBySlug(slug), [slug])

  const [selectedColorIdx, setSelectedColorIdx] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const [openAccordion, setOpenAccordion] = useState<AccordionKey | null>('fabric')
  const [sizeError, setSizeError] = useState(false)

  useEffect(() => {
    setSelectedColorIdx(0)
    setSelectedSize(product?.sizes[1] ?? product?.sizes[0] ?? '')
    setActivePhotoIdx(0)
    setOpenAccordion('fabric')
    setSizeError(false)
  }, [slug, product])

  const related = useMemo(() => {
    if (!product) return []
    const sameCategory = PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.trendingCategory === product.trendingCategory ||
          p.shopCategories.some((c) => product.shopCategories.includes(c)))
    )
    const fallback = PRODUCTS.filter(
      (p) => p.id !== product.id && !sameCategory.some((s) => s.id === p.id)
    )
    return [...sameCategory, ...fallback].slice(0, 5)
  }, [product])

  if (!product) {
    return (
      <main className="w-full px-4 sm:px-6 lg:px-10 py-24 text-center">
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B]">
          Not found
        </p>
        <h1 className="mt-3 text-[28px] font-light text-[#111111]">
          This piece is unavailable.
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

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0]
  const activePhoto = product.gallery[activePhotoIdx] ?? product.gallery[0]
  const activeImageSrc =
    activePhotoIdx === 0 && activeColor.image ? activeColor.image : activePhoto?.src
  const wishlisted = isWishlisted(product.id)

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true)
      return
    }
    setSizeError(false)
    addToBag({
      product,
      colorIndex: selectedColorIdx,
      size: selectedSize,
      openDrawer: true,
    })
  }

  const accordionItems: Array<{
    key: AccordionKey
    title: string
    lines: string[]
  }> = [
    { key: 'fabric', title: 'Fabric & Care', lines: product.details.fabricAndCare },
    { key: 'fit', title: 'Fit & Sizing', lines: product.details.fitAndSizing },
    {
      key: 'shipping',
      title: 'Shipping & Returns',
      lines: product.details.shippingAndReturns,
    },
  ]

  return (
    <main className="w-full bg-white">
      {/* Top breadcrumb bar */}
      <div className="w-full px-4 sm:px-6 lg:px-10 py-4 border-b border-[#E5E5E5] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('#/')}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B] hover:text-[#111111] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          Back
        </button>
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B6B]">
          {product.sku}
        </span>
      </div>

      {/* Main PDP grid */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Photo Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar sm:w-[88px] lg:w-[96px] shrink-0">
            {product.gallery.map((slot, idx) => {
              const isActive = idx === activePhotoIdx
              const thumbSrc = idx === 0 && activeColor.image ? activeColor.image : slot.src
              return (
                <button
                  key={slot.label}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  aria-label={`Show ${slot.label.toLowerCase()} photo`}
                  aria-pressed={isActive}
                  className={cx(
                    'w-[68px] sm:w-full aspect-[2/3] shrink-0 border transition-colors overflow-hidden cursor-pointer',
                    isActive ? 'border-[#111111]' : 'border-[#E5E5E5] hover:border-[#9A9A9A]'
                  )}
                >
                  <PhotoFrame
                    src={thumbSrc}
                    alt={slot.alt}
                    bgHex={activeColor.hex}
                    isDark={activeColor.isDark}
                    label={slot.label}
                    objectPosition={slot.objectPosition}
                    loading="lazy"
                    compact
                  />
                </button>
              )
            })}
          </div>

          {/* Primary photo */}
          <div className="flex-1 aspect-[2/3] max-h-[82svh] overflow-hidden bg-[#F4F4F2]">
            <PhotoFrame
              src={activeImageSrc}
              alt={activePhoto?.alt ?? product.name}
              bgHex={activeColor.hex}
              isDark={activeColor.isDark}
              code={product.sku}
              tag={`${activePhotoIdx + 1} / ${product.gallery.length}`}
              label={`${activePhoto?.label ?? 'FRONT'} — ${activeColor.name}`}
              note="Replace in src/data/products.ts — 1200 × 1800 (2:3)"
              objectPosition={activePhoto?.objectPosition}
              loading="eager"
            />
          </div>
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-7">
          <div className="space-y-2.5 pb-6 border-b border-[#E5E5E5]">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B]">
              {product.trendingCategory !== 'Other'
                ? product.trendingCategory
                : product.shopCategories[0] ?? 'Collection'}
            </p>
            <h1 className="text-[28px] sm:text-[34px] leading-[1.05] tracking-[-0.025em] font-medium text-[#111111]">
              {product.name}
            </h1>
            <p className="text-[18px] font-normal text-[#111111] tabular-nums pt-1">
              {formatINR(product.price)}
            </p>
            <p className="pt-2 text-[13.5px] font-light text-[#6B6B6B] leading-relaxed">
              {product.summary}
            </p>
          </div>

          {/* Colour selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em]">
              <span className="text-[#6B6B6B]">Colour</span>
              <span className="text-[#111111] font-medium">{activeColor.name}</span>
            </div>
            <div className="flex items-center gap-2.5">
              {product.colors.map((color, idx) => {
                const isSelected = idx === selectedColorIdx
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={color.name}
                    aria-pressed={isSelected}
                    className={cx(
                      'h-8 w-8 p-[2px] border transition-colors cursor-pointer',
                      isSelected ? 'border-[#111111]' : 'border-[#E5E5E5] hover:border-[#9A9A9A]'
                    )}
                  >
                    <span
                      className="block w-full h-full border border-black/15"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Size selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em]">
              <span className="text-[#6B6B6B]">Size</span>
              <span className="text-[#111111] font-medium">
                {selectedSize || 'Select'}
              </span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const isSelected = size === selectedSize
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size)
                      setSizeError(false)
                    }}
                    aria-pressed={isSelected}
                    className={cx(
                      'h-11 border text-[12px] tracking-[0.06em] transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-[#111111] text-white border-[#111111] font-medium'
                        : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#111111] font-normal'
                    )}
                  >
                    {size}
                  </button>
                )
              })}
            </div>
            {sizeError ? (
              <p role="alert" className="text-[12px] text-[#C8462B]">
                Please select a size to add this item to your bag.
              </p>
            ) : null}
          </div>

          {/* Add to bag + Wishlist */}
          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleAddToBag}
              className="flex-1 h-12 bg-[#111111] text-white text-[12px] uppercase tracking-[0.18em] font-medium hover:bg-[#C8462B] transition-colors cursor-pointer"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={wishlisted}
              className={cx(
                'h-12 w-12 border inline-flex items-center justify-center transition-colors cursor-pointer shrink-0',
                wishlisted
                  ? 'border-[#C8462B] text-[#C8462B]'
                  : 'border-[#E5E5E5] text-[#111111] hover:border-[#111111]'
              )}
            >
              <Heart
                className="h-[18px] w-[18px]"
                strokeWidth={1.5}
                fill={wishlisted ? 'currentColor' : 'none'}
              />
            </button>
          </div>

          {/* Details accordion */}
          <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5] pt-2">
            {accordionItems.map((item) => {
              const isOpen = openAccordion === item.key
              return (
                <div key={item.key}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAccordion(isOpen ? null : item.key)}
                    className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-[12px] uppercase tracking-[0.14em] font-medium text-[#111111]">
                      {item.title}
                    </span>
                    <ChevronDown
                      className={cx(
                        'h-4 w-4 text-[#6B6B6B] transition-transform duration-200',
                        isOpen && 'rotate-180'
                      )}
                      strokeWidth={1.4}
                    />
                  </button>
                  {isOpen ? (
                    <ul className="pb-4 space-y-1.5 text-[13px] font-light text-[#6B6B6B] leading-relaxed">
                      {item.lines.map((line) => (
                        <li key={line}>— {line}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Related pieces */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-14 sm:py-20 border-t border-[#E5E5E5]">
        <h2 className="text-[24px] sm:text-[30px] leading-tight tracking-[-0.02em] text-[#111111] mb-8">
          <span className="font-light">You may also </span>
          <span className="font-semibold">like</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-8">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  )
}
