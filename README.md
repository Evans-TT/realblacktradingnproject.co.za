# Real Black Trading & Project

A static single-page website for Real Black Trading & Project. Use Node.js 22 or newer.

```sh
npm run dev
npm run build
npm run preview
```

Both preview commands serve http://localhost:3000, so run them one at a time. The development server serves `site/` and the production preview serves `docs/`. Use `PORT=3001 npm run preview` to run both at once.

## GitHub Pages

Source and assets live in `site/`. The build stages the contents of `site/` in `dist/` and renames it to `docs/`. After editing the site, run `npm run build` and commit both the source changes and the generated `docs/` output. GitHub Pages publishes `main:/docs` when you push.

The Pages source is **Deploy from a branch**, with branch **main** and folder **/docs**. The build copies `site/CNAME` to `docs/CNAME`, keeping `realblacktradingnproject.co.za` in the published output.

## Enquiries and imagery

The enquiry form prepares a message for `info@realblacktradingnproject.co.za` in the visitor's email app. The website also provides the address as a direct email link. The brand assets came from the supplied archive. The architectural and industrial imagery is illustrative.
