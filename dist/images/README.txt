SAMPLE — PHOTO UPLOAD GUIDE
============================

Place your photos inside this folder (public/images/) and update the
matching `image` / `images` strings in `src/data/products.ts`.

Recommended aspect ratios:
- Hero slides (hero-01.jpg .. hero-03.jpg): 16:9 or 3:2 landscape (e.g. 1920x1080)
- Category cut-outs (cat-*.png): 4:5 or 1:1 on pure white #FFFFFF background
- Editorial strip photos (editorial-*.jpg): 2:3 or 3:4 portrait (e.g. 1200x1600)
- Product photos (bs-*.jpg): 2:3 tall portrait (e.g. 1200x1800)

Example in src/data/products.ts:
  image: "/images/hero-01.jpg"
  or for product swatches / gallery:
  images: ["/images/bs-jk-01-front.jpg", "/images/bs-jk-01-back.jpg", "/images/bs-jk-01-detail.jpg"]

If an `image` field is left empty (""), the storefront automatically renders
a clearly labelled architectural placeholder frame.
