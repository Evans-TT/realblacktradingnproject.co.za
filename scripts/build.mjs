import { cp, rename, rm } from 'node:fs/promises';

const source = new URL('../site/', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const docs = new URL('../docs/', import.meta.url);

await rm(dist, { recursive: true, force: true });
await cp(source, dist, { recursive: true });
await rm(docs, { recursive: true, force: true });
await rename(dist, docs);
console.log('Built full site in docs/');
