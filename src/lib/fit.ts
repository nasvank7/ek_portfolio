/**
 * Advance widths (in em) of Syne ExtraBold capitals at the `.display`
 * letter-spacing, measured in Chrome. Used to size display lines so the
 * longest line fills its container without overflowing — no measuring in
 * the browser, so there's no layout jump on load.
 */
const WIDTHS: Record<string, number> = {
  A: 1.125,
  B: 1.105,
  C: 1.281,
  D: 1.267,
  E: 1.105,
  F: 1.093,
  G: 1.305,
  H: 1.245,
  I: 0.385,
  J: 0.969,
  K: 1.171,
  L: 0.908,
  M: 1.545,
  N: 1.265,
  O: 1.295,
  P: 1.142,
  Q: 1.295,
  R: 1.197,
  S: 1.021,
  T: 1.065,
  U: 1.254,
  V: 1.125,
  W: 1.847,
  X: 1.105,
  Y: 1.035,
  Z: 1.165,
  " ": 0.275,
  ".": 0.319,
  ",": 0.268,
  "'": 0.265,
  "’": 0.268,
  "?": 0.829,
};

export function displayUnits(line: string) {
  let w = 0;
  for (const ch of line.toUpperCase()) w += WIDTHS[ch] ?? 1.15;
  return w * 1.03; // safety margin
}

/** CSS font-size that fits the longest of `lines` into `share` of the nearest size container. */
export function fitFontSize(lines: string[], maxRem: number, indentEm = 0, minRem = 2, share = 1) {
  const units = Math.max(...lines.map((l, i) => displayUnits(l) + (i % 2 ? indentEm : 0)));
  return `clamp(${minRem}rem, ${((100 * share) / units).toFixed(2)}cqi, ${maxRem}rem)`;
}
