# Coastal Haven Guesthouse

A responsive boutique guesthouse website concept for Puducherry, created by PondyByte. **Coastal Haven is a fictional portfolio demonstration—not a real hotel or an existing client.** Room descriptions, location details, imagery and contact destinations are illustrative. There is no booking, availability or enquiry service connected.

## Requirements

- Node.js 18.18 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. Create a production build with `npm run build`, then serve it locally with `npm start`.

## Project structure

- `app/layout.js` — global document, metadata and viewport
- `app/page.js` — homepage sections and illustrative room/experience content
- `app/globals.css` — custom responsive styles, tokens and motion preferences
- `components/BrandMark.js` — reusable SVG-and-type Coastal Haven wordmark
- `components/SiteHeader.js` — sticky, responsive navigation
- `components/Gallery.js` — responsive Next Image gallery and accessible lightbox
- `components/ContactForm.js` — validated, client-side-only enquiry demo state
- `components/SiteFooter.js` — site footer and studio credit
- `components/Icon.js` — small reusable inline SVG icon set

## Replacing demo content

1. Replace the image URLs in `app/page.js` and `components/Gallery.js` with photographs you own or are licensed to use. The current images are served from Unsplash; review each image's current license and applicable Unsplash terms before production use. Keep the image host configured in `next.config.mjs`, or use local files from `public/` and update the `Image` sources.
2. Update the example room names, descriptions, capacities, amenities, address and contact copy in `app/page.js` and `components/SiteFooter.js`. Remove the fictional-concept notices only when the information is accurate and the site represents a real property.
3. Replace the illustrated map in `LocationSection` in `app/page.js` with a real address and a properly configured map embed, and update the directions URL.
4. Connect `ContactForm` in `components/ContactForm.js` to a backend or approved form service before accepting enquiries. Its current success state is local to the browser; it does not send or store the entered information.
5. Set a real WhatsApp destination in `ContactForm.js` before turning its placeholder into an external WhatsApp link. The PondyByte studio-credit link in `components/SiteFooter.js` is also a placeholder.
6. Add a suitable favicon and production domain/metadata in `app/layout.js` when preparing a live deployment.

## Deployment

Deploy as a standard Next.js application on a Node.js hosting platform (for example, Vercel). Install dependencies and run the production build as part of the platform's build step. Configure the deployment's Node.js version to 18.18 or later.
