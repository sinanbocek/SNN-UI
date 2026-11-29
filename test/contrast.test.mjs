// Kontrast testi: yazı rengi değişkenleri her yüzeyde WCAG AA (4,5:1) eşiğini geçer.
// Vaka: --text-muted beyazda 4,1:1, soluk yüzeyde 3,9:1 çıkıyordu (2026-11-29, Premium Arayüz Rehberi 5.4 karşılaştırması).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AA_TEXT, contrastRatio, parseColor, readTokens, resolveColor } from "../scripts/contrast.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(path.join(root, "registry/foundation/snn-foundation.css"), "utf8");

const TEXT = ["foreground", "text-secondary", "text-muted", "success", "warning", "danger"];
const SURFACES = ["background", "surface", "surface-raised", "surface-muted"];

test("hesap bilinen oranları verir", () => {
  assert.equal(Math.round(contrastRatio(parseColor("#ffffff"), parseColor("#000000"))), 21);
  assert.equal(contrastRatio(parseColor("#777777"), parseColor("#ffffff")).toFixed(2), "4.48");
  // OKLCH beyaz ve siyah
  assert.equal(Math.round(contrastRatio(parseColor("oklch(100% 0 0)"), parseColor("oklch(0% 0 0)"))), 21);
  // Saydam renk düz renk sayılmaz
  assert.equal(parseColor("oklch(80% 0 0 / .13)"), null);
});

test("dedektör eşik altındaki gri yazıyı yakalar", () => {
  const tokens = readTokens(":root { --surface: oklch(100% 0 0); --text-muted: oklch(59% 0 0); }", ":root");
  assert.ok(contrastRatio(resolveColor(tokens, "text-muted"), resolveColor(tokens, "surface")) < AA_TEXT);
});

for (const [theme, tokens] of [
  ["açık", readTokens(css, ":root")],
  ["koyu", { ...readTokens(css, ":root"), ...readTokens(css, ':root[data-theme="dark"]') }],
]) {
  test(`${theme} temada her yazı rengi her yüzeyde ≥ 4,5:1`, () => {
    const problems = [];
    for (const fg of TEXT) for (const bg of SURFACES) {
      const a = resolveColor(tokens, fg);
      const b = resolveColor(tokens, bg);
      assert.ok(a && b, `--${fg} ya da --${bg} çözülemedi`);
      const ratio = contrastRatio(a, b);
      if (ratio < AA_TEXT) problems.push(`--${fg} / --${bg}: ${ratio.toFixed(2)}:1`);
    }
    assert.deepEqual(problems, []);
  });
}
