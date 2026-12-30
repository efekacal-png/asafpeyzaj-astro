# ASAF Peyzaj & Tasarım — Astro Web Sitesi (GitHub Paketi)

Bu paket, ASAF Peyzaj & Tasarım kurumsal web sitesinin ve **658 bitkilik / 695 statik sayfalı** Bitki Kataloğunun temiz, üretime hazır Astro v5 kaynak kodlarını içerir.

## Gereksinimler
- Node.js `v20+` (önerilen: `v22 LTS`)
- npm `v10+`

## Hızlı Kurulum ve Yerel Çalıştırma
```bash
npm install
npm run dev
```
Yerel geliştirme sunucusu varsayılan olarak `http://localhost:4321` adresinde açılır.

## Production Build (Statik Çıktı)
```bash
npm run build
```
Build çıktısı `dist/` klasörüne oluşturulur (`695` statik sayfa + `sitemap.xml`, `robots.txt`, `llms.txt`).

## GitHub'a Yükleme (Efe İçin)
```bash
git init
git add .
git commit -m "Initial commit: ASAF Peyzaj Astro site (658 plants)"
git branch -M main
git remote add origin <GITHUB_REPO_URL>
git push -u origin main
```

## Yayınlama (Cloudflare Pages / Vercel / Netlify)
- **Framework Preset:** Astro
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
