---
module: 04-media-and-crop-sop
role: media-quality-standard
---

# Standar Media, Crop & Pengolahan Gambar (SOP)

Kesalahan paling umum pada input portal berbasis foto adalah **kepala terpotong**, **tepi kartu ID terpotong**, atau **gambar gagal unggah karena format file tidak sesuai**. Terapkan SOP berikut secara konsisten.

## 1. Standar Unduh & Normalisasi Teknis
1. Unduh semua media ke folder kerja sementara dengan header `User-Agent` valid dan `retry >= 3`.
2. Deteksi tipe file sebenarnya (*magic bytes*, bukan hanya ekstensi URL).
3. Konversi format selain JPEG/PNG (mis. `.webp`, `.heic`, `.bmp`, RGBA dengan transparansi bermasalah) menjadi RGB `.jpg` atau `.png` sebelum diunggah ke browser.

## 2. Standar Crop di Modal Portal

### A. Pas Foto (Portrait)
- **Wajib**: Seluruh kepala, rambut, atau penutup kepala (hijab/peci) harus masuk **100% utuh** di dalam bingkai.
- **Margin Atas**: Sisakan ruang latar (*headroom*) yang jelas di atas kepala — **jangan pernah memotong puncak kepala**.
- **Posisi**: Wajah berada di tengah secara horizontal, bahu/seragam terlihat proporsional.

### B. Foto Dokumen Identitas (KTP / ID Card)
- **Wajib**: Seluruh tepi kartu dari sudut ke sudut (*edge-to-edge*) masuk penuh tanpa memotong angka ID, nama, alamat, foto wajah, atau tanda tangan.
- **Toleransi Rasio Cropper Tetap**: Jika *cropper* bawaan portal memiliki rasio tetap sehingga tepi paling kiri sedikit mepet, pastikan seluruh **nilai data** (angka ID, teks nama/alamat, foto) tetap 100% terbaca.
- **Gangguan Overlay**: Jika gambar sumber memiliki *watermark* tanggal ponsel atau bingkai layar di luar kartu, potong rapi tepat di tepi kartu.

## 3. Batas Pengolahan Gambar (Non-Generatif vs. Generatif)

| Jenis Media | Pengolahan Non-Generatif (Pillow/OpenCV) | Pengolahan AI Generatif |
|---|---|---|
| **Dokumen Identitas (KTP / ID Card)** | **DIIZINKAN** — hanya *crop*, rotasi, perbaikan kontras ringan (`Contrast ~1.15–1.20`), dan penajaman (`Sharpness ~1.5–1.6`, `UnsharpMask`). | **DILARANG KERAS.** Jangan pernah memakai AI generatif pada kartu identitas resmi karena berisiko mengubah digit angka/teks. |
| **Pas Foto (Portrait)** | **DIIZINKAN** — *crop*, rotasi, pencerahan, penajaman. | **DIIZINKAN SECARA BERSYARAT** — hanya jika diminta oleh SOP portal (mis. penyesuaian seragam resmi atau atribut berpakaian bersyarat sesuai agama/aturan organisasi). **Wajib mempertahankan wajah, fitur, dan ekspresi asli 100% tanpa perubahan.** |

## 4. Checklist Sebelum Unggah
- [ ] Pas foto dan foto ID dipastikan milik **orang yang sama** dan sesuai baris spreadsheet.
- [ ] Format file sudah terverifikasi JPEG/PNG valid (`size > 0`).
- [ ] Jika ada penyesuaian SOP (mis. penambahan atribut berpakaian), syarat kondisionalnya (mis. `Agama == {{CONDITION}}`) sudah diverifikasi dari dokumen ID.
