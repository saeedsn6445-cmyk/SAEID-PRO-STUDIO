import { mkdir, copyFile, rm } from 'node:fs/promises';

const rootFiles = [
  'index.html',
  'studio-v11.css',
  'audio-engine-v10.js',
  'manifest.webmanifest',
  'icon.svg',
  'sw.js',
  'sample-editing-engine-v10-23.js'
];
const audioModules = [
  'multilane-harmony-engine-v10-14.js',
  'studio-harmony-adapter-v10-14.js',
  'studio-harmony-ui-v10-14.js',
  'recording-library-v10-15.js',
  'recording-library-ui-v10-15.js',
  'loop-launcher-ui-v10-18.js',
  'drum-sample-bank-ui-v10-20.js',
  'instrument-lab-v10-25.js',
  'live-console-v10-27.js',
  'performance-deck-v10-29.js'
];

await rm('www', { recursive: true, force: true });
await mkdir('www/src/audio', { recursive: true });
for (const file of rootFiles) await copyFile(file, `www/${file}`);
for (const file of audioModules) await copyFile(`src/audio/${file}`, `www/src/audio/${file}`);
console.log(`Synced ${rootFiles.length} root assets and ${audioModules.length} audio modules into www/`);
