export type ShopCategory =
  | 'Sweaters'
  | 'Jackets'
  | 'Polos'
  | 'Plus Size'
  | 'Footwear'

export type TrendingTab =
  | 'All'
  | 'Shirts'
  | 'T-Shirts'
  | 'Jackets'
  | 'Shoes'
  | 'Hoodies'
  | 'Jeans'
  | 'Trousers'

export type ProductColor = {
  name: string
  hex: string
  /** Optional photo path for this swatch when uploaded (e.g. "/images/bs-jk-01-black.jpg") */
  image?: string
  /** Optional darker/lighter tone for legible placeholder text */
  isDark?: boolean
}

export type ProductPhotoSlot = {
  label: string
  /** Leave empty ("") to show the labelled placeholder frame */
  src: string
  alt: string
  /** Optional CSS object-position focal point (e.g. "50% 15%") */
  objectPosition?: string
}

export type Product = {
  id: string
  slug: string
  sku: string
  name: string
  price: number
  /** Primary Trending filter tab this product belongs to (or "Other" if only shown in All + Shop by Category) */
  trendingCategory: Exclude<TrendingTab, 'All'> | 'Other'
  /** Shop by Category collections this product belongs to */
  shopCategories: ShopCategory[]
  colors: ProductColor[]
  sizes: string[]
  /** 2:3 portrait gallery frames. Leave `src` empty to display labelled placeholders */
  gallery: ProductPhotoSlot[]
  summary: string
  details: {
    fabricAndCare: string[]
    fitAndSizing: string[]
    shippingAndReturns: string[]
  }
  tags: string[]
}

export type HeroSlide = {
  id: string
  indexLabel: string
  eyebrow: string
  titleLight: string
  titleBold: string
  ctaLabel: string
  ctaHref: string
  /** Recommended: 1920x1080 landscape photo */
  image: string
  /** Optional mobile 3:4 portrait photo */
  mobileImage?: string
  /** CSS object-position focal point for desktop image */
  objectPosition?: string
  /** CSS object-position focal point for mobile 3:4 image */
  mobileObjectPosition?: string
  placeholderLabel: string
  placeholderNote: string
  bgHex: string
  isDark: boolean
}

export type CategoryTile = {
  name: ShopCategory
  slug: string
  /** Recommended: cut-out product photo on pure #FFFFFF */
  image: string
  placeholderCode: string
  placeholderHint: string
}

export type EditorialPhoto = {
  id: string
  code: string
  label: string
  ratioLabel: string
  /** Recommended: 2:3 or 3:4 portrait model photo */
  image: string
  bgHex: string
  isDark: boolean
  productSlug: string
}

export type BagItem = {
  key: string
  productId: string
  slug: string
  name: string
  sku: string
  price: number
  colorName: string
  colorHex: string
  isDark?: boolean
  size: string
  quantity: number
  image: string
}
