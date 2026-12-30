import { mkdir, readdir, copyFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const output = join(root, 'www');
const allowed = /\\.(html|svg|css|js|png|jpe?g|webp|gif|mp3|ogg|wav|woff2?)$/i;

await mkdir(output, { recursive: true });
const entries = await readdir(root, { withFileTypes: true });
let copied = 0;

for (const entry of entries) {
  if (entry.isFile() && allowed.test(entry.name)) {
    await copyFile(join(root, entry.name), join(output, entry.name));
    copied++;
  }
}

if (!entries.some(entry => entry.isFile() && entry.name.toLowerCase() === 'index.html')) {
  throw new Error('index.html was not found in the project root.');
}

console.log(`Prepared ${copied} local web assets for the offline Android app.`);
