// Copies the static Dragon World web app into dist for Vercel and Capacitor.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(new URL('..', import.meta.url).pathname);
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const items = ['index.html','style.css','app.js','premium.js','vendor-capacitor.js','manifest.webmanifest','favicon-32.png','apple-touch-icon.png','icon-192.png','icon-512.png','privacy.html','terms.html','support.html','marketing.html','img','fonts'];
for (const it of items) fs.cpSync(path.join(root, it), path.join(out, it), { recursive: true });
console.log('dist ready:', fs.readdirSync(out).join(', '));
