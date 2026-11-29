# Teknik Borç Kütüğü — Arşiv (kapanan kalemler)

> Kapanan kayıtlar silinmez; ders ve uyarı taşır. Biçim: standarttaki "Kapanış" bölümü.

---

## Kapanan Kalemler

- **Kapanış:** 2026-10-17 — **TB-001: Sırt çizgisi grafiği (ridgeline) telefonda yana taşıyor.**
  - **Ne yapıldı (sade):** Grafik ekrana girmeden önce de eksen çizgileri verinin kendi aralığına göre diziliyor; geçici 0–1 aralığı kullanılmıyor.
  - **Ölçülen sonuç:** 390 px'te örnek kutusunun genişliği 11 427 px'ten 356 px'e indi; eksen çizgileri 69–327 px arasında, ekrana girmeden önce ve sonra aynı yerde.
  - **Ders:** Görünüme girince başlayan açılış hareketi olan bileşende, hareket başlamadan önceki durum da çizilir; sayfanın aşağısındaki bileşen bu ara durumda görülür ve ölçülür.
- **Kapanış:** 2026-10-18 — **TB-002: Katalogda kod yazım kuralı denetimi (lint) yok.**
  - **Ne yapıldı (sade):** Kuran projede lint hatası doğuran iki kalıbı her değişiklikte arayan bir test eklendi (`test/lint-hazards.test.mjs`): her projede bulunmayan kurala atıf yapan yorum ve geçiş yorumu olmadan `money.format`.
  - **Ölçülen sonuç:** Test ilk koşuda gerçek bir tehlike buldu: `card.tsx:122` `react-hooks/set-state-in-effect` atfı. Aile projelerinin 3'ü react-hooks 5.x kullanıyor (bu kural yok, "kural bulunamadı" hatası), 5'i 7.x. Yorum kural adı vermeyen biçime çevrildi. Sabotaj: `@next` atfı geri konunca ve `money.format` geçişi silinince test kırmızı (çıkış 1), geri alınınca yeşil.
  - **Ders:** Katalog yorumu, kuran bütün projelerin lint ayarında geçerli olmalı. Bir eklenti kuralına atıf, o eklentinin en eski aile sürümünde de var mı diye ölçülür.
- **Kapanış:** 2026-10-18 — **TB-003: Galeride yedi bileşenin görüntüsünde önceden var olan kusurlar.**
  - **Ne yapıldı (sade):** Üç kusur çekim betiğinden çıktı, betik düzeltildi. Dört kusur bileşen ya da örnek düzeltilerek giderildi.
  - **Ölçülen sonuç:** Kök neden: `scripts/shots.mjs` `captureBeyondViewport` ile çekerken başsız tarayıcı pencereyi bir anlığına 800 px'e döndürüyordu. Takvim bunu dar ekran sanıp "3 gün"e geçiyordu (başsız tarayıcıda görünüm sırası: çekimden önce "Hafta", sonra "3 gün"). Betik artık pencereyi sayfa boyuna uzatıp çekiyor, tembel görselleri ve hareketleri bekliyor. Sonra: week-calendar 1400 px'te tek "Hafta" ızgarası; metric-card 390 px'te "1.234,5 adet"; product-listing 390 px'te 10 görselin hepsi yüklü. Bileşen düzeltmeleri: color-picker örneğindeki 480 px ayrılmış boşluk kaldırıldı (panel açıkken yüzüyor, tarayıcıda doğrulandı); billing-toggle örneğinde etiket fiyatın üstüne alındı; plan-comparison dar boyda düğme "Seç" yazıyor, ekran okuyucu tam adı duyuyor; usage-pricing'de çakışan kaydırıcı işareti gizleniyor (`fittingMarks`, testli, sabotajda kırmızı). 35 bileşen yeni betikle 1400 ve 390 px'te yeniden çekildi.
  - **Ders:** Görsel denetimde tuhaf görüntü önce çekim aracından şüphelenilerek ölçülür. Genişliğe ya da görünüşe bağlı bileşen, çekim sırasında pencere değişirse yanlış hâlde çekilir.
- **Kapanış:** 2026-11-10 — **TB-004: Çekirdek 4.4.0 ile gereksiz kalan iki geçici çözüm.**
  - **Ne yapıldı (sade):** `formatNumber` ve `formatValue` eksiyi elle eklemeyi bıraktı, doğrudan çekirdeğin `fmtDecimalGrouped` çıktısını kullanıyor. `formatCompact` para simgesini silmek yerine çekirdeğin `compactNumber` işlevini çağırıyor. Artık yanlış olan "çekirdek eksiyi düşürüyor" yorumları kaldırıldı.
  - **Ölçülen sonuç:** Kurulu çekirdek 4.4.0'da eski ve yeni kod aynı girdilerle çalıştırıldı. `formatNumber` (0, 1, 2 basamak) ve `formatValue` (5 basamak ve ayraç birleşimi) için -0,5, 0, 0,5, -1234,56, 1250000, 12500, -1250000, 1000, NaN ve ek değerlerde fark yok. `formatCompact` eşik üstünde (1000 ve üstü) aynı çıktıyı veriyor. Eşik altında iki çekirdek işlevi ayrışıyor, ama `formatCompact` o değerleri zaten `formatNumber`'a yönlendirdiği için ekrana yansımıyor.
  - **Ders:** Çekirdek bir eksiği kapatınca yerel yama ve yorum hemen sökülmezse "çekirdek bozuk" yanılgısı kodda kalır. Sökmeden önce eski ve yeni yolu aynı girdilerle çalıştırmak gerekir; eşik gibi korumalar farkı gizleyebilir.
- **Kapanış:** 2026-11-29 — **TB-006: Çekirdek (SNN-Abacus-Core) 4.4.0 → 5.0.0 ana sürüm geçişi.**
  - **Ne yapıldı (sade):** Çekirdek 5.0.0'a yükseltildi. Katalogdaki aralık (`ABACUS_RANGE`), playground ve `KAYNAK.md` de `^5.0.0` oldu; `public/r` yeniden üretildi.
  - **Ölçülen sonuç:** Kırıcı değişiklikler `text.company`, `text.phone`, `text.plate(...).yeniKayit` ve `title` içindeki `TYC` istisnasında. Katalogda bunlardan yalnız `text.title` kullanılıyor (`sign-in-format.ts`, kişi adı); `TYC` girdisi yok, ekrana yansıyan fark yok. `mask.phone` 10 haneli numarada değişmedi. Kırmızı tek denetim `abacus-version` testiydi (aralık 4.4.0'da kalmıştı). Geçişten sonra `npm test` 143/143, `npm run typecheck` temiz.
  - **Ders:** Çekirdek yayılım PR'ı yalnız kök `package.json`'ı değiştirir; katalog aralığı ve playground elle izlenir. `abacus-version` testi bu farkı yakaladı.
- **Kapanış:** 2026-11-29 — **TB-005: Geliştirme aracı shadcn altında yaması alınamayan iki güvenlik uyarısı.**
  - **Ne yapıldı (sade):** `shadcn` 4.21.5'ten 4.23.1'e yükseltildi. Yeni sürüm `ts-morph` 28 üzerinden `minimatch` 11'i getiriyor; uyarı #20 böylece yamalandı. Uyarı #19 (`deepmerge`) GitHub tarafından geri çekildi (API 410 "withdrawn").
  - **Ölçülen sonuç:** Zincir `shadcn@4.23.1` → `ts-morph@28.0.0` → `@ts-morph/common@0.29.1` → `minimatch@11.0.9` (yama sınırı 11.0.1). `npm run build` sonrası `public/r` ve `registry.json` birebir aynı.
  - **Ders:** "Üst paket kabul etmiyor" diye beklemeye alınan uyarı, üst paketin yeni sürümüyle kendiliğinden çözülebilir; Dependabot bunu kendisi önermez, elle ölçmek gerekir.
