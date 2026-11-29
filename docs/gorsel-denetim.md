# Görsel denetim listesi

PR'dan önce her yeni ya da değişen bileşenin ekran görüntüsüne bu sorularla bakılır (CLAUDE.md kural 6).
"Hayır" cevabı düzeltme işaretidir; düzeltilmeyecekse PR gövdesine nedeni yazılır.

Kaynak: "Premium Arayüz Rehberi, Sürüm 2" (Kasım 2026). Değerler SNN-UI'ye uyarlandı: ölçüler `snn-foundation.css`'ten gelir, sayı biçimi ABACUS'tandır.

## Ölçü ve boşluk

1. Boşluk, köşe, yükseklik değerleri `--space-*`, `--radius-*`, `--control-height-*` değişkenlerinden mi? Elle yazılmış 13 px, 7 px gibi değer yok mu?
2. Düğmede yatay iç boşluk, dikeyin yaklaşık iki katı mı?
3. Tıklanan hedef en az 40 px (dokunmatikte 44 px) mi? Yan yana hedefler arasında en az 8 px var mı? Küçük ikon düğmesi görünmez alanla büyütülmüş mü?
4. Grup içi boşluk, gruplar arası boşluğun yarısı ya da daha azı mı? Gruplar çizgi olmadan da ayrışıyor mu?

## Yüzey ve köşe

5. İç içe köşede iç yarıçap = dış yarıçap − iç boşluk mu? Aynı yarıçap kopyalanmamış mı?
6. Ayrım önce boşlukla, sonra zemin tonuyla, sonra gölgeyle mi kurulmuş? Çizgi son çare mi?
7. Hap biçimli öğe (`--radius-pill`) her genişlikte tam yarım daire mi? `50%` yalnız kare öğeyi daire yapmak için mi?

## Durum ve hareket

8. Üzerine gelme, basma, klavye odağı, devre dışı durumlarının her biri görünüyor mu?
9. Geçişler yalnız `transform` ve `opacity` üzerinde mi? `transition: all` yok mu? Azaltılmış hareket tercihinde hareket duruyor mu?
10. Yüklenen içeriğe yer ayrılmış mı (iskelet aynı boyutta)? Yüklenirken düğme genişliği zıplamıyor mu?
11. Seçili durum yalnız renkle değil, ikinci bir işaretle de (kenar, onay, nokta) belli mi?

## Yazı ve okunabilirlik

12. Ekranda tek birincil eylem mi var? Ekran görüntüsü bulanıklaştırılınca tek bir öğe öne çıkıyor mu?
13. Hiyerarşi boyut, ağırlık ve renkle birlikte mi kurulmuş? En fazla 3 ton, 3 ağırlık mı?
14. Yazı rengi değişkenden mi (`--foreground`, `--text-secondary`, `--text-muted`)? Elle yazılmış açık gri yok mu? Değişkenlerin 4,5:1 eşiğini `test/contrast.test.mjs` denetler; elle yazılmış renk bu testin dışındadır.
15. Rakamlar hizalı mı (`tabular-nums`), sütundaki sayılar sağa yaslı mı? Değer ve birim aynı taban çizgisinde mi (`align-items: baseline`)?
16. Paragraf satırı 65 karakteri geçmiyor mu? Başlıkta tek kelimelik son satır kalmıyor mu?

## Metin ve boş durum

17. Form etiketi alanın üstünde ve kalıcı mı? Yer tutucu metin etiket yerine kullanılmamış mı?
18. Hata alan bırakılınca mı çıkıyor, alanın altında mı, nasıl düzeleceğini söylüyor mu?
19. Boş durum üç şeyi söylüyor mu: bu alan ne işe yarar, neden boş, tek eylem ne?
20. Geri alınamaz eylemin penceresi nesneyi adıyla anıyor mu, düğme eylemi söylüyor mu ("Projeyi sil", "Evet" değil)?
