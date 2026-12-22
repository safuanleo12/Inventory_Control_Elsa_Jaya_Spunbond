Warehouse Inventory Control - EJS (PWA Package)
===============================================

Isi Paket:
- index.html        : Shell PWA yang langsung memuat link deployment Google Apps Script Anda
                      dan menyinkronkan warna status bar (mengikuti tab aktif / hitam pekat #000000 di Dark Mode)
                      tanpa memotong area header.
- manifest.json     : Konfigurasi instalasi PWA (Add to Home Screen / Install App) untuk Android, iOS/iPadOS, & Desktop.
- sw.js             : Service Worker (Network-First untuk shell lokal; TIDAK meng-cache URL Google Apps Script
                      sehingga setiap kali Anda deploy versi baru di Google Apps Script, PWA otomatis ikut update).
- icons/            : Set lengkap ikon PWA dari logo Inventory Control EJS (32, 180, 192, 512, maskable).

Link Deployment Terpasang di index.html:
https://script.google.com/macros/s/AKfycbzdUxAmoV7d0dLAb0pvvJAZLiFMIvhPjvCEMpa3ozjso-R4R7bX2l40fLdkZUSe09yZpw/exec

Cara Hosting (Pilih salah satu yang paling mudah):
1. Netlify Drop (paling cepat):
   - Buka https://app.netlify.com/drop
   - Drag & drop folder hasil ekstrak ZIP ini (atau langsung upload ke situs Netlify Anda yang lama).
2. GitHub Pages / Cloudflare Pages / Vercel:
   - Upload seluruh isi folder ZIP (index.html, manifest.json, sw.js, folder icons/) ke repository hosting PWA Anda.

Penting agar Update Apps Script Otomatis Masuk ke PWA:
- Di Google Apps Script, setiap selesai mengedit Code.gs / Index.html, JANGAN buat "New deployment" (karena URL akan berubah).
- Selalu gunakan: Deploy -> Manage deployments -> klik ikon pensil (Edit) pada deployment yang sama -> pilih "New version" -> Deploy.
- Dengan cara itu URL /exec tetap sama, dan PWA otomatis langsung menampilkan versi terbaru tanpa perlu upload ulang PWA.
