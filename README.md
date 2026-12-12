# Gorige Madhu Mohan Rao — Developer Portfolio

Personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Local Development

```bash
yarn install
yarn dev
```

## Production Build

```bash
yarn build
yarn preview
```

## Free Public Deployment

### Option 1: Vercel
1. Push this repository to GitHub (`git push -u origin main`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework Preset: **Vite** (`yarn build`, output directory: `dist`).
4. `vercel.json` is preconfigured for SPA routing and asset caching.

### Option 2: Cloudflare Pages
1. Connect your GitHub repository in Cloudflare Pages.
2. Build command: `yarn build`
3. Build output directory: `dist`
4. `public/_redirects` is preconfigured for SPA fallback routing.
