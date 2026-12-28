# Cosmo Solor

Next.js App Router recreation of the Solaris Energy reference site with Cosmo Solor content, local imagery, responsive layouts, and rebuilt motion.

## Preview

Run `npm install`, then `npm run dev`, and open http://127.0.0.1:3000.

`npm run build` creates the production build, `npm run start` serves it, and `npm run typecheck` validates the TypeScript project.

## Motion and scrolling

- `lenis` provides eased wheel scrolling while leaving touch and keyboard scrolling native.
- `motion` provides spring-based section reveals, word-by-word heading reveals, animated counters, and contact-page transitions.
- Solar Projects uses staggered card reveals and the reference's bottom blur treatment.
- How It Works uses the reference's sticky left heading with vertically stacked cards.
- Testimonials uses a draggable, wheel-controlled, auto-rotating 3D ring with perspective, momentum, hover slowdown, edge fading, and a mobile slide fallback.
- Reduced-motion preferences disable continuous motion and soften transitions.

## Edit the company details

Edit `content.json`; the Next.js pages read it directly. Styling is in `app/globals.css`; components live in `components/`; the temporary editable logo is `assets/cosmo-logo.svg`.

## Replace images

See **ASSET-GUIDE.md** and **assets/manifest.json**. Replace a named file in `public/assets/images/`. The site serves WebP images for faster loading. All 89 downloaded reference files remain in `assets/originals/`, with source URLs in `assets/source-inventory.json`. Original pages and downloaded modules are archived under `reference/`; the live site does not run reference JavaScript or analytics.

`python scripts/prepare-assets.py` recreates the optimized image set from originals (Pillow required). Do not run it after replacing optimized files unless you want to restore the reference images.

## Contact form

The form validates required fields. With the default empty `formEndpoint`, submitting prepares an email draft addressed to contact@cosmoenergy.com; the visitor must send it from their email app. It does not claim that an email was delivered.

For direct delivery, set `formEndpoint` in `content.json` to an HTTPS endpoint that accepts a JSON POST with `name`, `phone`, `email`, `property`, and `message`, returns a successful HTTP status only after accepting the inquiry, and supports your site's origin. Rebuild. No service credentials are embedded in this project.

## Content still awaiting replacement

- The company spelling is **Cosmo Solor**, exactly as supplied.
- Phone and WhatsApp use the placeholder **+971500000142**; replace with a verified number before launch.
- Project examples, reel descriptions, and testimonials are reference placeholders. The site labels these as samples.
- FAQs and the process follow the supplied/reference wording; confirm maintenance, financing, certification, and installation-time claims before launch.
- The logo is a temporary editable wordmark. Business hours and social accounts are not supplied; social symbols are non-linked placeholders.

## Deployment

Deploy as a normal Next.js application. Do not deploy `reference/` or `assets/originals/`; they are research/source archives, not runtime dependencies.

## Verification

The Next.js production build and TypeScript checks pass. The focused sections were compared against the reference's downloaded Framer module: project blur overlays, spring reveal parameters, sticky process layout, and the testimonial carousel's 1,800px perspective, 580px radius, auto-rotation, drag momentum, and wheel rotation. The browser preview was previously checked on desktop and 390px mobile for local asset loading, navigation, form layout, accordions, and responsive stacking.
