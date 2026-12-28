# Nutrition Tracker landing

Static landing page for Nutrition Tracker, published to GitHub Pages at https://tracker-go.org.

- `/` — Russian (primary)
- `/en/` — English

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

Copy for both languages lives in `src/i18n/copy.ts`. Layout and sections are in `src/components/Landing.astro`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages.

One-time setup:

1. In the repo settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
2. Under **Pages → Custom domain**, enter `tracker-go.org`. `public/CNAME` already contains it.
3. DNS: `A` records for the apex to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` for `www` to `<user>.github.io`.
4. Once the certificate is issued, enable **Enforce HTTPS**.
