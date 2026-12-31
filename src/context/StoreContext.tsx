import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { readStorage, writeStorage } from '../lib/storage'
import type { BagItem, Product, TrendingTab } from '../types'

const BAG_STORAGE_KEY = 'sample_bag_v1'
const WISHLIST_STORAGE_KEY = 'sample_wishlist_v1'

export type Route =
  | { view: 'home' }
  | { view: 'product'; slug: string }
  | { view: 'wishlist' }
  | { view: 'category'; slug: string }

function parseHashRoute(): Route {
  if (typeof window === 'undefined') return { view: 'home' }
  const raw = window.location.hash.replace(/^#/, '')
  if (raw.startsWith('/product/')) {
    const slug = raw.replace('/product/', '').split('?')[0]
    if (slug) return { view: 'product', slug }
  }
  if (raw.startsWith('/category/')) {
    const slug = raw.replace('/category/', '').split('?')[0]
    if (slug) return { view: 'category', slug }
  }
  if (raw === '/wishlist') {
    return { view: 'wishlist' }
  }
  return { view: 'home' }
}

type AddToBagInput = {
  product: Product
  colorIndex?: number
  size?: string
  openDrawer?: boolean
}

type StoreContextValue = {
  route: Route
  navigate: (hash: string) => void
  bag: BagItem[]
  bagCount: number
  bagSubtotal: number
  addToBag: (input: AddToBagInput) => void
  updateBagQty: (key: string, delta: number) => void
  removeFromBag: (key: string) => void
  wishlistIds: string[]
  toggleWishlist: (productId: string) => void
  isWishlisted: (productId: string) => boolean
  activeTrendingTab: TrendingTab
  setActiveTrendingTab: (tab: TrendingTab) => void
  isBagOpen: boolean
  setBagOpen: (open: boolean) => void
  isMenuOpen: boolean
  setMenuOpen: (open: boolean) => void
  isSearchOpen: boolean
  setSearchOpen: (open: boolean) => void
  isAccountOpen: boolean
  setAccountOpen: (open: boolean) => void
  toastMessage: string | null
  showToast: (msg: string) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<Route>(parseHashRoute)
  const [bag, setBag] = useState<BagItem[]>(() =>
    readStorage<BagItem[]>(BAG_STORAGE_KEY, [])
  )
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  )
  const [activeTrendingTab, setActiveTrendingTab] = useState<TrendingTab>('All')
  const [isBagOpen, setBagOpen] = useState(false)
  const [isMenuOpen, setMenuOpen] = useState(false)
  const [isSearchOpen, setSearchOpen] = useState(false)
  const [isAccountOpen, setAccountOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  useEffect(() => {
    writeStorage(BAG_STORAGE_KEY, bag)
  }, [bag])

  useEffect(() => {
    writeStorage(WISHLIST_STORAGE_KEY, wishlistIds)
  }, [wishlistIds])

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute()
      setRoute(next)
      setMenuOpen(false)
      setSearchOpen(false)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Lock background scroll whenever a drawer/overlay is open
  useEffect(() => {
    const locked = isBagOpen || isMenuOpen || isSearchOpen || isAccountOpen
    if (locked) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isBagOpen, isMenuOpen, isSearchOpen, isAccountOpen])

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg)
  }, [])

  useEffect(() => {
    if (!toastMessage) return
    const t = window.setTimeout(() => setToastMessage(null), 2600)
    return () => window.clearTimeout(t)
  }, [toastMessage])

  const navigate = useCallback((hash: string) => {
    if (hash.startsWith('#trending-section')) {
      window.location.hash = '#/'
      setRoute({ view: 'home' })
      setMenuOpen(false)
      setSearchOpen(false)
      window.setTimeout(() => {
        document.getElementById('trending-section')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 60)
      return
    }
    const normalized = hash.startsWith('#') ? hash : `#${hash}`
    if (window.location.hash === normalized) {
      setRoute(parseHashRoute())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.location.hash = normalized
    }
    setMenuOpen(false)
    setSearchOpen(false)
  }, [])

  const addToBag = useCallback(
    ({ product, colorIndex = 0, size, openDrawer = false }: AddToBagInput) => {
      const color = product.colors[colorIndex] ?? product.colors[0]
      const chosenSize = size ?? product.sizes[1] ?? product.sizes[0] ?? 'OS'
      const key = `${product.id}__${color.name}__${chosenSize}`
      const image = color.image || product.gallery[0]?.src || ''

      setBag((prev) => {
        const existing = prev.find((item) => item.key === key)
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          )
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            sku: product.sku,
            price: product.price,
            colorName: color.name,
            colorHex: color.hex,
            isDark: color.isDark,
            size: chosenSize,
            quantity: 1,
            image,
          },
        ]
      })

      if (openDrawer) {
        setBagOpen(true)
      } else {
        showToast(`Added to bag — ${product.name} (${chosenSize})`)
      }
    },
    [showToast]
  )

  const updateBagQty = useCallback((key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }, [])

  const removeFromBag = useCallback(
    (key: string) => {
      setBag((prev) => prev.filter((item) => item.key !== key))
      showToast('Removed from bag')
    },
    [showToast]
  )

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId)
        showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist')
        return exists ? prev.filter((id) => id !== productId) : [productId, ...prev]
      })
    },
    [showToast]
  )

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  )

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag]
  )

  const bagSubtotal = useMemo(
    () => bag.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [bag]
  )

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      bag,
      bagCount,
      bagSubtotal,
      addToBag,
      updateBagQty,
      removeFromBag,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      activeTrendingTab,
      setActiveTrendingTab,
      isBagOpen,
      setBagOpen,
      isMenuOpen,
      setMenuOpen,
      isSearchOpen,
      setSearchOpen,
      isAccountOpen,
      setAccountOpen,
      toastMessage,
      showToast,
    }),
    [
      route,
      navigate,
      bag,
      bagCount,
      bagSubtotal,
      addToBag,
      updateBagQty,
      removeFromBag,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      activeTrendingTab,
      isBagOpen,
      isMenuOpen,
      isSearchOpen,
      isAccountOpen,
      toastMessage,
      showToast,
    ]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
