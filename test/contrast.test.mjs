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

// Giriş kutusu, seçim kutusu, onay kutusu gibi denetimlerin sınırı WCAG 1.4.11 gereği ≥ 3:1 (Premium Arayüz Rehberi 5.4).
// --border ve --border-strong süs çizgisidir (kart, ayraç); denetim sınırı --border-control kullanır.
const NON_TEXT = 3;
const CONTROL_BORDERS = ["border-control", "border-control-hover"];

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

  test(`${theme} temada denetim sınırı her yüzeyde ≥ 3:1`, () => {
    const problems = [];
    for (const fg of CONTROL_BORDERS) for (const bg of SURFACES) {
      const a = resolveColor(tokens, fg);
      const b = resolveColor(tokens, bg);
      assert.ok(a && b, `--${fg} ya da --${bg} çözülemedi`);
      const ratio = contrastRatio(a, b);
      if (ratio < NON_TEXT) problems.push(`--${fg} / --${bg}: ${ratio.toFixed(2)}:1`);
    }
    assert.deepEqual(problems, []);
  });
}

test("denetim bileşenleri sınırını süs çizgisinden değil --border-control'den alır", () => {
  // Her satır: dosya, sınırı çizen seçici. Seçicinin bildirimi var(--border) ya da var(--border-strong) içermemeli.
  const controls = [
    ["input/input.module.css", ".input {"],
    ["textarea/textarea.module.css", ".control {"],
    ["select/select.module.css", ".trigger {"],
    ["checkbox/checkbox.module.css", ".visual {"],
    ["radio-group/radio-group.module.css", ".mark {"],
    ["search-field/search-field.module.css", ".shell {"],
    ["combobox/combobox.module.css", ".control {"],
    ["number-field/number-field.module.css", ".control {"],
    ["number-input/number-input.module.css", ".control {"],
    ["money-input/money-input.module.css", ".control {"],
    ["date-picker/date-picker.module.css", ".trigger {"],
    ["otp-input/otp-input.module.css", ".input {"],
    ["mention-input/mention-input.module.css", ".field {"],
    // Bloklarda kendi çizilen kutular (kupon, e-posta, şifre, hücre girişi, satır seçimi)
    ["action-morph/action-morph.module.css", ".field {"],
    ["cart-drawer/cart-drawer.module.css", ".couponRow input {"],
    ["checkout-summary/checkout-summary.module.css", ".promoRow input {"],
    ["color-picker/color-picker.module.css", ".field {"],
    ["hero-signup/hero-signup.module.css", ".field {"],
    ["invoice-studio/invoice-studio.module.css", ".cell input, .note textarea {"],
    ["market-terminal/market-terminal.module.css", ".field input {"],
    ["password-field/password-field.module.css", ".shell {"],
    ["password-strength/password-strength.module.css", ".shell {"],
    ["settings-command/settings-command.module.css", ".trigger {"],
    ["settings-command/settings-command.module.css", ".paletteInput {"],
    ["site-footer/site-footer.module.css", ".newsletterRow {"],
    ["sortable-data-table/sortable-data-table.module.css", ".selectBox {"],
    ["team-members/team-members.module.css", ".tagBox {"],
    ["wallet-card/wallet-card.module.css", ".money input {"],
  ];
  const problems = controls.flatMap(([file, selector]) => {
    const source = readFileSync(path.join(root, "registry/components", file), "utf8");
    const start = source.indexOf(`\n${selector}`);
    if (start < 0) return [`${file}: ${selector} bulunamadı`];
    const rule = source.slice(start, source.indexOf("}", start));
    return /var\(--border(-strong)?\)/.test(rule) ? [`${file} ${selector}`] : [];
  });
  assert.deepEqual(problems, []);
});
