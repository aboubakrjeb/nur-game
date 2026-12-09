// Copies the web game (the folder above this one) into www/, which Capacitor packs into the Android and iOS apps.
// Only the files the game needs are copied; README, SQL and other tooling stay out of the app.
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..');
const www = join(here, 'www');
const keep = /\.(html|js|css|png|svg|webmanifest|mp3|ogg|jpg|webp)$/;
const skip = new Set(['sw.js']); // the native app ships its files inside, so it needs no service worker

rmSync(www, { recursive: true, force: true });
mkdirSync(www);
for (const f of readdirSync(site, { withFileTypes: true })) {
  if (f.isFile() && keep.test(f.name) && !skip.has(f.name)) cpSync(join(site, f.name), join(www, f.name));
}
cpSync(join(site, 'fonts'), join(www, 'fonts'), { recursive: true });
console.log('Copied the game into', www);
