import { useStore } from '../context/StoreContext'

export function Toast() {
  const { toastMessage } = useStore()

  if (!toastMessage) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#111111] text-white px-5 py-3 text-[12px] tracking-[0.04em] border-l-2 border-[#C8462B] whitespace-nowrap max-w-[92vw] truncate"
    >
      {toastMessage}
    </div>
  )
}
