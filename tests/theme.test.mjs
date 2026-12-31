import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { contrastRatio, isValidHex } from '../src/color-utils.mjs';
import { ALL_THEMES, CLASSIC_ORIGINALS, PALETTES } from '../src/palettes.mjs';
import { buildTheme } from '../src/schema-builder.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const THEMES_DIR = path.join(ROOT_DIR, 'themes');

const EXPECTED_VERSION = '0.0.4';
const VALID_FONT_STYLES = new Set(['italic', 'bold', 'underline', 'strikethrough']);

const DEPRECATED_COLOR_KEYS = [
  'editorIndentGuide.background',
  'editorIndentGuide.activeBackground',
  'extensionButton.prominentBackground',
  'extensionButton.prominentForeground',
  'extensionButton.prominentHoverBackground',
  'statusBarItem.prominentBackground',
  'statusBarItem.prominentForeground',
  'statusBarItem.prominentHoverBackground',
  'statusBarItem.prominentHoverForeground',
];

const CRITICAL_UI_PAIRS = [
  ['sideBar.foreground', 'sideBar.background'],
  ['activityBar.foreground', 'activityBar.background'],
  ['statusBar.foreground', 'statusBar.background'],
  ['tab.activeForeground', 'tab.activeBackground'],
  ['button.foreground', 'button.background'],
  ['activityBarBadge.foreground', 'activityBarBadge.background'],
  ['input.foreground', 'input.background'],
  ['editorSuggestWidget.foreground', 'editorSuggestWidget.background'],
  ['notifications.foreground', 'notifications.background'],
  ['terminal.foreground', 'terminal.background'],
  ['statusBar.debuggingForeground', 'statusBar.debuggingBackground'],
  ['statusBarItem.remoteForeground', 'statusBarItem.remoteBackground'],
  ['statusBarItem.errorForeground', 'statusBarItem.errorBackground'],
  ['statusBarItem.warningForeground', 'statusBarItem.warningBackground'],
];

const ANSI_KEYS = [
  'terminal.ansiRed',
  'terminal.ansiGreen',
  'terminal.ansiYellow',
  'terminal.ansiBlue',
  'terminal.ansiMagenta',
  'terminal.ansiCyan',
  'terminal.ansiWhite',
  'terminal.ansiBrightBlack',
  'terminal.ansiBrightRed',
  'terminal.ansiBrightGreen',
  'terminal.ansiBrightYellow',
  'terminal.ansiBrightBlue',
  'terminal.ansiBrightMagenta',
  'terminal.ansiBrightCyan',
  'terminal.ansiBrightWhite',
];

const REQUIRED_POLYGLOT_SCOPES = [
  'markup.math',
  'meta.math.block',
  'meta.formula',
  'support.function.math.tex',
  'keyword.mnemonic.assembly',
  'variable.register',
  'support.variable.glsl',
  'source.sql keyword.other.DML',
  'support.class.component.tsx',
  'comment.block.documentation',
  'text.plain',
];

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function getImageDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  // PNG: 8-byte signature + IHDR chunk (width @ 16, height @ 20)
  if (buf.length >= 24 && buf.readUInt32BE(0) === 0x89504e47 && buf.readUInt32BE(4) === 0x0d0a1a0a) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // JPEG: scan segments for SOF0 (0xFFC0) or SOF2 (0xFFC2)
  if (buf.length >= 4 && buf.readUInt16BE(0) === 0xffd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buf.readUInt16BE(offset);
      offset += 2;
      if (marker === 0xffc0 || marker === 0xffc2) {
        return { height: buf.readUInt16BE(offset + 3), width: buf.readUInt16BE(offset + 5) };
      }
      if (marker === 0xffd9 || marker === 0xffda) break;
      const segLength = buf.readUInt16BE(offset);
      offset += segLength;
    }
  }
  throw new Error(`Unsupported or corrupted image format: ${filePath}`);
}

test('Manifest integrity (package.json v0.0.4, 10 themes)', () => {
  const pkg = readJson(path.join(ROOT_DIR, 'package.json'));

  for (const field of ['name', 'version', 'publisher', 'license', 'displayName', 'description']) {
    assert.equal(typeof pkg[field], 'string', `Missing or invalid string field "${field}"`);
    assert.ok(pkg[field].trim().length > 0, `Field "${field}" must not be empty`);
  }

  assert.equal(pkg.version, EXPECTED_VERSION, `Expected version "${EXPECTED_VERSION}"`);
  assert.equal(typeof pkg.engines?.vscode, 'string', 'engines.vscode must be defined');
  assert.equal(pkg.id, undefined, 'Non-standard root "id" field must be removed');
  assert.ok(pkg.galleryBanner?.color && isValidHex(pkg.galleryBanner.color), 'galleryBanner.color must be valid hex');
  assert.equal(pkg.galleryBanner?.theme, 'dark', 'galleryBanner.theme must be "dark"');

  assert.ok(pkg.icon, 'package.json must define icon');
  const iconPath = path.join(ROOT_DIR, pkg.icon);
  assert.ok(fs.existsSync(iconPath), `Icon file missing: ${pkg.icon}`);
  const iconDims = getImageDimensions(iconPath);
  assert.ok(
    iconDims.width >= 128 && iconDims.height >= 128,
    `Icon too small (${iconDims.width}x${iconDims.height}); Marketplace recommends >= 128x128`,
  );
  assert.ok(
    iconDims.width <= 1024 && iconDims.height <= 1024,
    `Icon exceeds Marketplace max 1024x1024 (${iconDims.width}x${iconDims.height})`,
  );

  const contributed = pkg.contributes?.themes;
  assert.ok(Array.isArray(contributed), 'contributes.themes must be an array');
  assert.equal(contributed.length, 10, `Expected exactly 10 contributed themes, got ${contributed.length}`);
  assert.equal(contributed.length, ALL_THEMES.length, 'contributes.themes must match ALL_THEMES count');

  for (const meta of ALL_THEMES) {
    const entry = contributed.find((item) => item.id === meta.id);
    assert.ok(entry, `Missing contributes.themes entry for id "${meta.id}"`);
    assert.equal(entry.label, meta.name, `Label mismatch for "${meta.id}"`);
    assert.equal(entry.uiTheme, meta.uiTheme, `uiTheme mismatch for "${meta.id}"`);
    assert.equal(entry.path, `./themes/${meta.filename}`, `Path mismatch for "${meta.id}"`);
    assert.ok(fs.existsSync(path.join(ROOT_DIR, entry.path)), `Theme file missing: ${entry.path}`);
  }
});

test('Classic originals preservation (3 themes)', () => {
  assert.equal(CLASSIC_ORIGINALS.length, 3, 'Expected 3 preserved original themes');

  for (const orig of CLASSIC_ORIGINALS) {
    const origPath = path.join(THEMES_DIR, orig.filename);
    assert.ok(fs.existsSync(origPath), `Original theme missing: ${orig.filename}`);
    const theme = readJson(origPath);
    assert.ok(theme.colors && Object.keys(theme.colors).length > 0, `${orig.filename} must have non-empty colors`);
    assert.ok(
      Array.isArray(theme.tokenColors) && theme.tokenColors.length > 0,
      `${orig.filename} must have non-empty tokenColors`,
    );
    for (const [key, value] of Object.entries(theme.colors)) {
      assert.ok(isValidHex(value), `[${orig.id}] Invalid hex for colors["${key}"]: ${value}`);
    }
  }
});

test('Build determinism and sync (4 Modern + 3 Fusion)', () => {
  assert.equal(PALETTES.length, 7, 'Expected 7 compiled palettes (4 Modern + 3 Fusion)');

  for (const palette of PALETTES) {
    const themePath = path.join(THEMES_DIR, palette.meta.filename);
    assert.ok(fs.existsSync(themePath), `Missing compiled theme: ${palette.meta.filename}`);
    const actual = fs.readFileSync(themePath, 'utf8');
    const expected = `${JSON.stringify(buildTheme(palette), null, 2)}\n`;
    assert.equal(actual, expected, `Theme "${palette.meta.filename}" is out of sync with src/`);
  }
});

test('Schema & polyglot coverage for all 7 compiled themes', () => {
  for (const palette of PALETTES) {
    const theme = readJson(path.join(THEMES_DIR, palette.meta.filename));

    assert.equal(theme.$schema, 'vscode://schemas/color-theme');
    assert.equal(theme.semanticHighlighting, true);
    assert.ok(['dark', 'hcDark'].includes(theme.type), `Invalid theme type: ${theme.type}`);
    assert.equal(theme.name, palette.meta.name);

    const colorEntries = Object.entries(theme.colors ?? {});
    assert.ok(colorEntries.length >= 500, `Expected >= 500 UI colors in ${palette.meta.id}, got ${colorEntries.length}`);

    for (const [key, value] of colorEntries) {
      assert.ok(isValidHex(value), `[${palette.meta.id}] Invalid hex for colors["${key}"]: ${value}`);
      assert.ok(!DEPRECATED_COLOR_KEYS.includes(key), `[${palette.meta.id}] Deprecated color key used: "${key}"`);
    }

    const semanticEntries = Object.entries(theme.semanticTokenColors ?? {});
    assert.ok(
      semanticEntries.length >= 45,
      `Expected >= 45 semanticTokenColors in ${palette.meta.id}, got ${semanticEntries.length}`,
    );

    for (const [token, spec] of semanticEntries) {
      if (typeof spec === 'string') {
        assert.ok(isValidHex(spec), `[${palette.meta.id}] Invalid hex for semanticTokenColors["${token}"]: ${spec}`);
      } else {
        assert.ok(spec && typeof spec === 'object', `Invalid semantic token spec for "${token}"`);
        if (spec.foreground !== undefined) {
          assert.ok(
            isValidHex(spec.foreground),
            `[${palette.meta.id}] Invalid hex for semanticTokenColors["${token}"].foreground: ${spec.foreground}`,
          );
        }
      }
    }

    assert.ok(
      Array.isArray(theme.tokenColors) && theme.tokenColors.length >= 75,
      `Expected >= 75 tokenColors rules in ${palette.meta.id}, got ${theme.tokenColors?.length}`,
    );

    const allScopes = new Set();
    for (const rule of theme.tokenColors) {
      const scopes = Array.isArray(rule.scope) ? rule.scope : [rule.scope];
      assert.ok(scopes.length > 0, `[${palette.meta.id}] Empty scope in rule "${rule.name}"`);
      for (const s of scopes) {
        assert.equal(typeof s, 'string', `[${palette.meta.id}] Non-string scope in rule "${rule.name}"`);
        assert.ok(s.trim().length > 0, `[${palette.meta.id}] Blank scope in rule "${rule.name}"`);
        allScopes.add(s);
      }

      if (rule.settings?.foreground !== undefined) {
        assert.ok(
          isValidHex(rule.settings.foreground),
          `[${palette.meta.id}] Invalid token foreground in "${rule.name}": ${rule.settings.foreground}`,
        );
      }

      if (rule.settings?.fontStyle !== undefined && rule.settings.fontStyle !== '') {
        const parts = rule.settings.fontStyle.trim().split(/\s+/);
        for (const part of parts) {
          assert.ok(
            VALID_FONT_STYLES.has(part),
            `[${palette.meta.id}] Invalid fontStyle "${part}" in rule "${rule.name}"`,
          );
        }
      }
    }

    for (const requiredScope of REQUIRED_POLYGLOT_SCOPES) {
      assert.ok(
        allScopes.has(requiredScope),
        `[${palette.meta.id}] Missing required polyglot scope "${requiredScope}"`,
      );
    }
  }
});

test('WCAG 2.1 contrast audit across all 7 compiled themes (4 Modern + 3 Fusion)', () => {
  for (const palette of PALETTES) {
    const theme = readJson(path.join(THEMES_DIR, palette.meta.filename));
    const editorBg = theme.colors['editor.background'];
    const editorFg = theme.colors['editor.foreground'];
    const terminalBg = theme.colors['terminal.background'];
    const { minTokenContrast, minPrimaryContrast } = palette.meta;

    // Seamless gutter matches editor background
    assert.equal(
      theme.colors['editorGutter.background'],
      editorBg,
      `[${palette.meta.id}] editorGutter.background must match editor.background`,
    );

    // Primary foreground contrast
    const primaryCr = contrastRatio(editorFg, editorBg);
    assert.ok(
      primaryCr >= minPrimaryContrast,
      `[${palette.meta.id}] editor.foreground contrast ${primaryCr.toFixed(2)} < ${minPrimaryContrast}`,
    );

    // TextMate tokenColors contrast
    for (const rule of theme.tokenColors) {
      const fg = rule.settings?.foreground;
      if (!fg) continue;
      const cr = contrastRatio(fg, editorBg);
      assert.ok(
        cr >= minTokenContrast,
        `[${palette.meta.id}] token "${rule.name}" (${fg} on ${editorBg}) contrast ${cr.toFixed(2)} < ${minTokenContrast}`,
      );
    }

    // Semantic tokenColors contrast
    for (const [token, spec] of Object.entries(theme.semanticTokenColors)) {
      const fg = typeof spec === 'string' ? spec : spec.foreground;
      if (!fg) continue;
      const cr = contrastRatio(fg, editorBg);
      assert.ok(
        cr >= minTokenContrast,
        `[${palette.meta.id}] semantic "${token}" (${fg} on ${editorBg}) contrast ${cr.toFixed(2)} < ${minTokenContrast}`,
      );
    }

    // Terminal ANSI contrast (15 non-black colors)
    for (const ansiKey of ANSI_KEYS) {
      const fg = theme.colors[ansiKey];
      assert.ok(fg, `[${palette.meta.id}] Missing ${ansiKey}`);
      const cr = contrastRatio(fg, terminalBg);
      assert.ok(
        cr >= minTokenContrast,
        `[${palette.meta.id}] ${ansiKey} (${fg} on ${terminalBg}) contrast ${cr.toFixed(2)} < ${minTokenContrast}`,
      );
    }

    // Critical UI surface pairs >= 4.5:1 (AA normal text)
    for (const [fgKey, bgKey] of CRITICAL_UI_PAIRS) {
      const fg = theme.colors[fgKey];
      const bg = theme.colors[bgKey];
      assert.ok(fg && bg, `[${palette.meta.id}] Missing UI pair ${fgKey} / ${bgKey}`);
      const cr = contrastRatio(fg, bg);
      assert.ok(
        cr >= 4.5,
        `[${palette.meta.id}] UI pair ${fgKey} (${fg}) on ${bgKey} (${bg}) contrast ${cr.toFixed(2)} < 4.50`,
      );
    }
  }
});

test('Packaging, version sync & security hygiene', () => {
  const pkg = readJson(path.join(ROOT_DIR, 'package.json'));
  const lock = readJson(path.join(ROOT_DIR, 'package-lock.json'));
  assert.equal(lock.version, pkg.version, 'package-lock.json root version must match package.json');
  assert.equal(lock.packages?.['']?.version, pkg.version, 'package-lock.json packages[""].version must match package.json');

  const vscodeignorePath = path.join(ROOT_DIR, '.vscodeignore');
  assert.ok(fs.existsSync(vscodeignorePath), '.vscodeignore must exist');
  const ignoreLines = fs
    .readFileSync(vscodeignorePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));

  const requiredExclusions = [
    'library/**',
    '.idea/**',
    'src/**',
    'tests/**',
    '.github/**',
    '*.vsix',
    '.npmrc',
    'SECURITY.md',
    'icon1.jpg',
    'package-lock.json',
  ];
  for (const pattern of requiredExclusions) {
    assert.ok(ignoreLines.includes(pattern), `.vscodeignore must exclude "${pattern}"`);
  }

  const npmrcPath = path.join(ROOT_DIR, '.npmrc');
  assert.ok(fs.existsSync(npmrcPath), '.npmrc must exist');
  const npmrcContent = fs.readFileSync(npmrcPath, 'utf8');
  assert.match(npmrcContent, /^ignore-scripts\s*=\s*true$/m, '.npmrc must set ignore-scripts=true');
  assert.match(npmrcContent, /^audit\s*=\s*true$/m, '.npmrc must set audit=true');

  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'SECURITY.md')), 'SECURITY.md must exist');
  assert.ok(fs.existsSync(path.join(ROOT_DIR, '.github', 'workflows', 'ci.yml')), 'CI workflow must exist');
  assert.ok(fs.existsSync(path.join(ROOT_DIR, '.github', 'dependabot.yml')), 'Dependabot config must exist');
});
