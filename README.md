# Real Black Trading & Project

A static single-page website for Real Black Trading & Project. Use Node.js 22 or newer.

```sh
npm run dev
npm run build
npm run preview
```

Both preview commands serve http://localhost:3000, so run them one at a time. The development server serves `site/` and the production preview serves `docs/`. Use `PORT=3001 npm run preview` to run both at once.

## GitHub Pages

The pre-launch build uses `coming-soon/index.html` and copies the brand assets and domain files from `site/`. Run `npm run build` and commit the generated `docs/` output to update the public page.

Use `npm run dev` to view the full website in `site/`. To prepare the full site for launch, run `npm run build:full` and commit the generated `docs/` output. Both builds stage the files in `dist/` and rename it to `docs/`.

The Pages source is **Deploy from a branch**, with branch **main** and folder **/docs**. The build copies `site/CNAME` to `docs/CNAME`, keeping `realblacktradingnproject.co.za` in the published output.

## Enquiries and imagery

The enquiry form prepares a message for `info@realblacktradingnproject.co.za` in the visitor's email app. The website also provides the address as a direct email link. The brand assets came from the supplied archive. The architectural and industrial imagery is illustrative.
