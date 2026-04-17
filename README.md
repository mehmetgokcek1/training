# LingoSprint MVP

Duolingo tarzı, oyunlastirilmis dil ogrenme uygulamasinin ilk oynanabilir prototipi.

## Ne var?

- Seviye secimi: `A1`, `A2`, `B1`, `B2`, `C1`, `C2`
- Kisa soru turu (her tur 8 soru)
- Her turda once 2 adet "konu anlatim karti"
- Akis: `kelime/kalip ogren -> model cumle gor -> yonlendirmeli cumle kur`
- `XP`, `seri`, `kalp` sistemi
- Gunluk XP hedef progress bar
- 5 soru tipi:
  - `mcq` (coktan secmeli)
  - `truefalse` (dogru/yanlis)
  - `reorder` (kelime siralama)
  - `multi` (coklu secim)
  - `guided` (adim adim bosluk secerek cumle kurma)
- Yanlislara gore seviye bazli "odak/tekrar" havuzu
- Seans sonu dogruluk ozeti
- LocalStorage kaydi (`xp`, `seri`, `seviye`, `zayif etiketler`)
- Sorular gunluk hayat baglamina gore yazildi (kafe, market, ulasim, is toplantisi, geri bildirim)

## Calistirma

Bu sürüm saf HTML/CSS/JS ile yazildi.

1. `index.html` dosyasini tarayicida ac.
2. Oynamaya basla.

Istersen lokal sunucuyla da acabilirsin:

- VS Code Live Server
- veya terminalde proje klasorunde:
  - `python -m http.server 5500`
  - sonra `http://localhost:5500`

## Dosyalar

- `index.html` - Uygulama yapisi
- `styles.css` - Arayuz tasarimi
- `app.js` - Oyun, puan ve soru mantigi

## Sonraki adimlar

- Gercek kullanici hesap sistemi (auth)
- Ders iceriklerini veritabanindan cekme
- AI ile hata aciklama ve konusma modu
- Telaffuz analizi (STT/TTS)
- Seviye agaci ve uzun vadeli ilerleme sistemi
