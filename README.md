# Nightfall Lodge

Step 1 of the supplied build brief: Next.js 14 App Router, TypeScript, Tailwind setup, design tokens, responsive shared navigation and footer, initial routes and central property data. The first-stage pages are intentionally static; motion systems and full page features are scheduled for later steps.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production check, run `npm run build`.

## Before publishing

The supplied brief does not contain verified contact information, rates, guest reviews, photos, or proof of amenities. `data/property.json` contains illustrative content; replace and verify it before launch. The generated hero image is a visual placeholder, not a photo of the property. Contact links are deliberately not fabricated. Additional asset paths can be updated in the data file and `public/media`.

## Build order

Step 1 is complete. Steps 2–9 (smooth scrolling and action controls, preloader and transitions, animated sections, full secondary pages, 3D/shaders, and QA) are intentionally deferred in accordance with the brief's stop-after-each-step instruction. The outlined effects are not implemented yet.
