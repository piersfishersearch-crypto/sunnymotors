# Sunny Motors Limited (Lekki)

Multi-page dealership website for **Sunny Motors Limited (Lekki)**, an authorized Mercedes-Benz dealership located at `4 Otunba Adedoyin Ogungbe Cres, Lekki Phase One, Lagos`.

## Local Development

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

To run type checks and pure-logic unit tests:

```bash
npm run lint
npx --yes tsx --test src/lib/businessLogic.test.ts
```

## Updating Content & Photos

- **Images**: Open `src/data/images.ts`. Every slot is marked with `// REPLACE WITH CLIENT PHOTO`. Replace the `url` field with your photography path and update `alt` / `focalPoint` as needed.
- **Business Details & Hours**: Edit `src/data/business.ts` (`address`, `phoneDisplay`, `hours`, `weststar.network`).
- **Official & Reference Links**: Edit `src/data/links.ts`.
- **Adding or Updating Models**: Add or edit model entries in `src/data/models.ts` and matching URLs in `public/sitemap.xml`.
- **Connecting Forms to a Backend**: Open `src/components/forms/EnquiryFormShell.tsx` and locate the `// TODO:` comment inside `useDealershipFormSubmit` to post form payloads to Formspree, EmailJS, or your API before generating the WhatsApp handoff link.

## Deployment (Vercel / Netlify)

- **Vercel**: `vercel.json` is preconfigured with SPA fallback rewrites to `/index.html`.
- **Netlify**: `public/_redirects` is included (`/* /index.html 200`) and automatically copied to `dist/_redirects` during build.
