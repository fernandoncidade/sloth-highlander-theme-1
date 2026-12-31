/**
 * Deterministic theme compiler CLI.
 * Usage:
 *   node src/build.mjs          Write all compiled theme JSON files to themes/
 *   node src/build.mjs --check  Verify themes/ matches compiled output and originals are intact
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLASSIC_ORIGINALS, PALETTES } from './palettes.mjs';
import { buildTheme } from './schema-builder.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const THEMES_DIR = path.join(ROOT_DIR, 'themes');
const isCheckMode = process.argv.includes('--check');

function serialize(theme) {
  return `${JSON.stringify(theme, null, 2)}\n`;
}

function main() {
  if (!isCheckMode) {
    fs.mkdirSync(THEMES_DIR, { recursive: true });
  }

  let errorCount = 0;

  if (isCheckMode) {
    for (const orig of CLASSIC_ORIGINALS) {
      const origPath = path.join(THEMES_DIR, orig.filename);
      if (!fs.existsSync(origPath)) {
        console.error(`MISSING ORIGINAL: themes/${orig.filename}`);
        errorCount += 1;
        continue;
      }
      try {
        JSON.parse(fs.readFileSync(origPath, 'utf8'));
        console.log(`OK (original): themes/${orig.filename}`);
      } catch (err) {
        console.error(`INVALID ORIGINAL JSON: themes/${orig.filename} (${err.message})`);
        errorCount += 1;
      }
    }
  }

  for (const palette of PALETTES) {
    const theme = buildTheme(palette);
    const expected = serialize(theme);
    const outPath = path.join(THEMES_DIR, palette.meta.filename);

    if (isCheckMode) {
      if (!fs.existsSync(outPath)) {
        console.error(`MISSING: themes/${palette.meta.filename}`);
        errorCount += 1;
        continue;
      }
      const actual = fs.readFileSync(outPath, 'utf8');
      if (actual !== expected) {
        console.error(`OUT OF SYNC: themes/${palette.meta.filename}`);
        errorCount += 1;
      } else {
        console.log(`OK: themes/${palette.meta.filename}`);
      }
    } else {
      fs.writeFileSync(outPath, expected, 'utf8');
      console.log(`BUILT: themes/${palette.meta.filename}`);
    }
  }

  if (isCheckMode && errorCount > 0) {
    console.error(`\n${errorCount} theme file(s) failed verification. Run "npm run build" to regenerate.`);
    process.exit(1);
  }
}

main();
