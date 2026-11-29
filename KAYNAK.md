# Kaynak kaydı

Her parça Arc'tan alındı: `kuratlielia/arc-library`, commit **`bfdf7e8`** (2026-10-14), MIT lisansı.
Bu dosya her parçanın Arc'taki yerini ve yapılan uyarlamayı yazar. Arc güncellenince hangi parçanın neyi değiştirdiği buradan izlenir.

## Her parçada ortak uyarlamalar

1. **İçe aktarma yolu:** `@/lib/motion-tokens` → `../lib/motion-tokens`. Kurulumda bütün dosyalar `components/snn/` altında Arc'ın düzeniyle durur; yol projenin `@/` ayarına bağlı kalmaz.
2. **Kod yorumları Türkçe** (`kod-dili-standardi.md`). Yorumdaki kod adları ve tırnak içindeki örnek prop değerleri ("More actions", "12 characters" gibi) olduğu gibi kaldı. Kod, tanımlayıcı ve CSS kuralı değişmedi; her dosyada satır sayısı aynı.
3. **Kurulum yeri:** Arc `components/arc/` altına kurar; SNN-UI `components/snn/` altına kurar.

## Temel dosyalar

| Parça | Arc'taki yer | Uyarlama |
|---|---|---|
| `snn-foundation` | `registry/foundation.css` | Aşağıdaki "Renk farkları" |
| `snn-motion-tokens` | `registry/motion-tokens.ts` | Yorumlar Türkçe. Arc'taki `lib/motion-tokens.ts` yönlendirme dosyası alınmadı; tek dosya `lib/motion-tokens.ts` olarak kurulur. |

### Renk farkları (`snn-foundation.css`)

| Arc | SNN | Neden |
|---|---|---|
| `--warning: oklch(58% .18 75)` (amber), koyu: `oklch(83% .17 80)` | `oklch(50% .09 255)` (mavi-gri), koyu: `oklch(78% .08 255)` | Amber/turuncu uyarı rengi yasak (`arayuz-standardi.md` §1) |
| `data-accent="amber"` (açık, koyu, denetim dolgusu) | yok | Aynı kural |
| `data-accent="orange"` (açık, koyu, denetim dolgusu) | yok | Turuncu da kural kapsamında (ton açısı ~51–63) |
| `--arc-gradient*` (lavanta → şeftali, 7 değişken) | yok | Şeftali ucu amber aralığında (ton 55–70); ilk raftaki hiçbir bileşen kullanmıyor |
| `--series-1` … `--series-4` grafik paleti | yok | Yedek renk `#e58f00` amber; göreli renk formülü vurguya göre amber ton üretebiliyor (mavi vurguda seri 3 ≈ 74°). Grafikler 2. rafta yeniden kurulur |

Koruma: `test/amber.test.mjs` registry altındaki her CSS dosyasında amber/turuncu tonu (OKLCH açısı 50–95, doygunluk ≥ 0,03), sabit tonu olmayan göreli rengi ve `data-accent="amber|orange|yellow"` seçeneğini arar. Arc'ın özgün dosyasında 46 bulgu verir; bu dosyada 0. Sabotaj: `npm run sabotage`.

## Bileşenler (ilk raf, 19)

| Parça | Arc'taki yer | Türkçeye çevrilen ekran metni |
|---|---|---|
| `button` | `registry/components/button` | — (metin kullanıcıdan gelir) |
| `button-group` | `registry/components/button-group` | — |
| `input` | `registry/components/input` | — |
| `textarea` | `registry/components/textarea` | — |
| `select` | `registry/components/select` | Varsayılan `placeholder`: "Select an option" → "Bir seçenek seçin" |
| `checkbox` | `registry/components/checkbox` | — |
| `switch` | `registry/components/switch` | — |
| `radio-group` | `registry/components/radio-group` | — |
| `dialog` | `registry/components/dialog` | Kapat düğmesi: "Close dialog" → "Pencereyi kapat" |
| `dropdown-menu` | `registry/components/dropdown-menu` | — |
| `popover` | `registry/components/popover` | — |
| `tooltip` | `registry/components/tooltip` | — |
| `tabs` | `registry/components/tabs` | "Scroll tabs left/right" → "Sekmeleri sola/sağa kaydır" |
| `card` | `registry/components/card` | "Close quick look" → "Hızlı bakışı kapat" |
| `toast` | `registry/components/toast` | "Dismiss notification" → "Bildirimi kapat" |
| `empty-state` | `registry/components/empty-state` | — |
| `skeleton` | `registry/components/skeleton` | Varsayılan `label`: "Loading content" → "İçerik yükleniyor" |
| `pagination` | `registry/components/pagination` | "Pagination" → "Sayfalama", "Previous page" → "Önceki sayfa", "Page N" → "Sayfa N", "Next page" → "Sonraki sayfa" |
| `search-field` | `registry/components/search-field` | "Clear search" → "Aramayı temizle" |

## Plandan sapma: `metric-card` alınmadı

Plan §6.4 ilk rafa 20 bileşen yazar; `metric-card` A sınıfı sayılmıştı (`docs/arc-siniflandirma.md`).
Ölçüm (2026-10-14): Arc'ın kurulum kaydında `metric-card`, `animated-counter` bileşenini de getirir.
`animated-counter` sayıyı `Intl.NumberFormat` ile ve varsayılan `locale = "en-US"` ile biçimler (`1,234`); `metric-card` de değeri virgülü atarak okur.
İkisi de B sınıfıdır (`giris-alanlari-standardi.md`). Sınıflandırma taraması yalnız bileşenin kendi klasörüne bakmıştı, bağımlılığı görmemişti.
`metric-card` 2. rafta ABACUS ile gelir.

## Ortak parçalar (Pro-esinlenme bileşenleri için)

| Parça | Kaynak | Not |
|---|---|---|
| `save-bar` | Arc'tan alınmadı; sıfırdan yazıldı | Arc Pro settings-page'den esinlenildi; kod okunmadı; tarif: docs/tarifler/settings-page.md. Sayı düz metin olarak değişir; Arc'ın `slot-text` / `animated-counter` bileşenleri kullanılmadı (B sınıfı). Kısayol `event.code` ile okunur (`toLowerCase` yok). |

## Ortak parçalar: Arc'tan uyarlananlar (Pro-esinlenme bileşenleri için)

Arc commit'i `bfdf7e8`. Ortak uyarlamalar (içe aktarma yolu, Türkçe yorum, kurulum yeri) yukarıdaki üç madde gibidir; satır sayısı korunmuştur (aşağıda belirtilen yerler dışında).

| Parça | Arc'taki yer | Uyarlama |
|---|---|---|
| `badge` | `registry/components/badge` | Yalnız yorumlar Türkçe. |
| `breadcrumb` | `registry/components/breadcrumb` | `@/lib/arc-provider` içe aktarması kalktı: `ArcLink` yerine düz `<a>` (SNN-UI'de `arc-provider` yok; yönlendirici bağlantısı gerekirse proje `onClick` kullanır). Varsayılan `ariaLabel`: "Breadcrumb" → "Yol izi". |
| `progress` | `registry/components/progress` | Varsayılan `aria-label`: "Progress" → "İlerleme". Sayaç `Math.round` ile düz yüzde yazar; `Intl` yok. |
| `segmented-control` | `registry/components/segmented-control` | Yalnız yorumlar Türkçe. |
| `drawer` | `registry/components/drawer` | Yorumlar Türkçe; "Close drawer" → "Çekmeceyi kapat". |
| `combobox` | `registry/components/combobox` | **B sınıfı, ABACUS'a bağlandı.** Süzmedeki iki `toLocaleLowerCase` yerine `text.searchKey` (`import { text } from "@snn/abacus-core"`). "İstanbul", "Istanbul", "istanbul" aynı sonucu bulur. Varsayılan metinler: "Search or select…" → "Ara ya da seç…", "No matches found" → "Eşleşme bulunamadı", "Clear selection" → "Seçimi temizle", "{label} options" → "{label} seçenekleri". İki satır eklendi (içe aktarma, açıklama yorumu). |
| `avatar` | `registry/components/avatar` | **B sınıfı, ABACUS'a bağlandı.** Baş harf `toUpperCase` yerine `text.upper` ("ismail" → "İ"). `@/lib/arc-provider` içe aktarması kalktı: `ArcImage` (fill) yerine düz `<img>`; doldurma davranışı CSS ile verildi (`position: absolute; inset: 0; width/height: 100%`). Durum etiketi Türkçe: "online/offline" → "çevrimiçi/çevrimdışı" (`statusLabel`). |

**ABACUS bağımlılığı.** Kayıttaki npm bağımlılığı `@snn/abacus-core@github:sinanbocek/SNN-Abacus-Core#semver:^5.0.0` biçimindedir; `shadcn add` bunu `npm install` ile kurar ve proje `package.json`'ına `"@snn/abacus-core": "github:…#semver:^5.0.0"` yazar. Düz `@snn/abacus-core` adı npm'de olmadığı için 404 verir (2026-10-15 ölçüldü). Paket ham TypeScript sunar; boş Vite + React 19 + TS projesinde `tsc -b && vite build` geçti.

## Bloklar (Arc Pro esinlenmesi, temiz oda)

Bu parçalar Arc'tan alınmadı; tariflerinden sıfırdan yazıldı (`arayuz-standardi.md` §2.1). Yazan oturum uiarc.dev Pro sayfalarını açmadı, Pro kodu okunmadı. Katalogdaki parçalardan kurulur (`registryDependencies`).

| Parça | Kaynak kaydı | Katalog parçaları |
|---|---|---|
| `settings-page` | Arc Pro settings-page'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/settings-page.md | `avatar`, `empty-state`, `save-bar`, `skeleton` |
| `team-members` | Arc Pro team-members'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/team-members.md | `avatar`, `badge`, `button`, `empty-state`, `pagination`, `search-field`, `select`, `skeleton`, `tooltip` |
| `sidebar` | Arc Pro sidebar'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/sidebar.md | `avatar`, `badge`, `breadcrumb`, `button`, `drawer`, `popover`, `skeleton`, `tooltip` |
| `search-results` | Arc Pro search-results'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/search-results.md | `avatar`, `badge`, `button`, `checkbox`, `drawer`, `empty-state`, `pagination`, `search-field`, `select`, `skeleton` |
| `help-center` | Arc Pro help-center'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/help-center.md | `breadcrumb`, `button`, `empty-state`, `search-field`, `skeleton`, `textarea` |
| `settings-command` | Arc Pro settings-command'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/settings-command.md | `dialog`, `empty-state`, `input`, `save-bar`, `segmented-control`, `select`, `skeleton`, `switch` |
| `team-directory` | Arc Pro team-directory'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/team-directory.md | `avatar`, `button`, `empty-state`, `search-field`, `skeleton`, `tooltip` |
| `roles-permissions` | Arc Pro roles-permissions'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/roles-permissions.md | `avatar`, `button`, `checkbox`, `dropdown-menu`, `empty-state`, `skeleton`, `tooltip` |
| `inbox-triage` | Arc Pro inbox-triage'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/inbox-triage.md | `avatar`, `badge`, `button`, `empty-state`, `pagination`, `skeleton`, `tabs` |
| `release-readiness` | Arc Pro release-readiness'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/release-readiness.md | `avatar`, `button`, `checkbox`, `progress`, `skeleton`, `switch`, `tooltip` |
| `multi-step-form` | Arc Pro multi-step-form'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/multi-step-form.md | `button` |
| `week-calendar` | Arc Pro week-calendar'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/week-calendar.md | `button`, `checkbox`, `dialog`, `empty-state`, `input`, `popover`, `segmented-control`, `select`, `skeleton`, `snn-pointer-drag` |
| `availability-picker` | Arc Pro availability-picker'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/availability-picker.md | `avatar`, `button`, `empty-state`, `skeleton` |
| `project-board` | Arc Pro project-board'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/project-board.md | `avatar`, `badge`, `button`, `empty-state`, `input`, `progress`, `segmented-control`, `skeleton`, `tooltip` |
| `kanban-board` | Arc Pro kanban-board'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/kanban-board.md | `avatar`, `button`, `checkbox`, `drawer`, `empty-state`, `input`, `segmented-control`, `select`, `skeleton`, `snn-pointer-drag` |

## Grafik ve sayı bileşenleri (ABACUS'a bağlı, B sınıfı)

Arc'ın ücretsiz grafik ve sayı bileşenleri (commit `bfdf7e8`, MIT). Hepsi `Intl`, `toLocaleString`, `toFixed`, `toUpperCase` ya da `toLowerCase` kullanıyordu (`docs/arc-siniflandirma.md`, B sınıfı) ve varsayılanı `en-US` / USD idi. Burada ABACUS'a bağlandı: sayı `money.fmtDecimalGrouped`, para `money.formatMajor` / `money.compactMajor`, yüzde `money.percent`, değişim `math.percentChange`, yuvarlama `math.round`, tarih `date.*`, harf `text.upper` / `text.lower`. `locale` ve `currency` prop'ları kaldırıldı ya da ABACUS'a geçti; varsayılan para birimi TRY, ondalık ayracı virgüldür. Bağımlılık satırı avatar ile aynı: `@snn/abacus-core` `^5.0.0`.

Ortak uyarlamalar (ilk raftakilere ek):

1. **Ortak biçimleyici:** `snn-chart-format` (`registry/components/lib/chart-format.ts`). Arc'ta yok; Arc her dosyada kendi `Intl.NumberFormat` örneğini kuruyordu. `formatNumber`, `formatCompact`, `formatMoney`, `formatMoneyCompact`, `formatRatio`, `formatPercent`, `formatChange` ve çizim koordinatı için `roundTo`.
2. **Grafik renkleri:** `snn-chart-palette` (`registry/foundation/snn-chart-palette.css`). Arc'ın `--series-1…4` paleti `foundation.css` içindeydi; üçüncü rengi amberdi (ilk rafta bu yüzden alınmadı). Yeni palet: mavi, menekşe, yeşil, gül; açık ve koyu tema. `test/amber.test.mjs` bu dosyayı da tarar.
3. **Koruma:** `test/yasak-cagri.test.mjs` registry altındaki her `.ts/.tsx` dosyasında beş yasak çağrıyı arar; `test/bicim.test.mjs` biçimleyicileri ABACUS çıktısıyla karşılaştırır.
4. **Satır sonu:** `shadcn build` kaynak dosyayı olduğu gibi gömer; Windows'ta yazılan dosyalar CRLF kalırsa CI'daki LF çıktısıyla `public/r` farklı çıkar. Dosyalar LF olarak commit edilir.

| Parça | Arc'taki yer | Uyarlama |
|---|---|---|
| `animated-counter` | `registry/components/animated-counter` | `Intl.NumberFormat.formatToParts` yerine `money.fmtDecimalGrouped` ("1.234,5"); parçalama `counter-parts.ts` dosyasına ayrıldı (saf, test edilir). `locale` prop'u kaldırıldı. Bulanıklık `toFixed(2)` yerine `math.round`. İçe aktarma yolu `../lib/motion-tokens`. |
| `metric-card` | `registry/components/metric-card` | Değer yazımı `metric-card-format.ts` ile ABACUS'tan: `format` ("number" / "money" / "compact-money") ve `currency` (TRY) prop'ları eklendi, Arc'ın `prefix` yazımı yerine geçti. Değişim yönü okuması Türkçe sayıyı ("1.234,5", "%12,3") doğru okur; Arc virgülü atıp en-US okuyordu. |
| `sparkline` | `registry/components/sparkline` | `Intl.NumberFormat("en-US")` yerine `chart-format.formatNumber` (en çok 2 ondalık, "1.234,5"); `toFixed(2)` yerine `roundTo`. Değişim yönünü okuyan `amountIn` Türkçe sayıyı okur (Arc virgülü atıyordu). Ekran okuyucu metinleri Türkçe: "değerleri gez", "Son", "Nokta N / M". |
| `line-chart` | `registry/components/line-chart` | `Intl.NumberFormat("en-US")` (tam ve kısaltılmış) yerine `line-chart-format.ts` (`formatLineValue` → `formatNumber`, `formatLineTick` → `formatCompact`); `toFixed(1)` yerine `roundTo`; `toLowerCase` yerine `text.lower`. Varsayılan metinler Türkçe: "Bu aralıkta veri yok", "Tarih", "Göstermek için bir seri seçin", "Yükleniyor", "N seriden M tanesi gösteriliyor". Bu grafik `--series-*` kullanmaz (renkler vurgu ve nötr basamaklardır), palet kurulumu gerekmez. |
| `bar-chart` | `registry/components/bar-chart` | `Intl.NumberFormat("en-US")` yerine `chart-format.formatNumber(value, 0)` ("1.234"); `toFixed(2)` yerine `roundTo`; `toLowerCase` yerine `text.lower`. Varsayılan metinler Türkçe: "Günlük ortalama", "Toplam", "Gün", "Ort.", "Veri yok", "En yüksek", "En düşük", "… boyunca gez". `--series-*` kullanmaz. |
| `donut-chart` | `registry/components/donut-chart` | `Intl.NumberFormat("en-US")` (sayı ve yüzde) yerine `chart-format.formatNumber` ve `formatRatio` ("%36", sıfıra yakın pay "<%1"); `toLowerCase` yerine `text.lower`. Varsayılan metinler ve ekran okuyucu cümleleri Türkçe ("Toplam", "Diğer", "Henüz veri yok", "toplam içinde", "İçerdikleri:", "gösterildi/gizlendi"). `--series-1…4` paleti Arc'ın amberli paleti yerine `snn-chart-palette`tir. |
| `gauge` | `registry/components/gauge` | Yüzde işareti Arc'ta sayıdan sonraydı ("72%"); Türkçe yazıma göre sayıdan önce ("%72") ve CSS boşluğu buna göre taşındı. `toFixed(3)` yerine `roundTo`. Ekran okuyucu metni `value of max` yerine `value / max`, sayılar `formatNumber` ile. Eşik ve ayrıntı metinleri kullanıcıdan gelir. |
| `usage-meter` | `registry/components/usage-meter` | `Intl.NumberFormat("en-US").formatToParts` yerine `animated-counter/counter-parts.ts` (ABACUS `money.fmtDecimalGrouped`); `value.toFixed(decimals)` yerine `money.fmtDecimalGrouped(value, decimals)` (sabit ondalık, "42,5"); limit metnindeki gereksiz sıfır kuralı virgüle göre (`,0`). `toFixed(2)` bulanıklık için `roundTo`. Varsayılan metinler Türkçe: "Boş", "Limit aşımı", "Neredeyse dolu", "N aşıldı", "plan payı %N". `lucide-react` simgeleri aynen. |
| `slope-chart` | `registry/components/slope-chart` | `Intl.NumberFormat("en-US")` yerine `chart-format.formatNumber`. Ekran okuyucu ve ipucu metinleri Türkçe ("Veri yok", "aynı sıra", "N sıra yükseldi / düştü, K. sırada", "eğim grafiği", tablo başlıkları Öğe/Değişim/Sıra). CSS'teki `--series-1` artık `snn-chart-palette` dosyasından gelir. |
| `treemap` | `registry/components/treemap` | `Intl.NumberFormat("en-US")` (sayı ve yüzde) yerine `chart-format.formatNumber` ve `formatRatio` ("%12,3"); `toFixed(2)`, `toFixed(3)` yerine `roundTo`. Ekran okuyucu ve ipucu metinleri Türkçe ("X içinde", "Henüz veri yok", "ağaç haritası", "… yolu", tablo başlıkları Yol/Değer/Üst öğedeki pay). CSS'teki `--series-*` artık `snn-chart-palette` dosyasından gelir. |
| `waffle-chart` | `registry/components/waffle-chart` | `Intl.NumberFormat("en-US")` yerine `chart-format.formatNumber`; paylardaki `value.toFixed(decimals) + "%"` yerine `chart-format.formatPercent(..., true)` (ABACUS `money.percent`, sabit ondalık, "%36"). Ekran okuyucu metinleri Türkçe ("Veri yok", "kare ızgara grafiği", "N hücre", "kategorileri", tablo başlıkları Kategori/Değer/Pay/Hücre). CSS'teki `--series-*` artık `snn-chart-palette` dosyasından gelir. |
| `brush-chart` | `registry/components/brush-chart` | `Intl.NumberFormat` (sayı ve kısaltma) ve `Intl.DateTimeFormat` (gün, ay, yıl, tam tarih) yerine ABACUS: `chart-format.formatNumber` / `formatCompact`, `date.format` ("long", "short", "dayMonth"), `date.dayName`, `date.monthName`; zaman damgası UTC gününe çevrilip ISO metni olarak verilir. `toFixed(1)` yerine `roundTo`; haftalık değişim `chart-format.formatChange` ("+%12,3"). Metinler Türkçe ("Henüz veri yok", "yedi günlük ortalama", "bir hafta öncesine göre", "Aralık başlangıcı/sonu", tablo başlıkları Tarih/Olay). CSS'teki `--series-*` artık `snn-chart-palette` dosyasından gelir. |
| `activity-heatmap` | `registry/components/activity-heatmap` | `Intl.DateTimeFormat` (ay, gün adı, uzun ve kısa tarih) ve `Intl.NumberFormat` yerine ABACUS: `date.format` / `date.dayName` / `date.monthName` ve `money.fmtDecimalGrouped`; `locale` prop'u kaldırıldı. Ekran metinleri Türkçe: birim "katkı" (çoğul eki yok), "N gün: 1–3 katkı", "katkı yok", "ve üzeri", "Az / Çok", "… olan günleri vurgula". Özet cümlesi Türkçe sözdizimine göre: sayı + birim + dönem ("1.284 katkı 2025 yılında"); Arc'taki "in" sözcüğü kaldırıldı. Bu bileşen `--series-*` kullanmaz. |
| `streamgraph` | `registry/components/streamgraph` | `Intl.NumberFormat("en-US")` yerine `chart-format.formatNumber`; `toFixed(1)` yerine `roundTo`. Ekran okuyucu metinleri Türkçe ("Bu aralıkta veri yok", "Tarih", "akış grafiği", "… ile … arası", "son değer", "N katman, toplam …", "katmanları"). CSS'teki `--series-*` artık `snn-chart-palette` dosyasından gelir. Yan yana duran iki doküman yorumu tek Türkçe yorumda birleştirildi. |
| `ridgeline` | `registry/components/ridgeline` | `Intl.NumberFormat("en-US")` (sayı ve yüzde) yerine `chart-format.formatNumber` ve `formatRatio`; `toFixed(2)` yerine `roundTo`. Ekran okuyucu ve ipucu metinleri Türkçe ("Medyan", "Orta yarı", "Aralık", "X ve altı: %N", "sırt çizgisi grafiği", tablo başlıkları Seri/Medyan/Birinci çeyrek/…/Adet). Arc'ta `/** */` olarak yazılmış tek satır içi yorum `//` yorumuna çevrildi. CSS'teki `--series-*` artık `snn-chart-palette` dosyasından gelir. |
| `slot-text` | `registry/components/slot-text` | `value.toLocaleString("en-US")` yerine `chart-format.formatNumber(value, 3)` (ABACUS `money.fmtDecimalGrouped`); `toFixed(2)`, `toFixed(4)` yerine `roundTo`; `LOWER.toUpperCase()` yerine her harf için ABACUS `text.upper` (i → İ, ı → I). Harf makaralarının alfabesi a–z yerine Türk alfabesi (32 harf: ç, ğ, ı, ö, ş, ü eklendi; q, w, x kaldı), böylece "İstanbul" gibi adlar da makarada döner. Başka uyarlama yok (ekran metni yok). |

## Dalga 2: Arc Pro'dan esinlenen, sıfırdan yazılan parçalar

Temiz oda (`arayuz-standardi.md` §2.1): tarif oturumu Pro sayfasına bakar, yazan oturum yalnız `docs/tarifler/<ad>.md` dosyasını okur. Arc Pro kodu okunmadı ve kopyalanmadı; hiçbir dosya Arc'tan gelmez. Sayılar ve tarihler ABACUS'tandır (`Intl`, `toFixed`, `toLowerCase` yok).

| Parça | Kaynak | Not |
|---|---|---|
| `split-bar` | Arc Pro split-bar'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/split-bar.md | Dilimler `flex-grow` ile genişler (kırpma ve yerleşim hesabı yok); dış etiket şeridi `spreadLabels` ile ayrılır (`lib/viz-utils.ts`). Metin ölçümü tuvalle değil karakter sayısından kestirilir. Yazım `split-bar-format.ts`. |
| `sankey-flow` | Arc Pro sankey-flow'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/sankey-flow.md | Yerleşim (sütun, sıra düzeltmesi, şerit uçları) saf işlev olarak `sankey-flow-format.ts` içinde; şeritler orta çizgisi kalınlıkta çizilen eğridir; noktalar SVG `animateMotion` ile. Veri değişiminde şerit geçişi `d` CSS geçişiyle yapılır (Chromium'da yumuşak, diğerlerinde anında). |
| `funnel-chart` | Arc Pro funnel-chart'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/funnel-chart.md | Band, düz basamaklar ve eğri geçişlerle SVG yolu olarak kurulur (`funnel-chart-format.ts` bantları hesaplar, saf). Düşen noktalar (adım sınırında bandı terk eden) yapılmadı; bant boyunca akan noktalar var. Veri değişiminde yol geçişi `d` CSS geçişiyle (Chromium'da yumuşak). |
| `race-bar-chart` | Arc Pro race-bar-chart'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/race-bar-chart.md | Zaman `requestAnimationFrame` döngüsüyle ilerler; sıra değişimi satır `transform` geçişiyle, eksen üst sınırı hedefe üstel yaklaşımla yumuşar. Rakamlar rakam rakam dönmez (kare başına yeniden yazılır). Üst N dışına çıkan çubuk aşağı kayıp saydamlaşır. |
| `realtime-stream` | Arc Pro realtime-stream'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/realtime-stream.md | Tuval yerine SVG; çizgi kare başına yeniden yazılır ve pencere sonu ile eksen aralığı hedefe üstel yaklaşır (yeni okuma gelince çizgi kayar, uç nokta atlamaz). Okuma sıklığı yüksek (saniyede onlarca) akışlar için tuvale geçmek gerekebilir. ABACUS'ta saniyeli saat biçimi yok: saat ve dakika `date.format(…, "time")`, saniye damgadan eklenir (ABACUS'a aday). |
| `metrics-dashboard` | Arc Pro metrics-dashboard'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/metrics-dashboard.md | `animated-counter`, `line-chart`, `segmented-control`, `button`, `skeleton` kataloğun kendi parçalarıdır (gösterge kutusu `metric-card` yerine sekme olarak yazıldı). Gösterge sekmeleri `tablist` olarak yazıldı (ok tuşları, Home/End). Ortak yazım `lib/metric-format.ts` (`snn-metric-format`). |
| `kpi-drilldown` | Arc Pro kpi-drilldown'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/kpi-drilldown.md | Kart ile ayrıntı aynı yüzey: `lib/morph-grid.tsx` (`snn-morph-grid`) motion paylaşılan düzen geçişini kullanır; açıkken ızgara `inert`. Tarifteki "düşmesi iyide düşüş yeşil, artış kırmızı" yerine arayüz standardı gereği olumsuz yön mavi-gri yazılır (kırmızı yalnız gerçek hata). Mini kart grafiği `sparkline` yerine yalın SVG yoludur (`miniLinePath`). Karşılaştır düğmesi önceki dönem çizgisini açar; kart değişimi her zaman gösterilir. |
| `metric-explorer` | Arc Pro metric-explorer'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/metric-explorer.md | Kart ile panel aynı yüzey: `lib/morph-grid.tsx` (`snn-morph-grid`). Okuma imleci `line-chart`'ın kendi artı imlecidir (kaydırıcı, ok tuşları, Home/End); okuma satırı onun `onActiveChange` çıktısını yazar. Mini kart grafiği yalın SVG yoludur (`miniLinePath`). Tarifteki "düşmesi iyi göstergede renk tersine döner" kuralı kırmızı yerine mavi-gri olarak uygulandı. |
| `revenue-explorer` | Arc Pro revenue-explorer'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/revenue-explorer.md | Ana grafik `line-chart`, fırça şeridi bu blokta yazıldı (pencere ve iki tutamaç kaydırıcıdır; aylık adım hesabı `revenue-explorer-format.ts`, saf ve test edilir). `brush-chart` yerine ayrı fırça yazıldı çünkü o tek seriye ve kendi ana grafiğine bağlı. Kayıp oranı ay kaybının ay başı toplama bölümünün aylık ortalamasıdır. |
| `mrr-waterfall` | Arc Pro mrr-waterfall'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/mrr-waterfall.md | Çubuklar SVG, yüzen çubuk yer ve yükseklik geçişi motion yayıyla; basamaklar radyo düğmesi grubudur (gezen odak, ok tuşları, Home/End). Basamak, gösterge ve ölçek hesabı `mrr-waterfall-format.ts` dosyasında (saf, test edilir). Daralma ve kayıp rengi kırmızı değil menekşedir (kırmızı yalnız gerçek hata); eksi işareti ve "-" metni yönü ayrıca söyler. |
| `cohort-retention` | Arc Pro cohort-retention'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/cohort-retention.md | Isı haritası CSS ızgarası, eğriler SVG; iki görünüm arasında hücrelerin eğrilere dönüşen geçişi yok (yerleşim yeniden kurulur). Hücre rengi vurgunun `color-mix` payıdır (yüzdeyle orantılı), segment değişiminde hücre başına gecikmeli renk geçişi vardır. Ağırlıklı ortalama ve gösterge hesabı `cohort-retention-format.ts` içinde (saf, test edilir). |
| `usage-forecast` | Arc Pro usage-forecast'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/usage-forecast.md | Tahmin ve koni hesabı `usage-forecast-format.ts` içinde (saf, test edilir); grafik SVG, bütçe tutamacı kaydırıcı rolünde HTML öğesidir (sürükleme ve klavye). Bırakınca yaylı yerleşme yok, çizgi doğrudan izler. Ölçü seçici ve uyarı kurallarının e-posta benzetimi galeride yok; kural durumu yalnız yerel anahtardır. |
| `budget-variance` | Arc Pro budget-variance'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/budget-variance.md | Çubuk bütçeye oranla çizilir (işaret ortak %100 hizasında); aşım aynı çubuğun işaret ötesindeki parçasıdır. Çubuk ve rakam geçişi CSS ile (`AnimatedCounter`). Aşım kırmızı yazıldı (bütçe aşımı gerçek hata sayıldı), altında kalma yeşil. Kalem açılışı motion ile yükseklik ve saydamlık; kapanış daha hızlı. |
| `small-multiples` | Arc Pro small-multiples'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/small-multiples.md | Paneller SVG (viewBox 100×40, yalın yumuşak çizgi yolu `miniLinePath`), imleç ve nokta HTML öğesi (çizgi gerilmesin diye); sıralama motion `layout` ile, ölçek geçişi `d` CSS geçişiyle (Chromium'da yumuşak). Büyüme, trend, sıralama ve ölçek hesabı `small-multiples-format.ts` içinde (saf, test edilir). Düz seri kısmen sönük gösterim anahtarı yalnız panel saydamlığını azaltır. |
| `line-replay` | Arc Pro line-replay'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/line-replay.md | Oynatma tek bir zaman değerini `requestAnimationFrame` ile ilerletir; her karede çizgi, alan, imleç, uç etiketi ve okuma yeniden çizilir (tarifteki gibi doğrudan DOM yazımı değil, React durumu). Başa sarma ve atlama anlıktır (yaylı süzülme yok). Sorun anı üçgen simge ve mavi-gri (`--warning`) ile işaretlenir. Etki hesabı ve ara değer `line-replay-format.ts` içinde (saf, test edilir). ABACUS'ta saniyeli saat biçimi yok (ABACUS'a aday). |
| `market-terminal` | Arc Pro market-terminal'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/market-terminal.md | Grafik tuval yerine SVG (yaklaşık yüz mum için yeterli; binlerce mumda tuval gerekir). Yakınlaştırma, kaydırma ve savurma işaretçi olaylarıyla (iki parmak: iki işaretçi aralığı); dönem geçişi görünümü sona alır (yumuşak geçiş yok). Tam ekran düğmesi yapılmadı. Fiyat ekseni, ortalama, görünüm penceresi, emir doğrulama ve yazım `market-terminal-format.ts` içinde (saf, test edilir). ABACUS'ta saniyeli saat biçimi yok (ABACUS'a aday). |
| `journey-flow` | Arc Pro journey-flow'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/journey-flow.md | Şema `sankey-flow` bileşenidir (tarif de bunun hazır panelli uygulaması olduğunu söyler); bu blok kanal seçici, başlık toplamı, yan panel ve akış tablosunu ekler. `sankey-flow`'a seçili düğüm (tıklama / Enter sabitler, Esc kaldırır), `bare` (başlık gizleme) ve `muted` düğüm eklendi. Panel hesabı `journey-flow-format.ts` içinde (saf, test edilir). Tarifteki "ilk aşamaya payı" metni Türkçe ek almaması için "İlk aşamanın payı %6,0" olarak yazıldı. |
| `invoice-studio` | Arc Pro invoice-studio'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/invoice-studio.md | Tablo `role=table` ile yazıldı, satırlar motion yükseklik geçişiyle girer ve çıkar. Toplam, ekran okuyucu için tek cümlelik canlı bir çıktıdır; görsel rakamlar (`AnimatedCounter`) gizlidir. Hesap, doğrulama ve alan yazımı `invoice-studio-format.ts` içinde (saf, test edilir). Belge tarihi ve vade alanı yapılmadı (tarifte "varsa"). |
| `pricing-calculator` | Arc Pro pricing-calculator'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/pricing-calculator.md | Seçim çerçevesi ve "Önerilen" rozeti motion paylaşılan düzen öğeleridir (kartlar arasında yayla kayar). Koltuk durakları, plan sınırları ve özellik eşikleri `pricing-calculator-format.ts` içinde saf işlevlerle hesaplanır (test edilir). Kullanıcı bir planı elle seçerse seçim, o plan hâlâ satılıyorsa korunur; yoksa önerilene döner. |
| `usage-pricing` | Arc Pro usage-pricing'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/usage-pricing.md | Plan adı `slot-text` ile harf harf döner; özellik satırları motion ile yükseklik ve saydamlıkla girip çıkar, kart yüksekliği `layout` ile uyum sağlar. Tarifteki "plan ölçeği" dekoratif çubuk olarak plan sırasını gösterir (ekran okuyucudan gizli). Öneri, döküm ve geçiş işareti hesabı `usage-pricing-format.ts` içinde (saf, test edilir). Tarifteki "iki plan karşılaştırmalı özellik" bir önceki plana göre "yeni" etiketi olarak yapıldı. |

## Dalga 3: Arc Pro'dan esinlenen vitrin ve satış blokları

Temiz oda (`arayuz-standardi.md` §2.1): tarif oturumu Pro sayfasına bakar, yazan oturum yalnız `docs/tarifler/<ad>.md` dosyasını okur. Arc Pro kodu okunmadı ve kopyalanmadı; görseller galeride kendi yer tutucumuzdur. Sayılar ve tarihler ABACUS'tandır (`Intl`, `toFixed`, `toLowerCase` yok).

| Parça | Kaynak | Not |
|---|---|---|
| `product-listing` | Arc Pro product-listing'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/product-listing.md | Süzgeç mantığı (`matches`, `visibleProducts`, `priceBounds`, `moveRange`) `product-listing-format.ts` içinde saf ve test edilir. Fiyat aralığı iki üst üste yerel aralık girdisidir (tarayıcı klavye ve dokunmayı verir). Sıralama menüsü liste kutusu açılırıdır (`aria-activedescendant`). Dar kap süzgeç sayfası katalogdaki `drawer`dır. Ortak parçalar (yer tutucu, renk örnekleri) `lib/shop-parts.tsx`. Ortak yazım: `lib/shop-format.ts`. |
| `product-detail` | Arc Pro product-detail'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/product-detail.md | Galeri, `lib/shop-parts.tsx` içindeki `SwipeTrack`tir (sürükleme, uçlarda esneme, hızlı atışta komşuya geçiş). Tükenme, kuruş hesabı ve yorum dağılımı `product-detail-format.ts` içinde (saf, test edilir). Kaplama ve boy radyo grubudur; ayrıntı bölümleri `aria-expanded` ile açılır. |
| `cart-drawer` | Arc Pro cart-drawer'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/cart-drawer.md | Sepet durumu (adet, kargo eşiği, kupon indirimi, toplam) `cart-drawer-format.ts` içinde saf ve test edilir. Uçuş, fotoğrafın ve sepet düğmesinin ekran konumundan hesaplanır ve `document.body`e taşınan ayrı bir öğeyle yapılır. Satır silme `motion` sürüklemesi (yön kilitli) ve düğme karşılığıdır. Çekmece katalogdaki `drawer`dır; adet düzenleyici `lib/shop-parts.tsx` içindeki `NumberStepper`dır. Ödeme düğmesi ile onay yuvarlağı ortak yerleşim öğesidir. |
| `checkout-summary` | Arc Pro checkout-summary'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/checkout-summary.md | Özet hesabı (indirim, kupon, vergi, toplam) `checkout-summary-format.ts` içinde saf ve test edilir. Kupon çipi, geçersiz kodda sallanan alan ve ödeme düğmesinin dört durumu bu blokta yazıldı; kupon alanı ayrı bir parça olarak çıkarılmadı. |
| `wallet-card` | Arc Pro wallet-card'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/wallet-card.md | Tutar doğrulama, hareket süzme ve grafik yolu `wallet-card-format.ts` içinde saf ve test edilir. Grafik SVG'dir; gezinme üst üste duran saydam yerel aralık girdisiyle yapılır (fare, dokunma ve ok tuşları tarayıcıdan gelir). Hesap seçici katalogdaki `dropdown-menu`, dönem `segmented-control`, arama `search-field`dir; ayrı `money-input` ve `activity-row` parçaları çıkarılmadı. |
| `payment-flow` | Arc Pro payment-flow'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/payment-flow.md | Döngü karesi (`cycleFrame`), yolda konum, yerleşim, vurgu çizgisi dolulukları ve yazımlar `payment-flow-format.ts` içinde saf ve test edilir. Duraklar ve çip SVG üstünde yüzde konumlu HTML öğeleridir (metin sarsın, şema her genişlikte ölçeklensin diye); tek `requestAnimationFrame` döngüsü yalnız değişen metni ve dönüşümü doğrudan DOM'a yazar. Hız ve duraklama üstel yaklaşımla yumuşar; döngü ekran dışında ve hız sıfırken durur. Ayrı `flow-diagram` ve `step-row` parçaları çıkarılmadı. |
| `hero-signup` | Arc Pro hero-signup'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/hero-signup.md | E-posta süzme, doğrulama iletileri ve yazım düzeltme önerisi `hero-signup-format.ts` içinde saf ve test edilir (düzeltme tablosu sık görülen alan adı hatalarıdır). Akan arka plan CSS'te vurgu renginden `color-mix` ile türetilmiş katmanlı radyal geçişlerdir; ayrı `mesh-background` ve `email-field` parçaları çıkarılmadı. Düğmenin başarıda alanı kaplayıp onaya dönüşmesi, alanın solarak onay kutusuyla yer değiştirmesi olarak yapıldı (ortak yerleşim öğesi yok). |
| `scroll-story` | Arc Pro scroll-story'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/scroll-story.md | Kaydırma konumundan adım konumu (`stepPosition`), etkin adım, sekme dolgusu ve yazımlar `scroll-story-format.ts` içinde saf ve test edilir. Sahne bileşenin içinde sabit değildir: `renderStage` ile gelir (tarifteki sahte ürün ekranı galeri örneğinde kendi verimizle çizildi). Ayrı `scroll-progress` parçası çıkarılmadı; sekmeler katalogdaki `tabs` yerine bu blokta `tablist` olarak yazıldı (dolgu çubuklu). |
| `spotlight-grid` | Arc Pro spotlight-grid'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/spotlight-grid.md | Sütun sayısı, kart kaplaması ve ışık konumu `spotlight-grid-format.ts` içinde saf ve test edilir. Kartın ayrıntıya dönüşmesi ortak yerleşim öğesidir (açılış sekmeli yay, kapanış sekmesiz); kart açıkken ortak kimliğini ayrıntıya bırakır. Dört örnek özellik (gecikme eğrisi, dağıtım sayacı, özellik anahtarı, iğnelenmiş not) galeri örneğinde kendi verimizle çizildi. Ayrı `pointer-glow` ve `expand-card` parçaları çıkarılmadı. |
| `product-gallery` | Arc Pro product-gallery'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/product-gallery.md | Tükenme, beden gezme, büyüteç kayması ve yazımlar `product-gallery-format.ts` içinde, görüntüleyicinin sığdırma, yakınlaştırma, kaydırma sınırı ve eşikleri `lib/image-viewer-format.ts` içinde saf ve test edilir. Mercek, ana fotoğrafın büyütülmüş bir kopyasını imlecin altında kaydırır (görüntü kaynağından bağımsız, yer tutucuyla da çalışır). Görüntüleyici ortak parça `lib/image-viewer.tsx`tir (`lightbox-gallery` ve `photo-grid` de kullanır); ana fotoğraf şeridi `lib/shop-parts.tsx` içindeki `SwipeTrack`tir. Ayrı `image-magnifier` ve `carousel` parçaları çıkarılmadı. |
| `lightbox-gallery` | Arc Pro lightbox-gallery'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/lightbox-gallery.md | Sütun sayısı ve fotoğrafların en kısa sütuna dağılımı `lightbox-gallery-format.ts` içinde saf ve test edilir. Görüntüleyici ortak parça `lib/image-viewer.tsx`tir (`product-gallery` ve `photo-grid` de kullanır; yuvadan büyüme ve yuvaya dönme iki ucun ekran konumundan hesaplanır, kapanış uçuşu kapanış hedefine çıkınca bitirilir). Ayrı `masonry-grid` parçası çıkarılmadı. |
| `photo-grid` | Arc Pro photo-grid'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/photo-grid.md | Seviyeler, sıkıştırmadan sütun sayısı, ok tuşuyla odak ve yazımlar `photo-grid-format.ts` içinde saf ve test edilir. Sıkıştırma iki işaretçi aralığıyla canlı ölçeklenir (yerleşim değişince sayfa kaydırması düzeltilir); görüntüleyici ortak parça `lib/image-viewer.tsx`tir. Ayrı `pinch-zoom-grid` ve `filmstrip` parçaları çıkarılmadı; küçük resim şeridi görüntüleyicinin parçasıdır ve kaydırıcı yerine düğme listesidir (geçerli olan `aria-current`). |
| `testimonial-stage` | Arc Pro testimonial-stage'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/testimonial-stage.md | Sarmalayan gezinme, baş harfler ve yazımlar `testimonial-stage-format.ts` içinde saf ve test edilir. Sekme, katalogdaki `tabs` yerine bu blokta `tablist` olarak yazıldı (kayan çizgi ortak yerleşim öğesidir); portre geçişi yön kaymalı soluk geçiştir. |
| `team-showcase` | Arc Pro team-showcase'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/team-showcase.md | İletişim satırları, maskeli telefon, sayaç ve yazımlar `team-showcase-format.ts` içinde saf ve test edilir. Kopyalama panoya yazar (`navigator.clipboard`, başarısızsa "Kopyalanamadı"); ayrı `copy-button` parçası çıkarılmadı. Yerleşim seçici katalogdaki `segmented-control`dür; dizin satırı yükseklik animasyonuyla genişler. |
| `media-player` | Arc Pro media-player'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/media-player.md | Süre yazımı, parça sırası, parça bitişi ve ses düzeyi `media-player-format.ts` içinde saf ve test edilir. Galeri örneğinde ses dosyası yoktur: her parça tarayıcıda üretilen kısa bir sinüs tonudur (WAV nesne adresi). Ayrı `slider` ve `playlist-row` parçaları çıkarılmadı; çalan işaret ortak yerleşim öğesidir. |
| `wallet-stack` | Arc Pro wallet-stack'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/wallet-stack.md | Son dört hane güvenliği, deste konumu (`placeOf`), ok ve sürükleme kararları ve yazımlar `wallet-stack-format.ts` içinde saf ve test edilir. Kart yüzleri bileşenle çizilir (görsel yok); malzeme görünümleri yalnız foundation değişkenlerinden türetilen yüzeylerdir. Ayrı `card-stack` parçası çıkarılmadı; cihaz eğimi yapılmadı. |
| `cover-flow` | Arc Pro cover-flow'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/cover-flow.md | Kart dönüşümü (`coverTransform`), momentumla oturma, sürüklemeden konum, ray tuşları ve yazımlar `cover-flow-format.ts` içinde saf ve test edilir. Ray konumu tek bir ondalık hareket değeridir; her kartın konumu, ölçeği, dönmesi, karartması ve iç görsel kayması bu değerden türer. Ayrı `depth-rail` parçası çıkarılmadı. |

## Dalga 4: Arc Pro'dan esinlenen dönüşen bileşenler

Bu parçalar Arc'tan alınmadı; tariflerinden sıfırdan yazıldı (`arayuz-standardi.md` §2.1). Yazan oturum uiarc.dev sayfalarını açmadı, Pro kodu okunmadı. Hareket yalnız `snn-motion-tokens` ve `snn-foundation` değişkenleriyle kurulur; "hareketi azalt" yolu hepsinde vardır. Son üçünde (`liquid-tab-bar`, `orbit-menu`, `data-flow`) görünüş tarife değil kendi tasarıma dayanır (SNN-UI değişkenleri, sade).

| Parça | Kaynak kaydı | Not |
|---|---|---|
| `morph-loader` | Arc Pro morph-loader'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/morph-loader.md | Dört yükleniyor biçimi (CSS) ve onay / çarpı çizimi (`motion` yol çizimi). Sayı, tarih yok. |
| `skeleton-morph` | Arc Pro skeleton-morph'tan esinlenildi; kod okunmadı; tarif: docs/tarifler/skeleton-morph.md | Kabuk `SkeletonMorph` ve blok `MorphBlock`. Çözülme sırası belge sırasından okunur. Katalogdaki `skeleton`'dan ayrı, onun yerine geçmez. |
| `action-morph` | Arc Pro action-morph'tan esinlenildi; kod okunmadı; tarif: docs/tarifler/action-morph.md | Eylem harfi `event.code` ile okunur (`toUpperCase` yok). Yazma yüzünde `morph-loader` kullanılır. Tarih biçimi yok; seçenek etiketleri uygulamadan gelir. |
| `morph-nav` | Arc Pro morph-nav'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/morph-nav.md | Arama `text.searchKey` (Türkçe harf farkı gözetmez), sonuç sayısı `money.fmtDecimalGrouped`. Katlanma eşiği kap genişliğine bağlıdır (`useElementWidth`). |
| `liquid-tab-bar` | Arc Pro liquid-tab-bar'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/liquid-tab-bar.md | Yalnız işlev tariften; görünüş sıfırdan. Rozet sayısı `animated-counter` (ABACUS). |
| `orbit-menu` | Arc Pro orbit-menu'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/orbit-menu.md | Yalnız işlev tariften; görünüş sıfırdan. Hedef seçimi imlecin açısından yapılır. Sayı, tarih yok. |
| `data-flow` | Arc Pro data-flow'dan esinlenildi; kod okunmadı; tarif: docs/tarifler/data-flow.md | Yalnız işlev tariften; görünüş sıfırdan. Tarifin ayrı `flow-diagram` parçası yazılmadı: çizim motoru `data-flow` içindedir (`payment-flow` kendi motorunu taşır; ortaklaştırma ayrı iştir). Sayaç `animated-counter`. |

## Dalga 3 cilası (2026-10-15)

Görsel denetimde (`arayuz-standardi.md` §2.2) yedi blokta bariz hata görüldü ve düzeltildi; yeni parça eklenmedi.

| Parça | Not |
|---|---|
| `snn-shop-parts` | `FramedPhoto` eklendi: oran kutusu, `object-fit: cover`, yüklenirken iskelet, odak noktası (`position`), adres yoksa ya da açılmazsa yer tutucuya dönüş. `Placeholder` simge yerine ince doku ve baş harf gösterir. Özgün yazım. |
| Galeri fotoğrafları | `playground/public/ornek-foto/` (Unsplash License, kaynaklar KAYNAK.md içinde). Yalnız galeri örneklerinde kullanılır; kataloğa girmez. |

## Giriş alanları ve tablo (issue #23, ilk dalga; ABACUS'a bağlı, B sınıfı)

Arc'ın ücretsiz deposundan alındı: `kuratlielia/arc-library`, commit **`b40c890`** (2026-10-16), MIT. Bu beş dosya grubu `bfdf7e8` ile `b40c890` arasında değişmedi (`git diff --stat` boş); kayıtta `meta.arcCommit` yine de `b40c890` yazılır (`catalog.mjs` içindeki parça başına `arcCommit`).
Talep eden: SNN-Proje-ve-Nakit-Akis-Yonetimi (nakit). Kararlar issue #23'te.

Ortak uyarlamalar (ilk raftakilere ek):

1. **Dosya düzeni Arc'ınkidir.** Her parça tek `.tsx` ve tek `.module.css`; bölme yapılmadı. Yazım ve okuma işleri test edilsin diye ayrı bir saf dosyaya (`*-format.ts`) alındı; diğer bileşenlerdeki düzen. Nakit'in 250 satır kuralı bu dosyalara uygulanmaz: proje sahibi 2026-10-16'da 250 satırı aşan katalog dosyalarını olduğu gibi kabul etti; Arc ile satır satır izlenebilirlik korunur. Bugünkü satır sayıları: `money-input.tsx` 527, `number-field.tsx` 462, `sortable-data-table.tsx` 355, `calendar.tsx` 318, `date-picker.tsx` 135 (Arc: 563, 477, 312, 313, 131).
2. **`locale` prop'u kaldırıldı.** Arc'ta varsayılan `en-US` idi. Yazım ABACUS'tan, ayraçlar Türkçe (binlik ".", ondalık ","), para birimi TRY.
3. **Koruma:** `test/bicim.test.mjs` beş biçim dosyasını ABACUS çıktısıyla karşılaştırır; `test/yasak-cagri.test.mjs` beş yasak çağrıyı arar (0 bulgu). Galeri örnekleri `playground/src/demos-inputs/`.
4. **Tür denetimi:** beş bileşen `strict` ve `noUncheckedIndexedAccess` açıkken `tsc --noEmit` ile hatasız geçti (React 19 türleri; projede TypeScript olmadığı için depo dışı geçici klasörde, 2026-10-16).

| Parça | Arc'taki yer | Uyarlama |
|---|---|---|
| `snn-use-today` | `lib/use-today.ts` | Yorumlar Türkçe; kod aynı. Arc'taki gibi `lib/` altında, `calendar` ve `date-picker` paylaşır. |
| `sortable-data-table` | `registry/components/sortable-data-table` | `Intl.Collator("en", { numeric: true })` yerine ABACUS `collate.compare` (Türkçe alfabe: ç c'den, ı i'den önce). **Fark:** ABACUS sayı içeren metni rakam rakam karşılaştırır ("Etap 10" "Etap 2"den önce gelir); Arc sayısal sıralıyordu. Hücre yazımı Arc'ta `String(value)` idi ("1234.5", İngilizce tarih); burada `sortable-data-table-format.ts`: sütuna `format` ("money" kuruş tam sayısından `money.format`, "number" `money.fmtDecimalGrouped`, "date" `date.format` "short", "text"), `currency` ve `digits` eklendi. **Eklendi:** sayfalama (`pageSize`, `page`, `defaultPage`, `onPageChange`; katalogdaki `pagination` ile; seçim bütün satırlarda tutulur, "hepsini seç" görünen sayfayı seçer; sıralama değişince 1. sayfa) ve dar ekranda kart görünümü (Arc satırı iki satıra katlıyordu; burada her kayıt kenarlıklı karttır, üstte ilk sütun ve ilk sayı sütunu (`data-lead`), altında `data-label`dan etiketli satırlar). Sayfalı ve seçimli tabloda sayı satırı ile sayfalama tek alt satırda. Ekran metinleri Türkçe: "Veri tablosu", "Gösterilecek kayıt yok", "seçili", "Seçimi temizle", "… sütununa göre sırala, şu an artan/azalan", "… sıralandı", "Tüm satırları seç". `itemName` varsayılanı "kayıt". |
| `money-input` | `registry/components/money-input` | `Intl.NumberFormat` (simge, ayraç, hane), `Intl.DisplayNames` (birim adı) ve `toUpperCase` / `toLowerCase` yerine `money-input-format.ts`: sabit birim tablosu (TRY "Türk lirası", USD "ABD doları", EUR "Euro"; ABACUS'ta yerleşik, iki haneli), yazım `money.format` / `money.formatMajor`, taslak ↔ kuruş `money.parse` / `money.formatMinorInput`, hızlı ekle `money.toMinor`, harfle arama `text.lower`. Değer Arc'taki gibi kuruş tam sayısıdır (₺12,50 → 1250). **Fark:** yapıştırma Arc'ta İngilizce ve Türkçe biçimi tahminle okuyordu; burada yalnız ABACUS'un okuduğu Türkçe biçim kabul edilir ("1,234.56" yapıştırılmaz, "Tutar okunamadı" duyurulur). Birimler `TRY | USD | EUR` (varsayılan TRY), hızlı ekle varsayılanı 100 / 500 / 1.000. Simge her birimde öndedir (Türkçe para yazımı). Ekran metinleri Türkçe: "Para birimi", "Hızlı ekle", "… ekle", "En az / En çok …", "… olmalı / olabilir", "Boş". |
| `number-field` | `registry/components/number-field` | `Intl.NumberFormat` ve `formatToParts` yerine `number-field-format.ts`: yazım `money.fmtDecimalGrouped` (en az / en çok ondalık, gruplama kapatılabilir; -1 ile 0 arasındaki eksi ayrıca yönetilir, chart-format ile aynı not), sütunlara bölme metinden, okuma `money.parseNumber`, yuvarlama `math.round`; `toFixed(2)` bulanıklık için `Math.round`. **Eklendi:** yazarken canlı gruplama `money.formatGroupedInput` (`maxDigits` ondalık sınırı; ondalık izinliyse nokta tuşu ondalık sayılır, `previous` ile) ve imleç koruma. `%` ön ek, " gün" son ek olarak verilir (mevcut `prefix` / `suffix`). Ekran metinleri Türkçe: "… değerini artır / azalt", "En çok / En az …", "en çok / en az" duyurusu. |
| `calendar` | `registry/components/calendar` | `Intl.DateTimeFormat` ve `toLocaleDateString` yerine `calendar-format.ts`: ay başlığı `date.monthName`, sütun başlıkları `date.dayName` ("Pzt" … "Paz"; Arc iki harfe kesiyordu, burada üç harf), gün etiketi `date.format` "long" + `date.dayName` "long" ("29 Ekim 2026 Perşembe"). **Hafta pazartesi başlar** (Arc pazar); ızgara, Home/End ve seçim diski buna göre. **Eklendi:** `holidays` prop'u (`{ date: "2026-10-29", name }` listesi; ABACUS tatil tutmaz, liste projeden gelir). Tatil günü uyarı tonunda (mavi-gri) yazılır, rakamın üstünde kısa çizgi çıkar, adı `title` ve ekran okuyucu etiketinde (", tatil: …"); seçimi engellemez (engellemek için `disabledDates`). Ekran metinleri Türkçe: "Bugün", "Önceki ay", "Sonraki ay". |
| `date-picker` | `registry/components/date-picker` | `Intl.DateTimeFormat` ve `formatToParts` yerine `date-picker-format.ts`: `date.format` çıktısı harf-rakam öbeklerine bölünür, her öbek yerinde döner. `format` prop'u yerine `dateStyle` ("long" → "16 Ekim 2026", "short" → "16.10.2026", "dayMonthWeekday"). `holidays` takvime geçer. Ekran metinleri Türkçe: "Tarih seçin", "… takvimi", "Temizle", "Seçilen: …", "Bir gün seçin". |

## Dosya, adım ve revizyon parçaları (issue #23, ikinci dalga)

Talep eden: nakit. Arc'tan alınanlar `kuratlielia/arc-library`, commit **`b40c890`** (2026-10-16), MIT; `revision-diff` Arc'ta yoktur, SNN-UI için yazıldı. Ortak uyarlamalar ilk dalgadakiyle aynıdır (Arc dosya düzeni, `*-format.ts` / `*-status.ts` saf dosyası ve testi, Türkçe yorum ve ekran metni, `strict` tür denetimi temiz). 250 satır kuralı uygulanmaz (sahip kararı, 2026-10-16).

| Parça | Arc'taki yer | Uyarlama |
|---|---|---|
| `file-dropzone` | `registry/components/file-dropzone` | **B sınıfı, ABACUS'a bağlandı** (`file-dropzone-format.ts`). Boyut yazımı `toFixed` yerine `unit.dataSize` ("1,5 MB"; B ve KB tam sayı, MB ve üstünde 10'un altı bir ondalık). Uzantı ve `accept` karşılaştırması `toLowerCase` yerine `text.lower` ("TEKLİF.PDF" ".pdf" kuralına uyar). Yüzde "45%" yerine `money.percent` ("%45"). Simge türüne `xls`, `xlsx`, `csv`, `odt`, `ods` belge olarak eklendi. Ekran metinleri Türkçe: "Dosya ekle", "Dosyaları buraya bırakın ya da cihazınızdan seçin", "Yüklemek için bırakın", "Kabul edilen: …", "En çok N dosya", "Yükleniyor", "Yüklendi", "Yükleme başarısız", "Yeniden dene", "Kaldır", "Dosya 10 MB sınırını aşıyor", tür ve sayı ret iletileri, duyurular. Yükleme projede kalır (`onUpload`). |
| `stepper` | `registry/components/stepper` | Nakit'in istediği `pipeline-steps` budur; ad Arc ile izlenebilsin diye `stepper` kaldı (issue #23 yorumundaki öneri). Yasak çağrı yoktu. **Eklendi:** "geri dönüldü" durumu (`returned: true`; geçerli adımdan sonra gelen, daha önce yapılmış adım): geri ok simgesi, uyarı tonu (SNN'de mavi-gri), ekran okuyucuda ", geri dönüldü". Durum kararı `stepper-status.ts` dosyasına ayrıldı (test edilir). **Sıkışık görünüm:** Arc yatay göstergeyi 30rem altında işaretlere katlıyordu; burada o eşikte adım arası boşluk da daralır, 22rem altında işaretler 24px'e iner. 10 adımlık hat 390 px telefonda tek satıra sığar. Ekran metinleri Türkçe: "İlerleme", "Tüm adımlar tamamlandı", "Adım N / M: …", "tamamlandı", "başlanmadı", "hata". |
| `revision-diff` | (Arc'ta yok; SNN-UI için yazıldı) | Arc'ın ücretsiz deposunda satır karşılaştırması yok (`image-compare`, `changelog-feed`, `comparison-table` başka işler). Arc Pro'ya bakılmadı. Anahtarlı, proje tarafından eşlenmiş satırları alır; durumlar eklendi, silindi, değişti, eşlenmedi, aynı. Üstte özet ve sayılı süzgeç düğmeleri, değişen satırda yalnız değişen alanlar "eski → yeni". Değerler ABACUS ile (`revision-diff-format.ts`: para kuruş tam sayısından, sayı, tarih). Renkler: eklendi yeşil, değişti vurgu, eşlenmedi uyarı tonu (mavi-gri), silindi gri ve üstü çizili; silmek hata değildir, kırmızı yok. Dar kapta (36rem altı) alanlar tek sütuna iner. Kayıtta `meta.arcSource` "(Arc'ta yok; SNN-UI için yazıldı)" yazılır. |

## Piyasa-Core geri bildirimi (2026-10-17)

SNN-Piyasa-Core panelinin taşınmasında (sinanbocek/SNN-Piyasa-Core PR #72–#77) dört hata bulundu ve düzeltildi. Arc commit'i değişmedi; düzeltmeler SNN-UI'nin kendi yazımıdır.

| Parça | Düzeltme |
|---|---|
| `animated-counter` | Ek ve önekteki boşluk yazıldığı gibi kalır (`.symbol { white-space: pre }`). Önce esnek kutu baştaki boşluğu yutuyordu: `suffix=" kez"` "21kez" çıkıyordu. Boşluk otomatik eklenmez; "%" gibi bitişik ek bitişik kalır. `metric-card` aynı sayacı kullandığı için o da düzeldi. |
| `avatar` | Baş harf seçimi `avatar-initials.ts` dosyasına ayrıldı (saf, test edilir). Parantez içi atılır, tire ve alt çizgi sözcük ayracıdır, yalnız harf ya da rakam baş harf olur: "trade-kasa (tarayıcı)" → "TK" (önce "T("). `text.upper` korundu. |
| `line-chart` | Yeni `baseline` seçeneği: `"zero"` (varsayılan, davranış değişmedi) ya da `"auto"` (eksen verinin aralığına oturur; düz seride aralık değerin %1'i kadar açılır). Ölçek `line-chart-scale.ts` dosyasına ayrıldı (saf, test edilir); bölümdeki kayan nokta artığı temizlendi (49,4 / 0,05). Varsayılan eksen etiketi ayrışacak kadar ondalık alır (adım 0,05 → "49,45"); önce tek ondalıkla "49,5" iki kez yazılıyordu. `snn-chart-format` içinden `COMPACT_FROM` dışa açıldı. |
| `progress` | Yüzde Türkçe yazımla: "72%" yerine "%72", hem ekrandaki sayaçta hem `aria-valuetext`'te (`gauge` ile aynı). |

## Piyasa-Core adayları (issue #26) ve bakım (2026-10-17)

Üç parça Arc'ta yok; SNN-Piyasa-Core'un tarif ettiği işlevle sıfırdan yazıldı. Piyasa-Core kodu okunmadı, kopyalanmadı.

| Parça | Arc'taki yer | Uyarlama |
|---|---|---|
| `status-card` | (Arc'ta yok; SNN-UI için yazıldı) | `metric-card` ile aynı kutu ve başlık düzeni; değer sayı yerine metin. Ton (success, warning, danger, neutral) renk, simge ve sağ üstteki etiketle birlikte söylenir; uyarı tonu mavi-gri. Değer değişince yükselerek geçer (`motion-tokens`); `live` ile ekran okuyucuya duyurulur. `metric-card`'a `value: string` eklemek yerine ayrı parça seçildi: sayaç mantığı bozulmasın. |
| `grouped-table` | (Arc'ta yok; SNN-UI için yazıldı) | Her grup bir `<tbody>`; başlık `aria-expanded` taşıyan düğme, satır sayısı ve durum rozeti gösterir. Arama `grouped-table-filter.ts` içinde ABACUS `text.searchKey` ile (test edilir); arama varken gruplar zorla açılır, "N satır eşleşti" yazılır. Görünüm `sortable-data-table` ile aynı değişkenlerden. Dar kapta (36rem altı) `optional` sütunlar gizlenir, sabit genişlikler bırakılır; tablo yana kaymaz. |
| `tree-view` | (Arc'ta yok; SNN-UI için yazıldı) | İç içe liste; açma düğmesi ile seçim düğmesi ayrı. Arama `tree-view-search.ts` içinde (test edilir): eşleşen düğümün bütün üstleri açılır, eşleşme sayısı yazılır, eşleşen parça vurgulanır. Seçili düğümün üstleri açık başlar. Arama kutusu `search-field`. |
| `ridgeline` | düzeltme | TB-001: görünüme girmeden önce eksen işaretleri 0–1 yer tutucusuna göre diziliyor, kabı 11 000 px'e taşırıyordu. Çizim başlamadan alan verinin alanına ayarlanır. |
| `morph-nav`, `skeleton-morph` | düzeltme | Yalnız tip yazımı: `PointerEvent` DOM türüne, `fade` `Transition` türüne bağlandı. Çalışma davranışı değişmedi. `npm run typecheck` artık hatasız. |

## morph-nav, fotoğraf görüntüleyicisi ve kart destesi düzeltmeleri (2026-10-17)

| Parça | Düzeltme |
|---|---|
| `morph-nav` | Kapalı çubuğun köşe yarıçapı 999 px yerine çubuk yüksekliğinin yarısı (32 px, sıkı çubukta 24 px). Önce açılış ve kapanışta yarıçap 999 ile 24 arasında doğrusal geçtiği için ilk karelerde 128 px'e kadar çıkıyor, yüzey elipse dönüyor; kenardaki logo ve eylem düğmesi köşe kırpmasının altında kalıyordu (sahip bildirdi). Görünüm kapalıyken aynı. Ölçüm: açılışın ilk 4 karesinde kırpılma vardı, şimdi hiçbir karede yok. |
| `morph-nav` (dar kap) | 400 px altındaki kapta marka adı görsel olarak gizlenir (logo kalır, ad ekran okuyucuda); çubuk aralığı daralır. Önce 390 px telefonda eylem düğmesi sağ kenarda kesiliyordu. |
| `lib/image-viewer` (`lightbox-gallery`, `photo-grid`, `product-gallery`) | Alan ölçümü geri çağrılı ref ile öğe bağlanınca başlar. Önce görüntüleyici içeriği portal ile bir kare sonra bağlandığından ilk açılışta alan ölçülmüyor, büyük fotoğraf hiç yerleşmiyor; ancak ileri/geri ile yeniden çizilince geliyordu (sahip bildirdi). Ctrl+tekerlek yakınlaştırması da aynı nedenle ilk açılışta çalışmıyordu; aynı öğeye bağlandı. |
| `wallet-stack` | Arkadaki bir karta basmak o kartı öne getirip açar (bakiye ve son hareketler altında). Önce yalnız öndeki kart tıklanıyordu; fare desteye gelince yelpaze açılıyor, görünen arka kartlara basınca hiçbir şey olmuyordu (sahip bildirdi). Klavye ve sürükleme değişmedi. |

## Arc dalga 5: düğmeler, alanlar, menüler (Arc b40c890, 2026-10-17)

Sahibin istediği 14 bileşen Arc'ın ücretsiz deposundan (MIT) uyarlandı. Hepsinde ortak uyarlamalar geçerli: içe aktarma `../lib/...`, kod ve CSS yorumları Türkçe, ekran metinleri Türkçe; tanımlayıcı, prop ve CSS sınıfı değişmedi. Davranış değişikliği yalnız aşağıda yazılanlardır. Ortak parça: `lib/use-copy-feedback.ts` (Arc `lib/use-copy-feedback.ts`, yorumlar Türkçe).

| Parça | Arc'taki yer | Uyarlama |
|---|---|---|
| `action-button` | `registry/components/action-button` | Varsayılan metinler Türkçe: "Saved" → "Kaydedildi", "Saving" → "Kaydediliyor". Yasak çağrı yoktu. |
| `confirm-morph` | `registry/components/confirm-morph` | **B sınıfı.** Metinler: Sil, Vazgeç, Siliniyor, Silindi, İşlem tamamlanamadı, Tekrar dene, Geri al, Geri yükleniyor; duyurular "İptal edildi", "İşlem geri alındı", "<sonuç>. Geri al düğmesi kullanılabilir."; gizli ipucu "Basılı tut". `confirmLabel.toLowerCase()` ile kurulan "Keep holding to delete" duyurusu sabit cümle oldu: "İşlem için düğmeyi bırakmadan basılı tutmaya devam et". Geri sayım ön eki "<işlem> in" yerine "<işlem>:" ("Siliniyor: 3"); `countdownLabel` verilirse aynen kullanılır. |
| `copy-button` | `registry/components/copy-button` | Metinler: "Kopyala", "Kopyalandı", "Başarısız", duyuru "Kopyalanamadı". Pano durumu `../lib/use-copy-feedback` (katalogda `snn-copy-feedback`). Yasak çağrı yoktu. |
| `expanding-button-group` | `registry/components/expanding-button-group` | Örnek ve prop açıklamaları Türkçe ("İleti işlemleri", "Arşivle" → "Arşivlendi"). Yasak çağrı yoktu. |
| `expanding-search` | `registry/components/expanding-search` | **B sınıfı.** Metinler: "Son aramalar", "Aramayı temizle", "“x” için sonuç yok", "Daha kısa bir sözcük deneyin ya da yazımı denetleyin.", duyuru "3 sonuç". Üç yerdeki `toLocaleLowerCase` (sıralama, vurgu, duyuru) yerine ABACUS `text.searchKey`: Türkçe harfe duyarsız. Sıralama, gruplama ve vurgu aralığı saf `expanding-search-format.ts` içinde (test: `test/expanding-search.test.mjs`). Harf katlaması uzunluğu değiştirirse sonuç bulunur ama vurgu çizilmez. |
| `floating-button-group` | `registry/components/floating-button-group` | Örnek ve prop açıklamaları Türkçe ("Pano işlemleri", "Kopyalandı"). İpucu `../tooltip/tooltip` (katalogda `tooltip`), yan ipucu için Radix tooltip doğrudan. Yasak çağrı yoktu. |
| `icon-morph` | `registry/components/icon-morph` | Ekran metni yok (simgeler `aria-hidden`). Yasak çağrı yoktu. |
| `inline-edit` | `registry/components/inline-edit` | **B sınıfı.** Metinler: "<etiket> kaydediliyor", "<etiket> kaydedildi", "<etiket> kaydet", "Düzenlemeyi iptal et", "“x” kaydedilemedi, son kaydedilen değer geri geldi. Yeniden dene", ipuçları "Düzenlemek için etkinleştirin." / "Enter kaydeder, Shift+Enter satır sonu ekler, Escape iptal eder.". İki `label.toLowerCase()` cümle kurgusu kalktı; etiket olduğu gibi kullanılır. React 19.2 `useEffectEvent` yerine yerel `useLatestCallback` (ref + `useLayoutEffect`): projelerin React tür sürümü eskiyse de derlenir; davranış aynı. |
| `mention-input` | `registry/components/mention-input` | **B sınıfı.** Metinler: "Kişiler", "Kanallar", "N kişi", "Eşleşme yok", "“x” ile eşleşen kişi yok". Eşleştirme `toLowerCase` yerine ABACUS `text.searchKey` ("cagri" → "Çağrı", "ismail" → "İsmail"); baş harf `toUpperCase` yerine `../avatar/avatar-initials`. Vurgu aralığı artık özgün metne oturuyor (eski `toLowerCase().indexOf` İ/ı'da kayabiliyordu). Mantık saf `mention-input-format.ts` içinde (test: `test/mention-input.test.mjs`). |
| `password-field` | `registry/components/password-field` | Metinler: "Parolayı göster", "Parolayı gizle". Yasak çağrı yoktu. |
| `password-strength` | `registry/components/password-strength` | Güç sözcükleri "Çok kısa / Zayıf / Orta / İyi / Güçlü"; kurallar "En az 12 karakter / Büyük ve küçük harf / En az bir rakam / En az bir simge"; "4 karakter daha", özet "Güç: Orta. 4 koşuldan 2 tanesi sağlandı.". Kural, puan ve karakter sayımı saf `password-strength-format.ts` içinde (test: `test/password-strength.test.mjs`). Yasak çağrı yoktu. |
| `reactions` | `registry/components/reactions` | Metinler: "Tepkiler", "Tepki ekle", duyuru "Beğendim eklendi. 3 tepki.", hap etiketi "…, 12 tepki, seninki dahil". Sayı yazımı `String(value)` yerine `../lib/chart-format` (`formatCompact` → "1,2B", `formatNumber`). |
| `theme-switch` | `registry/components/theme-switch` | Metinler: "Temayı değiştir", "Koyu temaya geç", "Açık temaya geç". `../button/button`. Yasak çağrı yoktu. |
| `user-menu` | `registry/components/user-menu` | **B sınıfı.** Metinler: "Müsait / Meşgul / Uzakta", "Açık / Koyu / Sistem", "Durum", "Tema", "Çıkış yap", "Çıkış yapılıyor", "Hesap menüsü, …". Baş harf `toUpperCase` yerine `avatarInitials`; yazarak atlamadaki `toLowerCase` yerine `user-menu-format.ts` içindeki `matchesTypeahead` (ABACUS `text.searchKey`; "i" → "İzinler"; test: `test/user-menu.test.mjs`). |

Uyarlama beş ayrı çalışma kopyasında paralel yapıldı (Sonnet, orta); koordinatör her birinde yasak çağrı, `@/` yolu ve satır sayısını (yorum çevirisi dışında aynı) denetledi.

## Yazı tipi takımları ve --font-mono (2026-10-17)

Arc'ta yok; SNN-UI için yazıldı. Sahip istedi.

| Parça | Uyarlama |
|---|---|
| `snn-foundation` | `--font-mono` eklendi: Geist Mono (`@fontsource-variable/geist-mono`, OFL). `code`, `kbd`, `samp`, `pre` öğeleri onu kullanır (`:where(...)`, özgüllük sıfır; bileşen kendi yazı tipini verirse o kazanır). Önce kod parçaları tarayıcının varsayılan eş genişlikli yazı tipiyle çıkıyordu. |
| `snn-font-plex` | Kurumsal: IBM Plex Sans (başlık ve gövde), IBM Plex Mono 400/500 (Plex Mono'nun değişken sürümü yok). |
| `snn-font-modern` | Modern: Plus Jakarta Sans (başlık), Inter (gövde, temelden), JetBrains Mono. |
| `snn-font-document` | Belge: Source Serif 4 (başlık), Source Sans 3, Source Code Pro. Tırnaklı başlıkta `--tracking-display: -0.01em` (temeldeki -0.03em okunurluğu düşürüyordu). Paketler 5.3.0'a sabit: 5.3.1 altı günlüktü. |
| `snn-font-soft` | Yumuşak: Manrope (başlık), DM Sans (gövde), Geist Mono (temelden). |

Her takım `:root[data-font="<anahtar>"]` altında yalnız `--font-display`, `--font-body`, `--font-mono` (Belge'de ayrıca `--tracking-display`) değiştirir; projede `snn-foundation.css`'ten sonra içe aktarılır. `@fontsource` CSS'i `unicode-range` taşıdığı için seçilmeyen takımın yazı tipi indirilmez. Hepsinde latin-ext alt kümesi var (ğ ş ı İ ve ₺ U+20BA). Galeride tipografi sayfasından seçilir; sepete eklenince AI metni kurulum ve `data-font` satırını yazar, paylaşım bağlantısına `yazi=` girer.

## Arc dalga 6: formlar, bildirimler, giriş ekranları, vitrin blokları (Arc b40c890, 2026-10-17)

Sahibin istediği 19 parça ve onların bağımlılığı `text-morph`. 18'i Arc'ın ücretsiz deposundan (MIT) uyarlandı; `login-split` ve `login-immersive` Arc Pro çeşitlerinin adından tarif edilip sıfırdan yazıldı (temiz oda). Ortak uyarlamalar geçerli: içe aktarma `../lib/...` ve `../<bileşen>/<bileşen>`, yorumlar ve ekran metinleri Türkçe, tanımlayıcı ve prop değişmedi. Arc blokları (`registry/blocks/*`) SNN-UI'de `registry/components/<ad>/` altındadır. Arc'ın örnek fotoğraf modülü (`@/lib/media`) hiçbir parçada yok; fotoğraf ve kişi bilgisi prop olur. Galeriye `@radix-ui/react-accordion` eklendi.

| Parça | Arc'taki yer | Uyarlama |
|---|---|---|
| `accordion` | `registry/components/accordion` | Yorumlar Türkçe; ekran metni yok. Yasak çağrı yoktu. |
| `avatar-group` | `registry/components/avatar-group` | Varsayılan etiket "Ekip üyeleri", taşma "ve 3 kişi daha" (`label.toLowerCase()` kurgusu kalktı). `../avatar/avatar`. |
| `billing-toggle` | `registry/components/billing-toggle` | **B sınıfı.** "Aylık", "Yıllık", "%20 indirim". `toFixed` ve `$` öneki yerine ABACUS `money.formatMajor` (TRY, ISO kodu). Fiyat hesabı saf `billing-format.ts` (test: `test/billing-toggle.test.mjs`). `../animated-counter/animated-counter`. |
| `color-picker` | `registry/components/color-picker` | **B sınıfı.** Metinler Türkçe ("Ekrandan renk seç", "Doygunluk ve parlaklık", "Ton", "Saydamlık", "Kayıtlı renkler"); WCAG "AAA / AA / AA büyük / Geçmedi". Hex `toUpperCase` → `text.upper`, okuma `toLowerCase` → `text.lower`, karşıtlık `toFixed(2)` → `money.fmtDecimalGrouped(math.round(v, 2), 2)` ("4,56:1"). Renk matematiği saf `color-picker-format.ts` (test: `test/color-picker.test.mjs`); çıplak "238, 238, 238" de okunur. `useEffectEvent` yerine yerel kanca. `../text-morph/text-morph`. |
| `empty-states` | `registry/blocks/empty-states` | Sekmeler "Sonuç yok / Bağlantı yok / Hepsi tamam / Bulunamadı", eylemler "Süzgeçleri temizle", "Yeniden dene"; çizim etiketleri Türkçe. Tekil `empty-state` bileşeninden ayrıdır. |
| `file-upload` | `registry/components/file-upload` | **B sınıfı.** Boyut `toFixed` → ABACUS `unit.dataSize` ("1,5 MB"), uzantı `toLowerCase` → `text.lower` ("TEKLİF.PDF"), yüzde "%45". Saf `file-upload-format.ts` (test: `test/file-upload.test.mjs`); `file-dropzone`'un yazımıyla aynı, bağımlılık oluşmasın diye ayrı dosyada. |
| `hero-section` | `registry/blocks/hero-section` (14 dosya) | **B sınıfı.** `Intl.NumberFormat("en-US", USD)` ve `$..K` → `money.formatMajor` / `compactMajor` (TRY), `toLocaleDateString` → `date.format`, `toLocaleString` → `money.fmtDecimalGrouped`. Gerçek şirket logoları (`/block-logos/*.svg`) ve adları kalktı: lucide simgeleri ve uydurma Türk şirketleri. Kişi fotoğrafı prop (`userName`, `userRole`, `userAvatarSrc`). Hex yazılmış şeftali/turuncu ağ renkleri (ton ≈55; amber testi yalnız OKLCH ve CSS'e bakıyor) mavi-gri yapıldı. |
| `login-centered` | `registry/blocks/login-centered` | **B sınıfı.** `toFixed(2)` → `math.round(v, 2)`; e-posta `toLowerCase` → `text.toAsciiLower` (Türkçe kural "I"yı "ı" yapıp adresi bozardı). Marka "Arc" → "SNN". `FingerprintPattern` → `Fingerprint` (galerideki lucide sürümü). |
| `login-immersive` | Arc Pro login (login-immersive) çeşidinden esinlenildi; kod okunmadı; tarif: docs/tarifler/login-immersive.md | Temiz oda. Form gövdesi ve doğrulama `login-split`ten. Cam kart `backdrop-filter`; saydamlığı azalt / yüksek karşıtlıkta düz yüzey. Fare kayması yalnız `pointerType === "mouse"`, en çok 8 px. Fotoğraf üstündeki yazı ve degrade tema bağımsız gri tonlar. |
| `login-split` | Arc Pro login (login-split) çeşidinden esinlenildi; kod okunmadı; tarif: docs/tarifler/login-split.md | Temiz oda. Ortak form `login-form.tsx`; e-posta süzme ve doğrulama iletileri saf `login-form-format.ts` (ABACUS `validate.email`, `text.toAsciiLower`; test: `test/login-forms.test.mjs`). Bölme düzeni kap genişliğine göre (768 px). Parola hata satırı formda ayrı çizilir (`password-field`'da hata yok). |
| `notification-center` | `registry/components/notification-center` | Metinler Türkçe ("Tümü / Okunmamış", "Tümünü okundu yap", "Okunanları temizle"); İngilizce çoğul kurgusu kalktı. `actor.photo` isteğe bağlı. Göreli zaman metni dışarıdan gelir. |
| `otp-input` | `registry/components/otp-input` | Hane etiketi "{etiket}, 6 haneden 2. hane". Yasak çağrı yoktu. |
| `plan-comparison` | `registry/blocks/plan-comparison` | **B sınıfı.** `$`/USD → TRY; indirim ve tutar ABACUS ile, saf `plan-comparison-format.ts` (test: `test/plan-comparison.test.mjs`). Sabit "save up to 23%" artık hesaptan: "en çok %20 indirim". |
| `radio-cards` | `registry/components/radio-cards` | Yorumlar Türkçe; ekran metni yok. |
| `sign-in` | `registry/blocks/sign-in` | **B sınıfı.** Adresten ad tahmini `text.lower` + `text.title`, e-posta `text.toAsciiLower`, eşleşme `text.searchKey`; saf `sign-in-format.ts` (test: `test/sign-in.test.mjs`). "Arc member" → "SNN üyesi". Kişiler `people` prop'u, fotoğraf yoksa baş harf. |
| `signature-pad` | `registry/components/signature-pad` | **B sınıfı.** Kısayol `toLowerCase` → `text.lower`, dışa aktarma etiketi `toUpperCase` → `text.upper`. Metinler Türkçe ("Buraya imzalayın", "PNG indir", "Geri al", "Yinele"). Varsayılan dosya adı "imza". |
| `signup-form` | `registry/blocks/signup-form` | Metinler Türkçe; parola gücü "Zayıf / Orta / İyi / Güçlü". Yeni `termsHref` / `privacyHref` (varsayılan "#"). |
| `site-footer` | `registry/blocks/site-footer` | Sütunlar "Ürün / Kaynaklar / Şirket / Destek", "Abone ol", "© yıl Örnek A.Ş.". Arc marka işareti ve SNN-UI'de olmayan `--arc-gradient-*` kalktı; geçiş `--accent` ile. |
| `text-morph` | `registry/components/text-morph` | Yorumlar Türkçe. `color-picker`'ın bağımlılığı olarak rafa girdi. |
| `toast-stack` | `registry/components/toast-stack` | Tür etiketleri "Başarılı / Bilgi / Uyarı / Hata / Sürüyor", "Bildirimi kapat". Tekli `toast` bileşeninden ayrıdır. |

Uyarlama yedi ayrı çalışma kopyasında paralel yapıldı (Sonnet, orta). Koordinatör her parçada yasak çağrı, `@/` yolu, satır sayısı ve amber taramasını kendisi yaptı; e-posta küçültmeyi ajanın elle yazdığı ASCII satırından ABACUS `text.toAsciiLower`'a çevirdi; site altlığındaki yinelenen "Yasal" sütununu "Destek" yaptı.

## Parola, tema, menü ve kart düzeltmeleri (2026-10-17)

Sahibin galeride bildirdikleri.

| Parça | Değişiklik |
|---|---|
| `password-field` | Yeni `error` özelliği: kenar kırmızı (`aria-invalid`), metin açıklamanın altında yayla açılır ve duyurulur (`role="alert"`). Arc sürümünde hata desteği yoktu; CSS'teki `aria-invalid` kuralı bağlanmamıştı. Galeri örneği kısa parolayı ve eşleşmeyen doğrulamayı alandan çıkınca uyarır. |
| `password-strength` | Yeni isteğe bağlı `generator` özelliği (varsayılan kapalı; kurulu projelerin görünümü değişmez): uzunluk sürgüsü (8–64), karakter türleri (küçük, büyük, rakam, simge; en az biri seçili kalır), yeniden üret, kopyala. Üretilen parola alana yazılır ve görünür olur. Üretim saf `generatePassword` (Web Crypto, reddetme örneklemesi, seçilen her türden en az bir karakter, Fisher-Yates karıştırma; yalnız ASCII) ve testli. Arayüz `password-generator.tsx`. Avast'ın üreticisinden yalnız işlev fikri alındı; kod ve görünüm SNN-UI'nin. |
| `card` | Hızlı bakışın açılışı kapanışın tersi oldu: panel kartın kutusunda başlar, iki kare sonra ortaya büyür. Önce açılışta panel kartın yerinde bir an bekleyip ortaya sıçrıyor, kapanışta ise kayarak dönüyordu; kapanış da kartın kutusuna 100 px kala kesiliyordu. Ölçüm: açılış 462 → 361 px yumuşak, kapanış tam kart kutusunda (732 px) biter. |
| Galeri `theme-switch` örneği | Dört çeşit adlandırıldı (Daire açılımı, Daireye çekilme, Ortadan açılma, Alttan yükselme) ve küçük bir önizleme sayfasında geçiş gerçekten oynatılır. Önce dört aynı görünen düğme vardı. |
| Galeri `dropdown-menu` örneği | Düğme sütunda tam genişliğe geriliyordu, menü bu yüzden en sağda açılıyordu; düğme artık kendi genişliğinde. |

## Parola üretici simgeye taşındı; bölmeli seçici kaydırma (2026-10-17)

Sahibin isteği: üretici seçenek paneli olmadan, göz simgesinin yanında.

| Parça | Değişiklik |
|---|---|
| `snn-password-generator` (yeni ortak parça) | `lib/password-generator.ts` (saf üretim; önce `password-strength-format.ts` içindeydi, oradan yeniden dışa aktarılır), `lib/password-generator-ui.tsx` (göz simgesiyle aynı 18 px / 1,75 çizgili yıldız simgesi, kopyala→onay simgesi, `useTypeOut` harf harf yazma kancası, seçenek paneli). |
| `password-strength` | Alttaki "Parola üret" paneli kalktı. `generator` açıkken göz simgesinin sağında yıldız düğmesi: türler ve uzunluk ekrandaki kurallardan çıkar (`setsForRules`, `generateForRules`; en az uzunluk büyükse uzatarak yeniden dener, testli). Parola soldan sağa harf harf yazılır (32 ms/harf; hareket azaltılmışsa tek seferde), ölçer yazıyla dolar; bitince gözün solunda kopyala simgesi belirir, kullanıcı alanı değiştirince kaybolur. |
| `password-field` | Yeni isteğe bağlı `generator`: göz simgesinin sağında yıldız; basınca kutunun altında seçenek paneli (uzunluk 8–64, karakter türleri) açılır, "Üret" parolayı harf harf yazar ve paneli kapatır, bitince kopyala simgesi belirir. Bu alanda kural listesi olmadığı için seçenekler son kullanıcıdadır; `generator={{ length, sets }}` varsayılanları verir. Değer yerel ayarlayıcı + `input` olayıyla yazılır: alan denetimli de denetimsiz de olsa `onChange` çalışır; kullanıcı yazınca harf harf yazma kesilir. |
| `segmented-control` | Seçili öğeyi görünür alana kaydıran hesap `offsetLeft` yerine iz kabına göre ölçülen konumu kullanır; önce dar alanda seçili öğe kenara yapışıp solma bölgesinde kalıyordu ("Hafta"nın "H"si). Pay 24 px (solma 20 px). |

## Doğrulama kodu, gelir köprüsü, bütçe sapması düzeltmeleri (2026-10-17)

| Parça | Düzeltme |
|---|---|
| `otp-input` | Dolu kutuya tıklayıp tek tuşa basınca rakam değişir ve sağdaki kutuya geçilir; odakta kutunun içi seçilir. Önce kutu 1 karakter aldığı (`maxLength`) için tarayıcı yeni tuşu geçirmiyordu. Geçersiz tuş (sayısal kipte harf) yine reddedilir. `sign-in` ve `login-centered` aynı bileşeni kullandığı için onlar da düzeldi. |
| `mrr-waterfall` | Eksen değerleri için solda ayrı şerit (en uzun etikete göre 32–80 px); önce ilk çubuk "₺1,25Mn" gibi değerlerin üstüne biniyordu. Dar sütunda (telefon) adlar eğik yazılır, çubuk üstü değerler yalnız seçili ya da üzerine gelinen çubukta görünür; önce birbirine biniyorlardı. |
| `budget-variance` | Alt kırılım satırları kategoriden bir basamak geride: ince (7 px) ve soluk çubuk, küçük tutar ve sapma yazısı, kategoriye bağlayan ince çizgi. Önce kategoriyle aynı boydaydı. |

## İş panolarında aşama simgeleri ve kanban kaydırması (2026-10-17)

| Parça | Değişiklik |
|---|---|
| `snn-stage-icon` (yeni ortak parça) | `lib/stage-kind.ts` (saf seçim, testli: `test/stage-icon.test.mjs`) ve `lib/stage-icon.tsx`: planlandı kesikli gri daire, sürüyor yarım dolu vurgu, kontrolde dörtte üç dolu mavi-gri, bitti onaylı yeşil. Tür aşama kimliğinden ya da adından (Türkçe ve İngilizce tanıdık sözcükler), yoksa sıradan çıkar. |
| `project-board`, `kanban-board` | Sütun başlıklarının önünde aşama simgesi; aşama/sütun tanımına isteğe bağlı `kind`. Önce dört sütun birbirinden ayırt edilmiyordu (sahip bildirdi). |
| `kanban-board` | Kart listesi kendi içinde kaydırılmaz (`max-height: 30rem; overflow-y: auto` kalktı), sütun içeriği kadar uzar. Önce bırakılan kartın uçuşu ve büyüme yayı listeyi birkaç piksel taşırınca yatay ve dikey kaydırma çubukları beliriyordu. |

## Nakit projesinin talepleri: tablo, giriş formu, kullanıcı menüsü (2026-10-19)

SNN-Proje-ve-Nakit-Akis-Yonetimi beş talep gönderdi. Rozet (`badge`: neutral, success, info, danger; sm, md) ve kenar menüsü (`sidebar`: logo, etkin öğe, daraltma, alt alanda kullanıcı kartı menüsüyle çıkış, dar kapta çekmece) katalogda zaten vardı; değişiklik gerekmedi. Kalan üçü:

| Parça | Değişiklik |
|---|---|
| `sortable-data-table` | Yeni `onRowClick(row)`: satıra tıklayınca çağrılır; satır Tab ile odaklanır, Enter açar (yalnız satırın kendisi odaktayken ve basılı tutma yinelemesi değilken; `opensRow`, testli). Seçim yoksa oklar satırlar arasında gezer. Satırdaki bağlantı, düğme, onay kutusu kendi işini yapar. `selectable` ile birlikteyse satıra tıklamak artık seçmez, `onRowClick` çağrılır; seçim onay kutusundan. Yeni `rowClassName(row)`: satıra sınıf ekler. |
| `login-split` (`LoginForm`), `login-immersive` | Yeni `defaultValues` (e-posta, parola, beni hatırla; yalnız ilk çizimde okunur, e-posta süzülür), `error` (hata kutusunun metni; verilince kutu açılır, yazınca kapanır; ilk çizimde gelen hata odak çalmaz, sallamaz; `loginAlertText`, testli), `data-testid` (form öğesine). İki blok üçünü de forma geçirir. |
| `user-menu` | Yeni `themeOptions`: anahtarda gösterilecek temalar ve sırası (`pickThemeOptions`, testli; boş ya da geçersizse üçü). "system" listede yoksa `defaultTheme` varsayılanı listenin ilkidir. |

Kırıcı değişiklik yok; yeni prop'lar verilmezse eski davranış sürer.

## Nakit projesinin talepleri, ikinci tur: sık yoğunluk (2026-10-19)

SNN-Proje-ve-Nakit-Akis-Yonetimi "sık" yoğunluğa geçti (tablo satırı 36–42 px) ve on madde gönderdi. Öncelikli dört madde bu turda:

| Parça | Değişiklik |
|---|---|
| `input` | Yeni `hideLabel` (etiket görünmez, ekran okuyucu okur) ve `size` ("sm" \| "md"; sm `--control-height-sm`). HTML'in `size` niteliği (karakter genişliği) prop'tan çıkarıldı; katalogda kullanan yoktu. |
| `select` | Yeni `hideLabel`, `size` ve `native`: tarayıcının kendi `<select>` öğesi aynı tetikleyici görünümüyle çizilir; klavye işletim sistemininkidir, çok satırlı tabloda hafiftir, değer geçişi canlanmaz. |
| `number-input` (yeni) | Arc'ta yok; SNN-UI için yazıldı. Boş değer (`null`), odakta ham metin / odak dışında biçimli gösterim, değer odak çıkınca ya da Enter'da işlenir, Escape geri alır, `steppers={false}`, `hideLabel`, `size`. Yazım ve okuma `number-input-format.ts` içinde saf ve testli (ABACUS `fmtDecimalGrouped`, `parseNumber`; virgülsüz tek nokta ondalık sayılır). `number-field` genişletilmedi: dönen rakamlı, ortalanmış göstergesi hücreye sığmıyor ve her yeri sayı değeri varsayıyor. |
| `sortable-data-table` | CSS değişkenleri: `--table-row-height` (52px), `--table-head-height` (44px), `--table-font-size` (--text-sm); tablonun bir atasına verilir. Gövde onay kutusu isabet alanı satırdan yüksek olmaz. Dar ekrandaki kart görünümü kendi ölçüsünü korur. |

Kırıcı değişiklik yok (Input'un HTML `size` niteliği dışında). Kalan maddeler (tree-nav, inline-edit sayı modu, menü açılma yönü vb.) sonraki turda.

## Nakit projesinin talepleri, üçüncü tur: kabuk menüsü (2026-10-19)

Talep "tree-nav" adında yeni bir gruplu ağaç menü istiyordu. Grup başlığı, dar (yalnız simge) / geniş durum ve alt öğeler `sidebar`da zaten vardı; yeni parça yazılmadı, `sidebar` genişletildi:

| Parça | Değişiklik |
|---|---|
| `sidebar` | Yeni `hoverExpand`: şeritteyken üzerine gelince (120 ms bekleme) ya da klavye odağı girince menü içeriği itmeden üstüne açılır; Escape ve çıkış kapatır. Açıkken raptiye düğmesi (`aria-pressed`) menüyü kalıcı açar ya da şeride döndürür (`onCollapsedChange`). Satırda `disabled` (aria-disabled, odaklanır, gitmez) ve `note` ("Yakında"; şeritte ipucuna eklenir). CSS değişkenleri `--sidebar-row-height` ve `--sidebar-row-radius` (hap biçimi). Yerleşim: menü artık yer tutan bir yuvanın içinde mutlak konumlu çizilir. |

Kırıcı değişiklik yok; yeni prop'lar verilmezse eski davranış sürer.

## Nakit projesinin talepleri: yerinde sayı düzenleme (2026-10-19)

| Parça | Değişiklik |
|---|---|
| `inline-edit` | Yeni `inputMode`, `editText` (düzenlemeye girerken alana yazılacak metin; verilirse metin seçili gelir) ve `normalize` (doğrulanan taslağın gösterilecek ve kaydedilecek biçimi). Verilmezse eski davranış. |
| `inline-number-edit` (yeni) | Arc'ta yok; SNN-UI için yazıldı. `inline-edit` üstünde ince sarmalayıcı: değer `number \| null`, `kind` "number" ya da "money" (kuruş), `min` / `max`, `allowEmpty`. Yazım ve okuma `inline-number-edit-format.ts` içinde saf ve testli; sayı yazımı `number-input` ile ortak, para ABACUS `money.format` / `money.parse` / `formatMinorInput`. |

## Nakit projesinin talepleri: menü açılma yönü (2026-10-19)

| Parça | Değişiklik |
|---|---|
| `user-menu` | Yeni `side` ("bottom" varsayılan, "top", "right"). Konum hesabı saf `placePanel` işlevine taşındı (`user-menu-format.ts`, testli): sığmazsa karşı yana döner, panel kenarlardan 12 px içeride kalır; sağda `align` dikey hizadır ("end" = alt kenarlar hizalı). Portalsız panelde yan CSS ile seçilir (sağda "center" desteklenmez, üst hizaya düşer). |
| `notification-center` | Yeni `side` ve `align` (Radix'e geçer; CSS yanları zaten tanıyordu). |

## Nakit projesinin talepleri: renk seçicide yazı rengi (2026-10-19)

| Parça | Değişiklik |
|---|---|
| `color-picker` | `onValueChange` ikinci bilgi olarak `{ foreground }` verir: rengin üstünde daha yüksek WCAG karşıtlığı veren yazı rengi (#111111 ya da #FFFFFF; saydam renk `background` üstüne bindirilir). Saf `readableForeground` işlevi `color-picker-format.ts` içinde, testli, bileşenden de dışa açık. Eski tek bağımsız değişkenli çağıranlar etkilenmez. |

## Nakit projesinin talebi: sidebar'ı kendi kabuğa gömme (2026-10-19)

| Parça | Değişiklik |
|---|---|
| `sidebar` | Yeni `footer`: alt alanda Ayarlar ve kullanıcı kartından sonra serbest içerik (bildirim merkezi, kendi kullanıcı menüsü); işlev verilirse `{ rail }` alır. Yeni `frameless`: yalnız yan menü çizilir, üst çubuk / yol izi / içerik alanı yoktur; çekmece kararı pencere genişliğine bakar (blok menünün kendisi olduğu için), çekmece sayfa gövdesine açılır. Yeni `drawerOpen` / `onDrawerOpenChange`: dar ekran çekmecesi denetimli açılır (çerçevesiz kipte açma düğmesi uygulamadadır). Verilmezse eski davranış. |

## Galeri üst çubuğu: Görünüm menüsü (2026-10-19)

| Parça | Değişiklik |
|---|---|
| `dropdown-menu` | `DropdownItem` için yeni `checked`: verilen öğe `menuitemradio` olur (`aria-checked`), seçili olanın sağında onay işareti çıkar. Verilmezse eski davranış. |
| Galeri | Sağ üstte "Görünüm" menüsü (`dropdown-menu`): Renk laboratuvarı, Tipografi ve Açık / Koyu / Sistem tema. Sol menüdeki "Tasarım" bölümü ve üst çubuktaki tema anahtarı kaldırıldı; Sepet ayrı kaldı. |

## Nakit projesinin talebi: sidebar router uyumu ve tutma (2026-10-19)

| Parça | Değişiklik |
|---|---|
| `sidebar` | `onNavigate(id, event)`: bağlantı satırında olay da gelir; `preventDefault` ile istemci yönlendirmesi yapılır, satır `<a href>` kalır. Ctrl/⌘, Shift, Alt ve orta tuşla basış tarayıcıya bırakılır, `onNavigate` çağrılmaz (`sidebar-click.ts` `isPlainClick`, testli). Yeni `holdExpanded`: geçici açılan menüyü açık tutar; bırakılınca imleç ve odak dışarıdaysa daralır. Çerçevesiz kipte kök artık kırpmaz (`overflow: visible`). `react-hooks/exhaustive-deps` uyarısı giderildi; iki `eslint-disable` yorumu da kaldırıldı (bağımlılıklar tam). |

## Furkan-Ambalaj-Teklif bildirimi: ABACUS sürümü ve oxlint uyarıları (2026-11-26)

Proje 51 parça kurdu; iki konu bildirdi.

**ABACUS sürümü düşüyordu.** Kayıttaki bağımlılık `^4.3.0` idi; `shadcn add` bunu projenin `package.json`'ına yazıp `^4.4.0`'ı geri çekti. Aralık artık `scripts/catalog.mjs` içinde tek sabittir (`ABACUS_RANGE`; 2026-11-29 itibarıyla `^5.0.0`). `test/abacus-version.test.mjs` bu aralığın kök `package.json` ile aynı olduğunu denetler; ABACUS yükseltilince ikisi birlikte değişir.

**oxlint uyarıları.** Effect içinde senkron setState olanlar çizim sırasında türetildi: `roles-permissions` (dışarıdan gelen değerler), `team-directory` (kopyala düğmesi), `login-split` (dışarıdan gelen hata), `lib/password-generator-ui` (kopyala düğmesi), `liquid-tab-bar` (görünen etiket), `orbit-menu` (devre dışı kalınca kapanma). `orbit-menu` artık `onOpenChange`'i işleyici içinde değil, durum değiştikten sonra bir effect'te bildirir; her açılış ve kapanış yine bir kez bildirilir. `orbit-menu`'deki `angleOf` düz fonksiyon oldu. `action-morph` ref'i çizim sırasında değil effect'te günceller. `roles-permissions`'taki iki üçlü ifade `if/else` oldu.

**Kalan uyarı: `only-export-components` (18 satır).** Bilerek dokunulmadı (sahip kararı, 2026-11-26). Uyarı yalnız geliştirmede anlık yenilemeyi etkiler: dosya kaydedilince sayfa yerinde güncellenmek yerine baştan yüklenir. Canlıya etkisi yoktur. Sabitleri ve yardımcıları (`useToastStack`, `defaultPasswordStrengthMessages`, `userStatuses`, `DEFAULT_PROVIDERS`, `calendar`'ın tarih yardımcıları) ayrı dosyaya taşımak, bunları eski yerinden içe aktaran projeleri kırardı. Yorum satırıyla susturmak da olmaz: kural adı her projede yoktur ve "kural bulunamadı" hatası verir (TB-002).

## Katalog genelinde oxlint temizliği (2026-11-29)

Furkan-Ambalaj-Teklif bildiriminin devamı. Katalogda kalan 69 uyarı 31 dosyada giderildi; kurallar `react/set-state-in-effect`, `react/refs`, `react/preserve-manual-memoization`. Ayrıca `color-picker`'daki tek `react-hooks/exhaustive-deps` uyarısı (kararlı geri çağırma bağımlılığa eklendi).

Kullanılan kalıplar: prop değişince sıfırlanan durum çizim sırasında "önceki değer" ile; türetilebilen durum kaldırıldı; çizim sırasında ref yazımı `useLayoutEffect`'e taşındı; ekranda görünen ref değerleri duruma çevrildi. Dışa açılan adlar, prop'lar ve tipler değişmedi.

Davranışta bilinen küçük farklar: `orbit-menu` ile aynı yolla `sidebar` geniş kipte çekmeceyi kapatırken üst bileşeni effect'te bir kez haberdar eder (eskiden açık kaldıkça her çizimde). `spotlight-grid` tanıtım hareketini her yerleşimde bir kez oynatır; "hareketi azalt" kapatılıp açılınca yeniden oynamaz.

`only-export-components` (bileşen dosyası bileşen dışı ad da dışa açıyor) uyarılarına yine dokunulmadı; gerekçe yukarıdaki 2026-11-26 bölümünde.
