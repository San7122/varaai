# VaraAI — AI & Software Studio

Website for **VaraAI**, an AI and software studio founded by **Sanjana Thakur**
(AI/ML engineer). Services: LLM/RAG agents, web & e-commerce development,
business automation, shop & clinic software, dashboards/analytics.

Real products featured: [Pasal Manager](https://pasalmanagers.com),
[Black Diamond](https://blackdiamondnepal.com), ClinicOS (Fikkal Hospital),
and production OCR+LLM finance automation (500,000+ documents).

## Tech

React 18 + Vite. No other runtime dependencies.

## Run locally

```bash
npm install
npm run dev      # local development
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Deploy (single target: Vercel)

This repo deploys to **one** Vercel project only. Do not create duplicate
Vercel projects or GitHub Pages deployments for the same site.

1. Import this GitHub repo into Vercel (framework preset: Vite,
   build `npm run build`, output `dist` — already in `vercel.json`).
2. In the Vercel project: **Settings → Domains → Add** the custom domain
   (apex, e.g. `example.com`) and `www.example.com`.
3. At the domain registrar (Namecheap): **Domain List → Manage → Advanced DNS**
   - `A` record, host `@`, value `76.76.21.21` (use the exact value Vercel shows)
   - `CNAME` record, host `www`, value `cname.vercel-dns.com`
     (use the exact value Vercel shows)
   - Remove any conflicting parking/redirect records for `@` and `www`.
4. Wait for DNS propagation; Vercel issues HTTPS automatically.
5. Set the apex domain as primary and redirect `www` to it (or vice versa)
   in Vercel domain settings.
6. Delete/ignore older duplicate deployments (extra Vercel projects,
   GitHub Pages) so only this project serves the site.

## Content rules

- Only real, verifiable claims and products. No invented testimonials,
  project counts or satisfaction percentages.
- No personal phone/email on the site; contact routes are LinkedIn and
  the founder's portfolio until a business email on the real domain exists.
- Pricing shown on the site is confirmed with the client in a free
  consultation before any payment.
