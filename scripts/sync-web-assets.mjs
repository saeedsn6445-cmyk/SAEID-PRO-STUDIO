import { mkdir, copyFile, rm } from 'node:fs/promises';

const files = ['index.html', 'audio-engine-v10.js', 'manifest.webmanifest', 'icon.svg'];
await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });
for (const file of files) await copyFile(file, `www/${file}`);
console.log(`Synced ${files.length} web assets into www/`);
