import type {
  CategoryTile,
  EditorialPhoto,
  HeroSlide,
  Product,
  TrendingTab,
} from '../types'

/**
 * SAMPLE — SINGLE SOURCE OF TRUTH
 * -------------------------------------------------------------------------
 * Edit names, prices (INR), colours, sizes, descriptions, and photo paths
 * right here. Put uploaded images in `public/images/` and point `image` /
 * `src` to `"/images/your-file.jpg"`. Leaving a path empty ("") renders a
 * clearly labelled placeholder frame at the exact target aspect ratio.
 */

export const BRAND_NAME = 'SAMPLE'

export const TRENDING_TABS: TrendingTab[] = [
  'All',
  'Shirts',
  'T-Shirts',
  'Jackets',
  'Shoes',
  'Hoodies',
  'Jeans',
  'Trousers',
]

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-01',
    indexLabel: '01 / 03',
    eyebrow: 'Collection 04',
    titleLight: 'Chunky',
    titleBold: 'Knitwear',
    ctaLabel: 'Shop Now',
    ctaHref: '#/category/sweaters',
    image: '/images/hero-01.webp',
    mobileImage: '/images/hero-01-mobile.webp',
    objectPosition: '64% 18%',
    mobileObjectPosition: '64% 16%',
    placeholderLabel: 'HERO BANNER 01',
    placeholderNote: 'Replace with full-bleed campaign photo — 1920 × 1080 (16:9)',
    bgHex: '#EAE9E4',
    isDark: false,
  },
  {
    id: 'hero-02',
    indexLabel: '02 / 03',
    eyebrow: 'Quiet Essentials',
    titleLight: 'Structured',
    titleBold: 'Outerwear',
    ctaLabel: 'Shop Now',
    ctaHref: '#/category/jackets',
    image: '/images/hero-02.webp',
    mobileImage: '/images/hero-02-mobile.webp',
    objectPosition: '70% 18%',
    mobileObjectPosition: '74% 18%',
    placeholderLabel: 'HERO BANNER 02',
    placeholderNote: 'Replace with studio lookbook landscape — 1920 × 1080 (16:9)',
    bgHex: '#1C1C1B',
    isDark: true,
  },
  {
    id: 'hero-03',
    indexLabel: '03 / 03',
    eyebrow: 'New Season',
    titleLight: 'Relaxed',
    titleBold: 'Layers',
    ctaLabel: 'Shop Now',
    ctaHref: '#trending-section',
    image: '/images/hero-03.webp',
    mobileImage: '/images/hero-03-mobile.webp',
    objectPosition: '68% 18%',
    mobileObjectPosition: '66% 18%',
    placeholderLabel: 'HERO BANNER 03',
    placeholderNote: 'Replace with wide street portrait — 1920 × 1080 (16:9)',
    bgHex: '#353835',
    isDark: true,
  },
]

export const CATEGORY_TILES: CategoryTile[] = [
  {
    name: 'Sweaters',
    slug: 'sweaters',
    image: '/images/cat-sweaters.webp',
    placeholderCode: 'CAT-01',
    placeholderHint: 'Cut-out Sweater · #FFFFFF bg',
  },
  {
    name: 'Jackets',
    slug: 'jackets',
    image: '/images/cat-jackets.webp',
    placeholderCode: 'CAT-02',
    placeholderHint: 'Cut-out Jacket · #FFFFFF bg',
  },
  {
    name: 'Polos',
    slug: 'polos',
    image: '/images/cat-polos.webp',
    placeholderCode: 'CAT-03',
    placeholderHint: 'Cut-out Polo · #FFFFFF bg',
  },
  {
    name: 'Plus Size',
    slug: 'plus-size',
    image: '/images/cat-plus-size.webp',
    placeholderCode: 'CAT-04',
    placeholderHint: 'Cut-out Relaxed Fit · #FFFFFF bg',
  },
  {
    name: 'Footwear',
    slug: 'footwear',
    image: '/images/cat-footwear.webp',
    placeholderCode: 'CAT-05',
    placeholderHint: 'Cut-out Sneaker/Boot · #FFFFFF bg',
  },
]

export const EDITORIAL_PHOTOS: EditorialPhoto[] = [
  {
    id: 'ed-01',
    code: 'ED-01',
    label: 'Look 01 — Model in Atelier Blouson',
    ratioLabel: '2:3',
    image: '/images/editorial-01.webp',
    bgHex: '#ECEBE7',
    isDark: false,
    productSlug: 'atelier-zip-blouson',
  },
  {
    id: 'ed-02',
    code: 'ED-02',
    label: 'Look 02 — Model in Brushed Overshirt',
    ratioLabel: '2:3',
    image: '/images/editorial-02.webp',
    bgHex: '#252627',
    isDark: true,
    productSlug: 'brushed-twill-overshirt',
  },
]

const STANDARD_SIZES = ['S', 'M', 'L', 'XL']
const EXTENDED_SIZES = ['L', 'XL', '2XL', '3XL', '4XL']
const DENIM_SIZES = ['30', '32', '34', '36']
const SHOE_SIZES = ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']

export const PRODUCTS: Product[] = [
  // ── JACKETS (3) ──────────────────────────────────────────────────────────
  {
    id: 'bs-jk-01',
    slug: 'atelier-zip-blouson',
    sku: 'BS-JK-01',
    name: 'Atelier Zip Blouson',
    price: 6890,
    trendingCategory: 'Jackets',
    shopCategories: ['Jackets'],
    colors: [
      {
        name: 'Void Black',
        hex: '#161616',
        isDark: true,
        image: '/images/jacket-zip-blouson.webp',
      },
      { name: 'Warm Stone', hex: '#CFCAC0', isDark: false },
      { name: 'Brick', hex: '#C8462B', isDark: true },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      {
        label: 'FRONT',
        src: '/images/jacket-zip-blouson.webp',
        alt: 'Male model wearing Void Black Atelier Zip Blouson over white tee and charcoal trousers on light grey studio backdrop',
        objectPosition: '50% 12%',
      },
      { label: 'BACK', src: '', alt: 'Atelier Zip Blouson back view' },
      { label: 'DETAIL', src: '', alt: 'Atelier Zip Blouson zip and collar detail' },
    ],
    summary:
      'Boxy cropped blouson cut in compact cotton twill with a two-way matte metal zip and clean welt pockets.',
    details: {
      fabricAndCare: [
        '100% heavy compact cotton twill, 360 GSM',
        'Unlined interior with bound seams',
        'Dry clean or cold gentle wash separately',
      ],
      fitAndSizing: [
        'Relaxed boxy fit, finishes cleanly at the hip',
        'Drop shoulder for easy layering over knitwear',
        'Model is 186 cm and wears size L',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['outerwear', 'zip', 'twill', 'boxy', 'blouson'],
  },
  {
    id: 'bs-jk-02',
    slug: 'brushed-twill-overshirt',
    sku: 'BS-JK-02',
    name: 'Brushed Twill Overshirt',
    price: 4990,
    trendingCategory: 'Jackets',
    shopCategories: ['Jackets', 'Plus Size'],
    colors: [
      {
        name: 'Slate Grey',
        hex: '#4B5056',
        isDark: true,
        image: '/images/jacket-twill-overshirt.webp',
      },
      { name: 'Ecru', hex: '#ECEAE3', isDark: false },
      { name: 'Dark Olive', hex: '#3E4337', isDark: true },
    ],
    sizes: [...STANDARD_SIZES, '2XL', '3XL'],
    gallery: [
      {
        label: 'FRONT',
        src: '/images/jacket-twill-overshirt.webp',
        alt: 'Male model wearing Slate Grey Brushed Twill Overshirt over off-white tee and charcoal trousers',
        objectPosition: '50% 12%',
      },
      { label: 'SIDE', src: '', alt: 'Brushed Twill Overshirt side drape' },
      { label: 'DETAIL', src: '', alt: 'Brushed Twill Overshirt pocket stitching' },
    ],
    summary:
      'Structured mid-weight overshirt with concealed horn-effect buttons, dual chest pockets, and straight hem.',
    details: {
      fabricAndCare: [
        '100% brushed organic cotton twill, 310 GSM',
        'Machine wash cold inside out',
        'Line dry in shade; warm iron on reverse',
      ],
      fitAndSizing: [
        'Straight relaxed cut with extended sizes up to 3XL',
        'Designed to wear open over tees or buttoned up',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['overshirt', 'plus size', 'twill', 'layering'],
  },
  {
    id: 'bs-jk-03',
    slug: 'matte-shell-coach-jacket',
    sku: 'BS-JK-03',
    name: 'Matte Shell Coach Jacket',
    price: 7490,
    trendingCategory: 'Jackets',
    shopCategories: ['Jackets'],
    colors: [
      {
        name: 'Charcoal',
        hex: '#28292B',
        isDark: true,
        image: '/images/jacket-coach-charcoal.webp',
      },
      { name: 'Putty', hex: '#D8D4CA', isDark: false },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      {
        label: 'FRONT',
        src: '/images/jacket-coach-charcoal.webp',
        alt: 'Male model wearing Charcoal Matte Shell Coach Jacket with tonal snap buttons over stone tee and black trousers',
        objectPosition: '50% 12%',
      },
      { label: 'BACK', src: '', alt: 'Matte Shell Coach Jacket back view' },
      { label: 'DETAIL', src: '', alt: 'Matte Shell Coach Jacket snap button detail' },
    ],
    summary:
      'Minimal technical coach jacket in crisp dry-hand nylon with tonal snaps and internal drawcord hem.',
    details: {
      fabricAndCare: [
        '100% water-repellent matte recycled nylon',
        'Lightweight cotton poplin half-lining',
        'Wipe clean or gentle cold wash',
      ],
      fitAndSizing: [
        'Wide sleeve, slightly oversized torso',
        'Adjustable hem for cropped or straight wear',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['coach', 'nylon', 'outerwear', 'minimal'],
  },

  // ── SHIRTS (3) ───────────────────────────────────────────────────────────
  {
    id: 'bs-sh-01',
    slug: 'poplin-column-shirt',
    sku: 'BS-SH-01',
    name: 'Poplin Column Shirt',
    price: 3490,
    trendingCategory: 'Shirts',
    shopCategories: [],
    colors: [
      {
        name: 'Optic Chalk',
        hex: '#F3F2EE',
        isDark: false,
        image: '/images/shirt-poplin-chalk.webp',
      },
      { name: 'Ink Navy', hex: '#1F2633', isDark: true },
      { name: 'Carbon', hex: '#1B1B1B', isDark: true },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      {
        label: 'FRONT',
        src: '/images/shirt-poplin-chalk.webp',
        alt: 'Male model wearing white Optic Chalk Poplin Column Shirt over dark charcoal pleated trousers',
        objectPosition: '50% 12%',
      },
      { label: 'BACK', src: '', alt: 'Poplin Column Shirt box pleat back' },
      { label: 'DETAIL', src: '', alt: 'Poplin Column Shirt collar and cuff' },
    ],
    summary:
      'Crisp long-sleeve poplin shirt with an elongated straight hem, hidden placket, and structured spread collar.',
    details: {
      fabricAndCare: [
        '100% long-staple cotton poplin',
        'Mother-of-pearl finish tonal buttons',
        'Machine wash cold, steam lightly',
      ],
      fitAndSizing: [
        'Easy architectural drape through the body',
        'True to size for a relaxed shirt silhouette',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['shirt', 'poplin', 'minimal', 'long sleeve'],
  },
  {
    id: 'bs-sh-02',
    slug: 'garment-dyed-oxford-shirt',
    sku: 'BS-SH-02',
    name: 'Garment-Dyed Oxford Shirt',
    price: 3690,
    trendingCategory: 'Shirts',
    shopCategories: ['Plus Size'],
    colors: [
      {
        name: 'Ash Grey',
        hex: '#888A89',
        isDark: true,
        image: '/images/shirt-oxford-ash.webp',
      },
      { name: 'Bone', hex: '#E7E4DC', isDark: false },
      { name: 'Brick', hex: '#C8462B', isDark: true },
    ],
    sizes: EXTENDED_SIZES,
    gallery: [
      {
        label: 'FRONT',
        src: '/images/shirt-oxford-ash.webp',
        alt: 'Male model with relaxed build wearing Ash Grey Garment-Dyed Oxford Shirt and olive-stone trousers',
        objectPosition: '50% 12%',
      },
      { label: 'DETAIL', src: '', alt: 'Garment-Dyed Oxford Shirt weave texture' },
    ],
    summary:
      'Heavy oxford cloth washed for a matte, lived-in surface. Cut generously across the shoulder and chest.',
    details: {
      fabricAndCare: [
        '100% combed cotton oxford, 210 GSM',
        'Garment dyed; slight natural variation over time',
        'Wash with similar colours at 30°C',
      ],
      fitAndSizing: [
        'Generous Plus Size block (L to 4XL)',
        'Slightly dropped shoulder seam',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['oxford', 'shirt', 'plus size', 'relaxed'],
  },
  {
    id: 'bs-sh-03',
    slug: 'boxy-camp-collar-shirt',
    sku: 'BS-SH-03',
    name: 'Boxy Camp Collar Shirt',
    price: 2990,
    trendingCategory: 'Shirts',
    shopCategories: [],
    colors: [
      {
        name: 'Espresso',
        hex: '#3A302A',
        isDark: true,
        image: '/images/shirt-camp-espresso.webp',
      },
      { name: 'Raw Sand', hex: '#DFD9CD', isDark: false },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      {
        label: 'FRONT',
        src: '/images/shirt-camp-espresso.webp',
        alt: 'Male model wearing Espresso brown Boxy Camp Collar Shirt with cream wide-leg trousers',
        objectPosition: '50% 12%',
      },
      { label: 'BACK', src: '', alt: 'Boxy Camp Collar Shirt back view' },
    ],
    summary:
      'Short-sleeve open-collar shirt with a square hem, wide elbow-grazing sleeves, and fluid twill fall.',
    details: {
      fabricAndCare: [
        '65% Tencel lyocell, 35% cotton twill',
        'Cold gentle wash, hang dry',
      ],
      fitAndSizing: [
        'Cropped boxy proportion',
        'Straight side-slit hem',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['camp collar', 'short sleeve', 'shirt', 'boxy'],
  },

  // ── T-SHIRTS (3) ─────────────────────────────────────────────────────────
  {
    id: 'bs-ts-01',
    slug: 'heavyweight-280-tee',
    sku: 'BS-TS-01',
    name: 'Classic Crewneck Cotton Tee',
    price: 1890,
    trendingCategory: 'T-Shirts',
    shopCategories: ['Plus Size'],
    colors: [
      {
        name: 'White',
        hex: '#F4F4F2',
        isDark: false,
        image: '/images/tshirt-crew-white.webp',
      },
      { name: 'Forest Green', hex: '#2F513B', isDark: true },
      { name: 'Navy', hex: '#1E2740', isDark: true },
    ],
    sizes: [...STANDARD_SIZES, '2XL', '3XL'],
    gallery: [
      {
        label: 'FRONT',
        src: '/images/tshirt-crew-white.webp',
        alt: 'Men wearing classic crewneck cotton T-shirts in white, forest green, and navy on white studio background',
        objectPosition: '50% 15%',
      },
      { label: 'BACK', src: '', alt: 'Classic Crewneck Cotton Tee back view' },
      { label: 'NECKLINE', src: '', alt: 'Classic Crewneck Cotton Tee ribbed crew collar' },
    ],
    summary:
      'Everyday crewneck cotton T-shirt with a clean mid-weight drape and firm ribbed collar.',
    details: {
      fabricAndCare: [
        '100% ring-spun cotton jersey, 280 GSM',
        'Pre-shrunk enzyme finish',
        'Machine wash cold, do not tumble dry',
      ],
      fitAndSizing: [
        'Boxy relaxed block, drop shoulder',
        'Available from S up to 3XL',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['tee', 't-shirt', 'heavyweight', 'cotton', 'plus size'],
  },
  {
    id: 'bs-ts-02',
    slug: 'dropped-shoulder-long-tee',
    sku: 'BS-TS-02',
    name: 'Dropped-Shoulder Long Tee',
    price: 2290,
    trendingCategory: 'T-Shirts',
    shopCategories: [],
    colors: [
      { name: 'Charcoal', hex: '#2B2B2C', isDark: true },
      { name: 'Chalk', hex: '#EAE8E2', isDark: false },
      { name: 'Oxide', hex: '#C8462B', isDark: true },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Dropped-Shoulder Long Tee front view' },
      { label: 'DETAIL', src: '', alt: 'Dropped-Shoulder Long Tee cuff detail' },
    ],
    summary:
      'Long-sleeve architectural jersey top featuring a structured ribbed cuff and clean twin-needle hem.',
    details: {
      fabricAndCare: [
        '100% heavyweight combed cotton, 260 GSM',
        'Machine wash cold with similar colours',
      ],
      fitAndSizing: [
        'Relaxed silhouette intended to layer easily',
        'Slightly extended sleeve length',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['long sleeve', 'tee', 't-shirt', 'jersey'],
  },
  {
    id: 'bs-ts-03',
    slug: 'pocket-box-tee',
    sku: 'BS-TS-03',
    name: 'Pocket Box Tee',
    price: 2090,
    trendingCategory: 'T-Shirts',
    shopCategories: [],
    colors: [
      { name: 'Olive Drab', hex: '#4B5041', isDark: true },
      { name: 'Stone', hex: '#CFCBC2', isDark: false },
      { name: 'Black', hex: '#161616', isDark: true },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Pocket Box Tee front view' },
      { label: 'DETAIL', src: '', alt: 'Pocket Box Tee chest pocket' },
    ],
    summary:
      'Short boxy tee cut from crisp open-end yarn with a single square chest pocket and subtle side vents.',
    details: {
      fabricAndCare: [
        '100% open-end dry cotton, 270 GSM',
        'Wash cold inside out; lay flat to dry',
      ],
      fitAndSizing: [
        'Wide boxy fit, slightly cropped body',
        'Size up for a looser street drape',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['pocket', 'tee', 't-shirt', 'boxy'],
  },

  // ── HOODIES (3) ──────────────────────────────────────────────────────────
  {
    id: 'bs-hd-01',
    slug: 'loopback-box-hoodie',
    sku: 'BS-HD-01',
    name: 'Loopback Box Hoodie',
    price: 4490,
    trendingCategory: 'Hoodies',
    shopCategories: ['Plus Size'],
    colors: [
      { name: 'Graphite', hex: '#383A3B', isDark: true },
      { name: 'Washed Bone', hex: '#E1DDD5', isDark: false },
      { name: 'Noir', hex: '#141414', isDark: true },
    ],
    sizes: [...STANDARD_SIZES, '2XL', '3XL'],
    gallery: [
      { label: 'FRONT', src: '', alt: 'Loopback Box Hoodie front view' },
      { label: 'BACK', src: '', alt: 'Loopback Box Hoodie back view' },
      { label: 'DETAIL', src: '', alt: 'Loopback Box Hoodie double-layer hood' },
    ],
    summary:
      'Drawcord-free heavyweight hoodie with a double-layered structured hood, wide kangaroo pocket, and firm rib waist.',
    details: {
      fabricAndCare: [
        '100% French terry loopback cotton, 460 GSM',
        'Double-lined hood with zero external cords',
        'Machine wash cold; dry flat',
      ],
      fitAndSizing: [
        'Oversized boxy cut; available up to 3XL',
        'Dropped shoulder with full sleeve volume',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['hoodie', 'fleece', 'heavyweight', 'plus size'],
  },
  {
    id: 'bs-hd-02',
    slug: 'double-zip-work-hoodie',
    sku: 'BS-HD-02',
    name: 'Double-Zip Work Hoodie',
    price: 4890,
    trendingCategory: 'Hoodies',
    shopCategories: [],
    colors: [
      { name: 'Black', hex: '#171717', isDark: true },
      { name: 'Ash Marl', hex: '#B4B5B1', isDark: false },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Double-Zip Work Hoodie front view' },
      { label: 'DETAIL', src: '', alt: 'Double-Zip Work Hoodie two-way zipper' },
    ],
    summary:
      'Clean full-zip sweatshirt with brushed two-way metal zip hardware, flatlock seams, and dense cuffs.',
    details: {
      fabricAndCare: [
        '100% compact cotton fleece, 440 GSM',
        'Wash closed inside out at 30°C',
      ],
      fitAndSizing: [
        'Slightly cropped regular-boxy proportion',
        'Ideal outer layer over wide trousers',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['zip hoodie', 'hoodie', 'streetwear'],
  },
  {
    id: 'bs-hd-03',
    slug: 'garment-dyed-pullover-hoodie',
    sku: 'BS-HD-03',
    name: 'Garment-Dyed Pullover Hoodie',
    price: 4690,
    trendingCategory: 'Hoodies',
    shopCategories: [],
    colors: [
      { name: 'Terracotta', hex: '#C8462B', isDark: true },
      { name: 'Umber', hex: '#55463A', isDark: true },
      { name: 'Slate', hex: '#53585D', isDark: true },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Garment-Dyed Pullover Hoodie front view' },
      { label: 'BACK', src: '', alt: 'Garment-Dyed Pullover Hoodie back view' },
    ],
    summary:
      'Pigment-washed pullover hoodie with matte tonal stitching and a relaxed cropped hem.',
    details: {
      fabricAndCare: [
        '100% organic loopback cotton, 450 GSM',
        'Wash separately for first two washes',
      ],
      fitAndSizing: [
        'Boxy chest with gently cinched waist rib',
        'True to size',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['hoodie', 'garment dyed', 'terracotta'],
  },

  // ── JEANS (3) ────────────────────────────────────────────────────────────
  {
    id: 'bs-jn-01',
    slug: 'raw-selvedge-straight-jean',
    sku: 'BS-JN-01',
    name: 'Raw Selvedge Straight Jean',
    price: 5290,
    trendingCategory: 'Jeans',
    shopCategories: [],
    colors: [
      { name: 'Deep Indigo', hex: '#1F2838', isDark: true },
      { name: 'Washed Black', hex: '#262627', isDark: true },
    ],
    sizes: DENIM_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Raw Selvedge Straight Jean front view' },
      { label: 'BACK', src: '', alt: 'Raw Selvedge Straight Jean back view' },
      { label: 'DETAIL', src: '', alt: 'Raw Selvedge Straight Jean cuff selvedge line' },
    ],
    summary:
      'Five-pocket straight-leg denim in 14 oz unwashed selvedge cotton with matte black hardware and clean hem.',
    details: {
      fabricAndCare: [
        '100% cotton selvedge denim, 14 oz',
        'Tonal stitch lines and concealed rivet pockets',
        'Air between wears; cold hand wash sparingly',
      ],
      fitAndSizing: [
        'Mid-to-high rise with clean straight leg opening',
        '32 in inseam across all waist sizes',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['jeans', 'denim', 'selvedge', 'straight'],
  },
  {
    id: 'bs-jn-02',
    slug: 'wide-leg-chalk-denim',
    sku: 'BS-JN-02',
    name: 'Wide-Leg Chalk Denim',
    price: 4990,
    trendingCategory: 'Jeans',
    shopCategories: [],
    colors: [
      { name: 'Unbleached Chalk', hex: '#EAE7DF', isDark: false },
      { name: 'Mid Stone', hex: '#7A838C', isDark: true },
    ],
    sizes: DENIM_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Wide-Leg Chalk Denim front view' },
      { label: 'SIDE', src: '', alt: 'Wide-Leg Chalk Denim wide silhouette' },
    ],
    summary:
      'Full-length wide denim cut in natural unbleached bull denim with subtle flecked cotton texture.',
    details: {
      fabricAndCare: [
        '100% unbleached bull denim, 13.5 oz',
        'Machine wash cold with light garments',
      ],
      fitAndSizing: [
        'Wide relaxed leg designed to stack lightly over footwear',
        'Mid rise with structured waistband',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['jeans', 'wide leg', 'ecru', 'denim'],
  },
  {
    id: 'bs-jn-03',
    slug: 'carpenter-double-knee-jean',
    sku: 'BS-JN-03',
    name: 'Carpenter Double-Knee Jean',
    price: 5490,
    trendingCategory: 'Jeans',
    shopCategories: [],
    colors: [
      { name: 'Faded Coal', hex: '#343537', isDark: true },
      { name: 'Taupe Canvas', hex: '#8A8072', isDark: true },
    ],
    sizes: DENIM_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Carpenter Double-Knee Jean front view' },
      { label: 'DETAIL', src: '', alt: 'Carpenter Double-Knee Jean knee reinforcement' },
    ],
    summary:
      'Utility-inspired relaxed denim featuring tonal double-panel knees and straight architectural volume.',
    details: {
      fabricAndCare: [
        '100% rigid cotton denim, 14 oz',
        'Cold wash inside out',
      ],
      fitAndSizing: [
        'Loose straight leg with comfortable thigh room',
        'Take your usual waist size',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['jeans', 'carpenter', 'double knee', 'denim'],
  },

  // ── TROUSERS (2) ─────────────────────────────────────────────────────────
  {
    id: 'bs-tr-01',
    slug: 'double-pleat-wool-trouser',
    sku: 'BS-TR-01',
    name: 'Double-Pleat Wool Trouser',
    price: 5690,
    trendingCategory: 'Trousers',
    shopCategories: [],
    colors: [
      { name: 'Charcoal', hex: '#262728', isDark: true },
      { name: 'Warm Grey', hex: '#807E78', isDark: true },
      { name: 'Black', hex: '#141414', isDark: true },
    ],
    sizes: DENIM_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Double-Pleat Wool Trouser front view' },
      { label: 'SIDE', src: '', alt: 'Double-Pleat Wool Trouser drape view' },
      { label: 'DETAIL', src: '', alt: 'Double-Pleat Wool Trouser waist pleats' },
    ],
    summary:
      'Fluid wide-leg trouser with deep forward double pleats, extended tab closure, and crisp vertical drape.',
    details: {
      fabricAndCare: [
        '55% virgin wool, 45% recycled suiting polyester',
        'Dry clean only',
      ],
      fitAndSizing: [
        'Mid-high rise, generous straight-wide fall',
        'Pairs with low-profile leather shoes or chunky runners',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['trousers', 'pleated', 'wool', 'wide leg'],
  },
  {
    id: 'bs-tr-02',
    slug: 'drawstring-cotton-cargo-trouser',
    sku: 'BS-TR-02',
    name: 'Relaxed Twill Field Trouser',
    price: 4390,
    trendingCategory: 'Trousers',
    shopCategories: ['Plus Size'],
    colors: [
      { name: 'Deep Olive', hex: '#3D4236', isDark: true },
      { name: 'Sand', hex: '#C8C1B4', isDark: false },
      { name: 'Black', hex: '#191919', isDark: true },
    ],
    sizes: ['34', '36', '38', '40', '42'],
    gallery: [
      { label: 'FRONT', src: '', alt: 'Relaxed Twill Field Trouser front view' },
      { label: 'DETAIL', src: '', alt: 'Relaxed Twill Field Trouser drawcord hem' },
    ],
    summary:
      'Clean matte cotton trouser with hidden internal waist drawcord, gusseted knee darts, and cinchable hem.',
    details: {
      fabricAndCare: [
        '100% crisp cotton ripstop twill, 250 GSM',
        'Machine wash cold, line dry',
      ],
      fitAndSizing: [
        'Extended waist sizing (34 to 42)',
        'Roomy tapered-to-wide adjustable leg',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['trousers', 'twill', 'plus size', 'relaxed'],
  },

  // ── SHOES / FOOTWEAR (3) ─────────────────────────────────────────────────
  {
    id: 'bs-fw-01',
    slug: 'low-court-calfskin-sneaker',
    sku: 'BS-FW-01',
    name: 'Low Court Leather Sneaker',
    price: 8990,
    trendingCategory: 'Shoes',
    shopCategories: ['Footwear'],
    colors: [
      { name: 'Chalk / Gum', hex: '#EFECE6', isDark: false },
      { name: 'Triple Black', hex: '#171717', isDark: true },
    ],
    sizes: SHOE_SIZES,
    gallery: [
      { label: 'PROFILE', src: '', alt: 'Low Court Leather Sneaker side profile' },
      { label: 'TOP', src: '', alt: 'Low Court Leather Sneaker top view' },
      { label: 'SOLE', src: '', alt: 'Low Court Leather Sneaker rubber outsole' },
    ],
    summary:
      'Minimal tonal low-top sneaker in full-grain smooth leather stitched to a low-profile vulcanised rubber cup sole.',
    details: {
      fabricAndCare: [
        'Upper: 100% full-grain calfskin leather',
        'Lining: breathable leather & cotton canvas',
        'Wipe with damp cloth; store with shoe trees',
      ],
      fitAndSizing: [
        'Fits true to standard UK sizing',
        'Padded heel collar for immediate comfort',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['shoes', 'footwear', 'sneaker', 'leather'],
  },
  {
    id: 'bs-fw-02',
    slug: 'suede-field-runner',
    sku: 'BS-FW-02',
    name: 'Suede Field Runner',
    price: 9490,
    trendingCategory: 'Shoes',
    shopCategories: ['Footwear'],
    colors: [
      { name: 'Stone Grey', hex: '#B4B0A8', isDark: false },
      { name: 'Bark / Black', hex: '#493D33', isDark: true },
    ],
    sizes: SHOE_SIZES,
    gallery: [
      { label: 'PROFILE', src: '', alt: 'Suede Field Runner profile view' },
      { label: 'ANGLE', src: '', alt: 'Suede Field Runner three-quarter view' },
    ],
    summary:
      'Low-slung tonal runner mixing matte cow suede panels, technical mesh underlays, and a sculpted EVA midsole.',
    details: {
      fabricAndCare: [
        'Upper: cow suede & tight-weave ripstop mesh',
        'Outsole: high-abrasion lugged rubber',
        'Brush gently with a dry suede brush',
      ],
      fitAndSizing: [
        'True to UK size; medium-to-wide forefoot',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['shoes', 'footwear', 'runner', 'suede'],
  },
  {
    id: 'bs-fw-03',
    slug: 'square-toe-leather-derby',
    sku: 'BS-FW-03',
    name: 'Square-Toe Leather Derby',
    price: 9290,
    trendingCategory: 'Shoes',
    shopCategories: ['Footwear'],
    colors: [
      { name: 'Matte Black', hex: '#141414', isDark: true },
      { name: 'Oxblood', hex: '#4E221D', isDark: true },
    ],
    sizes: SHOE_SIZES,
    gallery: [
      { label: 'PROFILE', src: '', alt: 'Square-Toe Leather Derby side view' },
      { label: 'TOP', src: '', alt: 'Square-Toe Leather Derby square toe view' },
    ],
    summary:
      'Architectural four-eyelet derby shoe with a squared toe box and lightweight commando rubber sole.',
    details: {
      fabricAndCare: [
        'Upper: matte box-finish leather',
        'Blake-stitched lightweight rubber outsole',
        'Condition with neutral shoe cream',
      ],
      fitAndSizing: [
        'True to UK size; designed for medium-weight socks',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['shoes', 'footwear', 'derby', 'leather'],
  },

  // ── SWEATERS (3) — shown in All & Shop by Category: Sweaters ─────────────
  {
    id: 'bs-sw-01',
    slug: 'merino-mock-neck-knit',
    sku: 'BS-SW-01',
    name: 'Merino Mock-Neck Knit',
    price: 5490,
    trendingCategory: 'Other',
    shopCategories: ['Sweaters'],
    colors: [
      { name: 'Anthracite', hex: '#303133', isDark: true },
      { name: 'Oatmeal', hex: '#DED8CE', isDark: false },
      { name: 'Brick', hex: '#C8462B', isDark: true },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Merino Mock-Neck Knit front view' },
      { label: 'DETAIL', src: '', alt: 'Merino Mock-Neck Knit rib knit texture' },
    ],
    summary:
      'Fine-gauge extrafine merino sweater with a clean standing mock collar and saddle-shoulder construction.',
    details: {
      fabricAndCare: [
        '100% extrafine merino wool, 12-gauge',
        'Hand wash cold with wool detergent; dry flat',
      ],
      fitAndSizing: [
        'Clean relaxed fit designed to layer under coats',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['sweater', 'knitwear', 'merino', 'mock neck'],
  },
  {
    id: 'bs-sw-02',
    slug: 'chunky-rib-crew-sweater',
    sku: 'BS-SW-02',
    name: 'Cream Ribbed Crewneck Sweater',
    price: 5890,
    trendingCategory: 'Other',
    shopCategories: ['Sweaters', 'Plus Size'],
    colors: [
      {
        name: 'Cream',
        hex: '#EBE7DF',
        isDark: false,
        image: '/images/sweater-cream-ribbed.webp',
      },
      { name: 'Jet Black', hex: '#161616', isDark: true },
    ],
    sizes: EXTENDED_SIZES,
    gallery: [
      {
        label: 'FRONT',
        src: '/images/sweater-cream-ribbed.webp',
        alt: 'Male model in cream ribbed crewneck sweater with olive chinos and brown suede derby shoes',
        objectPosition: '50% 10%',
      },
      { label: 'DETAIL', src: '', alt: 'Cream Ribbed Crewneck Sweater knit texture detail' },
    ],
    summary:
      'Heavy ribbed crewneck sweater knitted in soft cream yarn with a structured collar, cuffs, and hem.',
    details: {
      fabricAndCare: [
        '80% cotton, 20% lambswool blend',
        'Fold to store; never hang knitwear',
      ],
      fitAndSizing: [
        'Generous Plus Size cut from L to 4XL',
        'Slightly cropped rib hem',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['sweater', 'knit', 'crewneck', 'plus size'],
  },
  {
    id: 'bs-sw-03',
    slug: 'brushed-wool-cardigan',
    sku: 'BS-SW-03',
    name: 'Brushed Wool Cardigan',
    price: 6190,
    trendingCategory: 'Other',
    shopCategories: ['Sweaters'],
    colors: [
      { name: 'Peat Brown', hex: '#4D4138', isDark: true },
      { name: 'Heather Grey', hex: '#9A9B99', isDark: false },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Brushed Wool Cardigan front view' },
      { label: 'DETAIL', src: '', alt: 'Brushed Wool Cardigan horn button detail' },
    ],
    summary:
      'Deep V-neck cardigan with softly brushed texture, wide drop shoulders, and matte tonal buttons.',
    details: {
      fabricAndCare: [
        '70% brushed wool, 30% recycled nylon',
        'Dry clean recommended',
      ],
      fitAndSizing: [
        'Easy slouchy fit across torso and arms',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['sweater', 'cardigan', 'wool', 'knitwear'],
  },

  // ── POLOS (2) — shown in All & Shop by Category: Polos ───────────────────
  {
    id: 'bs-pl-01',
    slug: 'knit-johnny-collar-polo',
    sku: 'BS-PL-01',
    name: 'Knit Johnny-Collar Polo',
    price: 3590,
    trendingCategory: 'Other',
    shopCategories: ['Polos'],
    colors: [
      { name: 'Chalk', hex: '#F1EFE9', isDark: false },
      { name: 'Obsidian', hex: '#181818', isDark: true },
      { name: 'Sage Grey', hex: '#767E74', isDark: true },
    ],
    sizes: STANDARD_SIZES,
    gallery: [
      { label: 'FRONT', src: '', alt: 'Knit Johnny-Collar Polo front view' },
      { label: 'DETAIL', src: '', alt: 'Knit Johnny-Collar Polo open placket' },
    ],
    summary:
      'Buttonless open-collar knitted polo spun from cool-touch cotton crepe with ribbed cuff and hem.',
    details: {
      fabricAndCare: [
        '100% twisted cotton crepe knit',
        'Gentle cold wash; reshape and dry flat',
      ],
      fitAndSizing: [
        'Relaxed shoulder with clean straight waist',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['polo', 'knit', 'johnny collar', 'minimal'],
  },
  {
    id: 'bs-pl-02',
    slug: 'heavy-pique-polo',
    sku: 'BS-PL-02',
    name: 'Heavy Piqué Polo',
    price: 3290,
    trendingCategory: 'Other',
    shopCategories: ['Polos', 'Plus Size'],
    colors: [
      { name: 'Deep Navy', hex: '#1E2530', isDark: true },
      { name: 'Brick', hex: '#C8462B', isDark: true },
      { name: 'Stone', hex: '#D3CFC6', isDark: false },
    ],
    sizes: [...STANDARD_SIZES, '2XL', '3XL'],
    gallery: [
      { label: 'FRONT', src: '', alt: 'Heavy Piqué Polo front view' },
      { label: 'DETAIL', src: '', alt: 'Heavy Piqué Polo matte placket' },
    ],
    summary:
      'Structured 280 GSM cotton piqué polo with concealed two-button placket, reinforced collar, and side slits.',
    details: {
      fabricAndCare: [
        '100% heavyweight cotton piqué, 280 GSM',
        'Machine wash cold, line dry',
      ],
      fitAndSizing: [
        'Boxy relaxed fit available from S to 3XL',
      ],
      shippingAndReturns: [
        'Dispatched within 2 business days across India',
        '14-day unworn exchange or return window',
      ],
    },
    tags: ['polo', 'pique', 'plus size', 'short sleeve'],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getCategoryBySlug(slug: string): CategoryTile | undefined {
  return CATEGORY_TILES.find((c) => c.slug === slug)
}
