// Builds the static web deploy for Neve Mobile.
//
// Neve Mobile is a native React Native application (Firebase native SDK,
// react-native-maps, background geolocation) with no web target, so there is
// nothing to bundle for the browser. This script copies the static landing
// page in `web/` into the `dist/` publish directory expected by Netlify.

import {cp, mkdir, rm} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'web');
const output = resolve(root, 'dist');

await rm(output, {recursive: true, force: true});
await mkdir(output, {recursive: true});
await cp(source, output, {recursive: true});

console.log('Static web deploy written to dist/');
