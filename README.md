# Skittex Studio

The Skittex Studio site includes 30 static pages, interactive Three.js artwork, an editable poster, seven case studies and a project planner. Home Alive is the official game poster on the game development page. The playable prototype is Spark Chase.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run build
npm start
```

Open http://127.0.0.1:4173/ to test the site, including worker rendering and Brotli delivery. The build also creates an offline copy in `preview/`. Opening that copy directly uses the inline 3D renderer because local files have browser worker restrictions.

## Build and deploy

The build reads the page copy in `content/`, the templates in the root directory and the artwork in the root and `gallery/`. Publish `dist/` at the site root. Serve each route from its directory index and enable Brotli negotiation for the precompressed files or use equivalent CDN compression. Serve normal files to clients without Brotli support. Without configuration, the contact form opens a draft in the visitor’s email app. For Web3Forms delivery, supply WEB3FORMS_ACCESS_KEY in the build environment or ignored .env.local file. A static Web3Forms integration includes this value in the generated HTML. Only use a form key intended for browser use. Keep generated output out of Git.

## Tests

With Google Chrome installed, build first and run these separately.

- `npm test` checks the live worker, controls, export, scroll sequence, game art and game interaction at phone, tablet and desktop sizes.
- `node verify-site.cjs` checks metadata, service controls, brief links and keyboard navigation.
- `node accessibility.cjs` runs automated axe checks across 30 pages at two widths.
- `npm run cold` launches fresh browser processes for three trials per profile and writes `cold-run.json`.
- `node performance.cjs all-pages` loads every route at all three widths and checks for overflow and page errors.

## Cold-start measurements

The local production build ran in headless Chrome with cache disabled. Each entry reports the median of three fresh browser launches. Times are measured from navigation. LCP is the largest visible content paint and 3D ready is when the renderer reports its first submitted frame.

| Profile | Network and CPU emulation | LCP | 3D ready |
| --- | --- | ---: | ---: |
| 390 × 844 | 4 Mbps, 100 ms, 4× slowdown | 2.05 s | 2.64 s |
| 768 × 1024 | 10 Mbps, 50 ms, 2× slowdown | 1.86 s | 2.14 s |
| 1440 × 900 | 30 Mbps, 20 ms, native CPU | 1.73 s | 2.17 s |

The still frame appears while the live sculpture initializes. Browser startup, graphics drivers, and hosting can all affect these lab measurements. Physical devices and field performance remain unmeasured.
