import { copyFile, cp, mkdir, rename, rm } from 'node:fs/promises';

const source = new URL('../site/', import.meta.url);
const landing = new URL('../coming-soon/', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const docs = new URL('../docs/', import.meta.url);
const fullSite = process.argv[2] === '--full';

await rm(dist, { recursive: true, force: true });
await cp(fullSite ? source : landing, dist, { recursive: true });

if (!fullSite) {
  await mkdir(new URL('assets/', dist), { recursive: true });
  const sharedFiles = [
    '.nojekyll', 'CNAME', 'robots.txt', 'sitemap.xml', 'splash.css', 'splash.js',
    'assets/logo.png', 'assets/favicon.png', 'assets/apple-touch-icon.png', 'assets/social-share.png',
  ];
  await Promise.all(sharedFiles.map(path => copyFile(new URL(path, source), new URL(path, dist))));
}

await rm(docs, { recursive: true, force: true });
await rename(dist, docs);
console.log(fullSite ? 'Built full site in docs/' : 'Built coming-soon page in docs/');
