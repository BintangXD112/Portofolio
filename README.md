# Bintang Caesar · Developer portfolio

A dark-first software engineering portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. Pages are prerendered from local content. GitHub and contact links work independently of the site's build and runtime.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Content and routes

- `app/` contains the five main pages, static case studies under `projects/[slug]`, and metadata routes.
- `content/projects.ts` contains case studies, source references, and the related POS projects.
- `content/lab.ts` contains experiments and credits. `content/profile.ts` contains the profile, experience, and contact details.
- `components/` contains shared Server Components. Geist fonts are self-hosted through Next.js. The site generates its social image and icon at build time.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install --only-shell chromium
npm test
```

Playwright runs against the production build on port 3100 and checks navigation, case studies, metadata, 320px layouts, and automated WCAG accessibility rules. Set the same `SITE_URL` at build and test time to verify canonical URLs and sitemap entries.

## Deploy to Vercel

Import the GitHub repository, select the Next.js framework preset, and use Node.js 24. Vercel can supply the production hostname through `VERCEL_PROJECT_PRODUCTION_URL`. Set `SITE_URL` to your canonical HTTPS origin if you use a custom domain or disable automatic system environment variables. Redeploy after changing the origin. When no origin is configured, canonical URLs are omitted and the sitemap is empty.

See the [Vercel Next.js deployment guide](https://vercel.com/docs/frameworks/full-stack/nextjs).
