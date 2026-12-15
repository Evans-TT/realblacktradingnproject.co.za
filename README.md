# Real Black Trading & Project

A static single-page website for Real Black Trading & Project. Use Node.js 22 or newer.

```sh
npm run dev
npm run build
npm run preview
```

Both preview commands serve http://localhost:3000, so run them one at a time. The development server serves `site/` and the production preview serves `docs/`. Use `PORT=3001 npm run preview` to run both at once.

## GitHub Pages

The build stages the contents of `site/` in `dist/` and renames it to `docs/`. The GitHub Actions workflow runs this same build and publishes `docs/` when `main` changes. Source and assets live in `site/`.

Configure **Settings → Pages → Build and deployment → Source** as **GitHub Actions**. Set the Pages custom domain to `realblacktradingnproject.co.za` and enable HTTPS once GitHub shows it is available. The build includes a `CNAME` file for branch-based publishing compatibility. GitHub Actions uses the custom domain set in the repository's Pages settings.

## Enquiries and imagery

The enquiry form prepares a message for `info@realblacktradingnproject.co.za` in the visitor's email app. The website also provides the address as a direct email link. The brand assets came from the supplied archive. The architectural and industrial imagery is illustrative.
