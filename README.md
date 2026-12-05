# SV SPORTS — 3D Sports Showcase (Coimbatore)

Frontend-only product showcase built with Next.js 16 (static export), React Three Fiber, Drei, GSAP ScrollTrigger, Framer Motion and Tailwind CSS 4. No backend, accounts, cart, checkout or prices.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out (any static host)
npm start        # serve ./out locally
```

## Where things live

| What | File |
| --- | --- |
| Contact details, nav, footer, brand disclaimer | `src/data/site.ts` |
| Sports / footwear / sportswear / equipment pages | `src/data/collections.ts` |
| Products (name, brand, specs, 3D model colours) | `src/data/products.ts` |
| Brands | `src/data/brands.ts` |
| About pages, blog, FAQ, size charts | `src/data/content.ts` |
| Procedural 3D models (25 types) | `src/components/three/Models.tsx` |
| Hero scene, scroll story, viewer | `src/components/three/*` |

Add a product by appending to `RAW` in `products.ts`; its page, card, search entry and collection listings are generated automatically.

## Notes

- 3D models are procedural Three.js geometry (no external model or HDR downloads). They represent product *types*, not exact branded products; the site says so wherever they appear.
- Card and gallery images are SVG illustrations, labelled as such. Real photos can be dropped into `public/` and wired into `ProductCard` / product pages.
- The enquiry form opens a pre-filled WhatsApp message or email; nothing is stored.
- `scripts/flatten-segments.mjs` runs after `next build` to fix Next 16's prefetch file layout on static hosts.
