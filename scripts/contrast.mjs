// Renk değişkenlerinin kontrast oranını hesaplar (WCAG 2.2, 1.4.3).
// Kontrast testi (test/contrast.test.mjs) bu dosyayı kullanır; saf mantıktır, dosya okumaz.

/** WCAG AA: gövde metni için en düşük oran. */
export const AA_TEXT = 4.5;

function linearToSrgb(channel) {
  const c = Math.min(1, Math.max(0, channel));
  return c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;
}

/** OKLCH (L 0–1, C, H derece) → 0–1 aralığında sRGB (Björn Ottosson, OKLab). */
export function oklchToRgb(lightness, chroma, hue) {
  const rad = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(rad);
  const b = chroma * Math.sin(rad);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(linearToSrgb);
}

/** Tek bir CSS rengini sRGB'ye çevirir. Saydam (alfa) ya da tanınmayan renk için null. */
export function parseColor(value) {
  const text = value.trim();
  const hex = text.match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i);
  if (hex) {
    const digits = hex[1].length === 3 ? [...hex[1]].map(d => d + d).join("") : hex[1];
    return [0, 2, 4].map(i => parseInt(digits.slice(i, i + 2), 16) / 255);
  }
  const ok = text.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)$/);
  if (ok) {
    const lightness = Number(ok[1]) / (ok[2] ? 100 : 1);
    return oklchToRgb(lightness, Number(ok[3]), Number(ok[4]));
  }
  return null;
}

function luminance([r, g, b]) {
  const lin = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** İki sRGB rengin WCAG kontrast oranı (1–21). */
export function contrastRatio(first, second) {
  const [hi, lo] = [luminance(first), luminance(second)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** CSS metninde verilen seçicinin bloklarındaki `--ad: değer` çiftlerini toplar (yorumlar atılır). */
export function readTokens(css, selector) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const tokens = {};
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const block of clean.matchAll(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`, "g"))) {
    for (const decl of block[1].matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) tokens[decl[1]] = decl[2].trim();
  }
  return tokens;
}

/** `var(--x)` zincirini çözer ve rengi sRGB olarak döndürür; çözülemezse null. */
export function resolveColor(tokens, name, depth = 0) {
  const value = tokens[name];
  if (value === undefined || depth > 10) return null;
  const ref = value.match(/^var\(--([\w-]+)\)$/);
  return ref ? resolveColor(tokens, ref[1], depth + 1) : parseColor(value);
}
