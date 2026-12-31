import { useEffect, useState } from 'react'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../lib/format'
import { PhotoFrame } from './PhotoFrame'

export function BagDrawer() {
  const {
    isBagOpen,
    setBagOpen,
    bag,
    bagCount,
    bagSubtotal,
    updateBagQty,
    removeFromBag,
    navigate,
  } = useStore()
  const [checkoutNotice, setCheckoutNotice] = useState(false)

  useEffect(() => {
    if (!isBagOpen) {
      setCheckoutNotice(false)
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBagOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isBagOpen, setBagOpen])

  if (!isBagOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Flat dark overlay */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={() => setBagOpen(false)}
        className="fixed inset-0 z-0 bg-black/40 cursor-pointer"
      />

      {/* Drawer panel */}
      <div className="relative z-10 w-full max-w-[420px] h-full bg-white border-l border-[#E5E5E5] flex flex-col">
        {/* Header */}
        <div className="h-14 sm:h-16 px-5 border-b border-[#E5E5E5] flex items-center justify-between">
          <h2 className="text-[14px] uppercase tracking-[0.14em] text-[#111111]">
            <span className="font-light">Your </span>
            <span className="font-semibold">Bag</span>
            <span className="ml-2 text-[#6B6B6B] font-light tabular-nums">
              ({bagCount})
            </span>
          </h2>
          <button
            type="button"
            onClick={() => setBagOpen(false)}
            aria-label="Close bag"
            className="h-9 w-9 inline-flex items-center justify-center text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.4} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 divide-y divide-[#E5E5E5]">
          {bag.length === 0 ? (
            <div className="py-20 text-center flex flex-col items-center">
              <p className="text-[15px] font-light text-[#111111]">
                Your bag is empty.
              </p>
              <p className="mt-2 text-[12px] font-light text-[#6B6B6B] max-w-[26ch]">
                Add pieces from the collection to keep them saved here.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBagOpen(false)
                  navigate('#trending-section')
                }}
                className="mt-6 px-6 py-3 bg-[#111111] text-white text-[11px] uppercase tracking-[0.16em] hover:bg-[#C8462B] transition-colors cursor-pointer"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            bag.map((item) => (
              <div key={item.key} className="py-5 flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setBagOpen(false)
                    navigate(`#/product/${item.slug}`)
                  }}
                  className="w-[76px] aspect-[2/3] shrink-0 overflow-hidden cursor-pointer"
                  aria-label={`View ${item.name}`}
                >
                  <PhotoFrame
                    src={item.image}
                    alt={`${item.name} in ${item.colorName}`}
                    bgHex={item.colorHex}
                    isDark={item.isDark}
                    code={item.sku}
                    label={item.size}
                    compact
                  />
                </button>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setBagOpen(false)
                          navigate(`#/product/${item.slug}`)
                        }}
                        className="text-left text-[13.5px] font-medium text-[#111111] hover:text-[#C8462B] transition-colors leading-snug cursor-pointer"
                      >
                        {item.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromBag(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#6B6B6B] hover:text-[#C8462B] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                      </button>
                    </div>
                    <p className="mt-1 text-[11.5px] font-light text-[#6B6B6B]">
                      {item.colorName} / Size {item.size}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    {/* Quantity stepper */}
                    <div className="inline-flex items-center border border-[#E5E5E5]">
                      <button
                        type="button"
                        onClick={() => updateBagQty(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="h-8 w-8 inline-flex items-center justify-center text-[#111111] hover:bg-[#F4F4F2] transition-colors cursor-pointer"
                      >
                        <Minus className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                      <span
                        aria-live="polite"
                        className="w-8 text-center text-[12px] font-medium tabular-nums"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateBagQty(item.key, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="h-8 w-8 inline-flex items-center justify-center text-[#111111] hover:bg-[#F4F4F2] transition-colors cursor-pointer"
                      >
                        <Plus className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                    </div>

                    <p className="text-[13px] font-medium text-[#111111] tabular-nums">
                      {formatINR(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer totals + checkout */}
        {bag.length > 0 ? (
          <div className="p-5 border-t border-[#E5E5E5] bg-white space-y-4">
            <div className="space-y-2 text-[13px]">
              <div className="flex items-center justify-between text-[#6B6B6B] font-light">
                <span>Shipping</span>
                <span>Calculated later</span>
              </div>
              <div className="flex items-center justify-between text-[#111111] font-semibold pt-2 border-t border-[#E5E5E5]">
                <span className="uppercase tracking-[0.12em] text-[12px]">
                  Total
                </span>
                <span className="tabular-nums text-[15px]">
                  {formatINR(bagSubtotal)}
                </span>
              </div>
            </div>

            {checkoutNotice ? (
              <div
                role="status"
                aria-live="polite"
                className="p-3.5 border border-[#C8462B] bg-white text-[12.5px] text-[#111111] flex items-center justify-between gap-2"
              >
                <span className="font-medium text-[#C8462B]">Coming soon</span>
                <span className="font-light text-[#6B6B6B] text-right">
                  Online checkout is not active yet.
                </span>
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => setCheckoutNotice(true)}
              className="w-full h-12 bg-[#111111] text-white text-[12px] uppercase tracking-[0.18em] font-medium hover:bg-[#C8462B] transition-colors cursor-pointer"
            >
              {checkoutNotice ? 'Coming soon' : 'Checkout'}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
