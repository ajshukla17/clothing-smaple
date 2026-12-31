import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export function AccountDrawer() {
  const { isAccountOpen, setAccountOpen, wishlistIds, navigate } = useStore()

  useEffect(() => {
    if (!isAccountOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAccountOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isAccountOpen, setAccountOpen])

  if (!isAccountOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Account"
    >
      <button
        type="button"
        aria-label="Close account panel"
        onClick={() => setAccountOpen(false)}
        className="fixed inset-0 z-0 bg-black/40 cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-[380px] h-full bg-white border-l border-[#E5E5E5] flex flex-col">
        <div className="h-14 sm:h-16 px-5 border-b border-[#E5E5E5] flex items-center justify-between">
          <h2 className="text-[14px] uppercase tracking-[0.14em] text-[#111111]">
            <span className="font-light">Your </span>
            <span className="font-semibold">Account</span>
          </h2>
          <button
            type="button"
            onClick={() => setAccountOpen(false)}
            aria-label="Close account"
            className="h-9 w-9 inline-flex items-center justify-center text-[#111111] hover:text-[#C8462B] transition-colors cursor-pointer"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.4} />
          </button>
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between">
          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8462B]">
              Coming soon
            </p>
            <h3 className="text-[24px] leading-tight tracking-[-0.02em] text-[#111111]">
              <span className="font-light">Member sign-in </span>
              <span className="font-semibold">is paused</span>
            </h3>
            <p className="text-[13px] font-light text-[#6B6B6B] leading-relaxed">
              This preview stores your bag and wishlist directly in this browser. Login, order history, and online checkout are not enabled yet.
            </p>
          </div>

          <div className="pt-6 border-t border-[#E5E5E5] space-y-3">
            <button
              type="button"
              onClick={() => {
                setAccountOpen(false)
                navigate('#/wishlist')
              }}
              className="w-full h-11 border border-[#111111] text-[11px] uppercase tracking-[0.16em] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              View Wishlist ({wishlistIds.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
