/**
 * Pure color science utilities (WCAG 2.1 luminance, contrast, alpha compositing).
 * Zero external dependencies — deterministic output across all platforms.
 */

const HEX_PATTERN = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

/**
 * Checks whether a string is a valid 6- or 8-digit hex color.
 * @param {string} hex
 * @returns {boolean}
 */
export function isValidHex(hex) {
  return typeof hex === 'string' && HEX_PATTERN.test(hex);
}

/**
 * Normalizes a hex color to uppercase #RRGGBB or #RRGGBBAA.
 * @param {string} hex
 * @returns {string}
 */
export function normalizeHex(hex) {
  if (!isValidHex(hex)) {
    throw new TypeError(`Invalid hex color: ${String(hex)}`);
  }
  return hex.toUpperCase();
}

/**
 * Converts a hex color (#RRGGBB or #RRGGBBAA) to its RGB channel tuple [0..255].
 * @param {string} hex
 * @returns {[number, number, number]}
 */
export function hexToRgb(hex) {
  const norm = normalizeHex(hex);
  return [
    parseInt(norm.slice(1, 3), 16),
    parseInt(norm.slice(3, 5), 16),
    parseInt(norm.slice(5, 7), 16),
  ];
}

/**
 * Extracts alpha channel in [0, 1] from a hex color (defaults to 1 for #RRGGBB).
 * @param {string} hex
 * @returns {number}
 */
export function getAlpha(hex) {
  const norm = normalizeHex(hex);
  if (norm.length === 7) return 1;
  return parseInt(norm.slice(7, 9), 16) / 255;
}

/**
 * Converts a decimal byte [0..255] to a 2-digit uppercase hex string.
 * @param {number} value
 * @returns {string}
 */
function byteToHex(value) {
  return Math.max(0, Math.min(255, Math.round(value)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();
}

/**
 * Applies an alpha channel to a base hex color, returning #RRGGBBAA.
 * Accepts either a float in [0, 1] or a 2-character hex string (e.g. '40').
 * @param {string} hex
 * @param {number | string} alpha
 * @returns {string}
 */
export function withAlpha(hex, alpha) {
  const norm = normalizeHex(hex).slice(0, 7);
  let alphaHex;
  if (typeof alpha === 'string') {
    if (!/^[0-9a-fA-F]{2}$/.test(alpha)) {
      throw new TypeError(`Invalid hex alpha byte: ${alpha}`);
    }
    alphaHex = alpha.toUpperCase();
  } else if (typeof alpha === 'number' && Number.isFinite(alpha)) {
    const clamped = Math.max(0, Math.min(1, alpha));
    alphaHex = byteToHex(clamped * 255);
  } else {
    throw new TypeError(`Invalid alpha value: ${String(alpha)}`);
  }
  return `${norm}${alphaHex}`;
}

/**
 * Alpha-composites a foreground hex color over an opaque background hex color.
 * @param {string} fgHex
 * @param {string} bgHex
 * @returns {string} Opaque #RRGGBB color.
 */
export function blend(fgHex, bgHex) {
  const alpha = getAlpha(fgHex);
  const [fr, fg, fb] = hexToRgb(fgHex);
  const [br, bg, bb] = hexToRgb(bgHex);
  const r = fr * alpha + br * (1 - alpha);
  const g = fg * alpha + bg * (1 - alpha);
  const b = fb * alpha + bb * (1 - alpha);
  return `#${byteToHex(r)}${byteToHex(g)}${byteToHex(b)}`;
}

/**
 * Linearly interpolates between two hex colors in sRGB space.
 * weight = 0 returns hexA; weight = 1 returns hexB.
 * @param {string} hexA
 * @param {string} hexB
 * @param {number} weight
 * @returns {string}
 */
export function mix(hexA, hexB, weight) {
  const t = Math.max(0, Math.min(1, weight));
  const [ar, ag, ab] = hexToRgb(hexA);
  const [br, bg, bb] = hexToRgb(hexB);
  const r = ar + (br - ar) * t;
  const g = ag + (bg - ag) * t;
  const b = ab + (bb - ab) * t;
  return `#${byteToHex(r)}${byteToHex(g)}${byteToHex(b)}`;
}

/**
 * Computes WCAG 2.1 relative luminance for an opaque hex color.
 * @param {string} hex
 * @returns {number} Value in [0, 1].
 */
export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const s = channel / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Computes WCAG 2.1 contrast ratio between a foreground and background color.
 * Translucent foregrounds are alpha-composited over the background first.
 * @param {string} fgHex
 * @param {string} bgHex
 * @returns {number} Ratio in [1, 21].
 */
export function contrastRatio(fgHex, bgHex) {
  const opaqueBg = normalizeHex(bgHex).slice(0, 7);
  const effectiveFg = getAlpha(fgHex) < 1 ? blend(fgHex, opaqueBg) : normalizeHex(fgHex).slice(0, 7);
  const l1 = relativeLuminance(effectiveFg);
  const l2 = relativeLuminance(opaqueBg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}
