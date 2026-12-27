# Portofolio

Website statis (HTML + CSS + JS), tanpa build.

## Lihat di lokal
Buka `index.html` langsung di browser.

## Deploy ke Vercel
1. Push folder ini ke repo GitHub baru (boleh private).
2. Di vercel.com: Add New → Project → pilih repo → Framework Preset: **Other** → Deploy.

Atau lewat CLI: `npx vercel` dari folder ini.

## Sebelum publish, cek
- Kontak di bagian `#contact` diambil dari CV (email, GitHub); tambahkan LinkedIn bila ada.
- Cek label status tiap kartu ("In production", "In use internally", "Delivered", "15+ projects") dan sesuaikan dengan kenyataan.
- Pastikan tidak ada nama klien/perusahaan, screenshot, atau data asli.
- Cek kontrak/NDA tiap proyek klien.
- Sesuaikan peran kamu di tiap proyek bila kamu bukan pengembang tunggal.

## Isi
- `index.html` — halaman utama (12 proyek, About, Skills, Contact)
- `ppe.html`, `erp.html`, `portal.html`, `aksara.html` — halaman studi kasus
- `assets/` — screenshot dan video (semua dari data contoh/seed)
- `cv.html`, `cv.pdf`, `cv-draft.md` — CV (masih ada isian kuning; jangan ditautkan sebelum final)

## Wajib dipertahankan
- Atribusi "Ultralytics Construction-PPE dataset (CC BY 4.0)" di gambar/video deteksi APD.

## Belum dikerjakan
- Link demo langsung dan link repo (butuh URL dari pemilik).
- Screenshot tambahan ERP (butuh Docker menyala).
- `og:image` memakai path relatif; setelah deploy ganti dengan URL lengkap.
