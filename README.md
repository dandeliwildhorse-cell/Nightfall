# Nightfall Lodge

A Next.js 14 App Router website built from the supplied brief. Includes TypeScript, Tailwind setup, responsive pages, GSAP/ScrollTrigger, Lenis, Framer Motion, a dynamically loaded desktop R3F lantern, image gallery, enquiry form and central property data.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` for the production build, and `npm start` after the build to serve it.

## Configure before publishing

Edit `data/property.json`:
- Add `contact.phone` and `contact.whatsapp` (country code and digits, e.g. Indian numbers start with 91). Once configured, one-tap phone and WhatsApp actions appear.
- Add a real Formspree endpoint as `formspreeEndpoint` to enable email submission. The form opens WhatsApp when a number is configured; sending a WhatsApp message requires the visitor to press send in WhatsApp. Without either delivery method the form explains that it is not configured.
- Replace and verify the sample accommodation, amenities, location, establishment year and description. Add real reviews only with permission. Sample prices are deliberately left unset.
- Replace illustrative media in `/public/media` and update paths in the data file. The hero is generated imagery, not a real property photo. The other placeholder images are from Unsplash image URLs and do not represent the property.
- Set `NEXT_PUBLIC_SITE_URL` to the final public origin to populate the sitemap. Configure real coordinates before adding a map.

## What is implemented, and known gaps

The site includes responsive navigation, a full-screen menu, motion preference toggle, smooth scrolling, velocity tracking, a session preloader, scroll reveals, desktop pinned stay cards, a pinned crossfade room tour, a draggable/snap gallery strip, category-filtered stay and gallery pages, a keyboard-operable gallery lightbox, a desktop 3D lantern, decorative fireflies, SEO metadata, JSON-LD, robots and sitemap. The build has been checked, but a Lighthouse score and real-device testing have not been verified.

This is not a literal implementation of every ambitious effect in the original master brief. It currently uses a static hero image instead of a supplied video; a procedural lantern instead of a lodge model; standard image hover effects instead of shared-canvas GLSL distortion; simple scrolling/reveals rather than every SplitText, RGB, magnetic, shared-element and curtain animation; no Lottie amenity assets; no draggable 3D review stack (no real reviews were provided); no Google Map (no verified coordinates); and no actual host portrait or property photography. The room tour uses illustrative photos. Mobile contact buttons link to the contact page until real numbers are supplied. These should be completed or replaced after real assets and business details are provided.
