# For Amma — Mother's Day Tribute

A personal, full-screen, tap-to-advance tribute experience built with Next.js (App Router), Tailwind CSS, and Framer Motion. Designed for iPhone, deployed as a fully static site.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
```

Produces a fully static `out/` directory. No server required.

## Deploy to Cloudflare Pages

### Path A — Direct upload (fastest, no GitHub needed)

1. Run `npm run build`
2. Open [https://dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages → Create → Pages → Upload assets
3. Drag and drop the `out/` folder
4. Cloudflare provides a URL like `https://<project-name>.pages.dev`

### Path B — Git-connected continuous deploy

1. Push this repo to GitHub
2. Cloudflare Pages → Create → Pages → Connect to Git → select the repo
3. Build settings:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npx next build`
   - **Build output directory:** `out`
   - **Environment variable:** `NODE_VERSION` = `20`
4. Save and deploy. Future pushes auto-deploy.
