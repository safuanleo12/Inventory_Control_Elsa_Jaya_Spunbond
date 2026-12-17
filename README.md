# Warehouse Inventory Control EJS — PWA Wrapper (GitHub Pages)

Repository ini membungkus Web App **Google Apps Script** Anda menjadi **Progressive Web App (PWA)** yang bisa di-install di HP Android, iPhone, maupun Desktop (Chrome/Edge).

Karena `index.html` hanya memanggil langsung URL deploy Google Apps Script Anda (dan Service Worker tidak meng-cache server Google), **setiap perubahan pada Google Apps Script akan otomatis tampil (auto-update)** di PWA tanpa perlu mengubah kode GitHub.

---

## Struktur File

```text
inventory-control-pwa/
├── index.html          # Shell PWA (cukup ganti GAS_DEPLOY_URL di sini)
├── manifest.json       # Konfigurasi nama, warna tema, dan ikon PWA
├── sw.js               # Service Worker (cache shell saja, bypass Google Script)
├── .nojekyll           # Mencegah pemrosesan Jekyll di GitHub Pages
└── icons/
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-maskable-192.png
    ├── icon-maskable-512.png
    ├── apple-touch-icon.png
    └── favicon-32.png
```

---

## Langkah Pemasangan

### 1. Wajib: Izinkan Iframe di `Code.gs` (Google Apps Script)

Pastikan fungsi `doGet()` di file `Code.gs` Google Apps Script Anda menggunakan `.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)` agar Google mengizinkan Web App ditampilkan di dalam PWA GitHub Pages:

```javascript
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index') // sesuaikan nama file HTML Anda
    .setTitle('Warehouse Inventory Control')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
```

> **Setting Deploy Web App:**
> - **Execute as:** `Me` (email Anda)
> - **Who has access:** `Anyone` (disarankan agar tidak muncul blokir login cookie pihak ketiga di dalam iframe HP)

### 2. Masukkan Link Deploy ke `index.html`

Buka `index.html`, cari baris `GAS_DEPLOY_URL`, lalu ganti dengan URL Web App Anda yang berakhiran `/exec`:

```javascript
const GAS_DEPLOY_URL = "https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxxx/exec";
```

### 3. Upload ke GitHub & Aktifkan GitHub Pages

1. Buat repository baru di GitHub (misalnya `inventory-control-ejs`, set **Public**).
2. Upload seluruh isi folder ini (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, dan folder `icons/`) ke branch `main`.
3. Masuk ke menu **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → klik **Save**.
4. Tunggu ±1–2 menit, lalu buka link GitHub Pages Anda:
   `https://<username>.github.io/<nama-repo>/`

---

## Cara Update Google Apps Script agar Auto-Update di PWA

Setiap kali Anda mengubah kode di Google Apps Script (`Code.gs` atau file HTML):

1. Klik **Deploy → Manage deployments** *(Kelola deployment)*.
2. Klik ikon **Pensil (Edit)** pada deployment yang aktif.
3. Pada bagian **Version**, pilih **New version** *(Versi baru)*.
4. Klik **Deploy**.

> **PENTING:** Jangan memilih *New deployment* (Deployment baru), karena itu akan membuat URL `/exec` baru yang berbeda. Dengan **Manage deployments → Edit → New version**, URL `/exec` tetap sama sehingga PWA langsung otomatis menampilkan versi terbaru saat dibuka atau di-refresh.

---

## Cara Install PWA di Perangkat

- **Android (Chrome):** Buka link GitHub Pages → klik banner **Install** di bagian bawah, atau menu `⋮` → **Install app / Tambahkan ke layar utama**.
- **Desktop (Chrome / Edge):** Buka link GitHub Pages → klik ikon **Install** di ujung kanan address bar.
- **iPhone / iPad (Safari):** Buka link GitHub Pages → tekan tombol **Share** (`↑`) → pilih **Add to Home Screen**.
