---
module: 06-audit-and-recap-protocol
role: quality-assurance-and-reporting
---

# Protokol Audit 2 Tahap & Spesifikasi Rekap Akhir

Jangan menganggap pekerjaan selesai hanya karena tombol **Simpan** telah diklik pada record terakhir. Jalankan audit 2 tahap untuk menjamin akurasi 100%, lalu tutup dengan rekap akhir terstruktur.

## 1. Audit Tahap 1 — Scan Daftar (Read-Only, Cepat)
- Buka halaman daftar entitas di `{{TARGET_PORTAL_URL}}`.
- Naikkan `Baris per halaman` ke opsi maksimum (mis. `100`).
- Cocokkan seluruh ID yang sudah diinput terhadap tabel daftar untuk memeriksa:
  1. **Keberadaan:** Semua record ditemukan (0 hilang).
  2. **Status:** Semua berstatus `Baru` / `Draft` (0 terklik `Verifikasi`).
  3. **Field Turunan:** Kolom hasil kalkulasi (mis. `Usia`) terisi angka — **bukan kosong / `—`** (usia kosong menandakan tanggal lahir tidak tersimpan aktif).
  4. **Avatar / Pas Foto:** Menggunakan file unggahan asli, bukan ikon *placeholder* default.

## 2. Audit Tahap 2 — Scan Detail 1-per-1 (Read-Only, Mendalam)
Scan daftar saja tidak menampilkan lampiran sekunder seperti **Foto KTP / Dokumen ID**. Oleh karena itu:
- Bagi seluruh record terinput ke dalam batch berukuran **10–16 record**.
- Buka halaman **Detail / Lihat** satu per satu secara *read-only*.
- Verifikasi untuk setiap record:
  1. **Foto Dokumen ID:** Terunggah, termuat penuh (`complete`), tidak kosong, dan seluruh nilai penting terbaca.
  2. **Pas Foto:** Tampil dan tidak terpotong di bagian kepala.
  3. **Kelengkapan Field Detail:** Tidak ada kolom wajib yang bernilai `-` atau kosong.
- **Pisahkan Temuan Kritis vs. Catatan Minor:**
  - *Kritis (wajib diperbaiki):* Foto kosong/rusak, kolom wajib kosong, salah orang.
  - *Minor (opsional):* Tepi label kiri agak tipis namun isi data terbaca utuh, kualitas fisik kartu bawaan agak buram.

## 3. Spesifikasi File Rekap Akhir (`XLSX` + `CSV`)

Hasilkan 2 file pendamping di akhir proyek:
1. **`REKAP_INPUT_{{PROJECT_CODE}}.xlsx`** (multi-sheet dengan formula dinamis):
   - **Sheet 1 (`Rekapitulasi`):** Kartu KPI ringkas (`Target Awal`, `Berhasil Diinput`, `Dilewati Anomali`, `% Capaian`), tabel ringkasan per unit/wilayah menggunakan `COUNTIF`/`COUNTIFS`, dan 1 grafik batang bertumpuk (*stacked bar chart*).
   - **Sheet 2 (`Detail Semua Record`):** Seluruh daftar antrean awal dengan kolom: `No`, `Unit/Wilayah`, `Nama (Sumber)`, `ID (Sumber)`, `ID Diinput (Portal)`, `Kontak`, `Status Input`, `Status Verifikasi`, `Kategori Anomali`, dan `Catatan Crosscheck & Rekonsiliasi`.
   - **Sheet 3 (`Daftar Anomali`):** Filter khusus seluruh record yang dilewati maupun yang mengalami penyesuaian data/media.
   - **Sheet 4 (`Sisa Belum Terdaftar`):** Daftar terbaru record yang masih belum bisa diinput beserta alasan dan tindak lanjut yang dibutuhkan tim lapangan.
2. **`REKAP_INPUT_{{PROJECT_CODE}}.csv`** (`UTF-8 with BOM`): Salinan datar dari Sheet 2 agar mudah diimpor ke sistem lain atau Google Sheets tanpa merusak format angka ID/telepon.

## 4. Validasi Teknis File Output
- Simpan semua angka ID panjang (16 digit) dan nomor telepon sebagai **teks (`@`)** agar tidak berubah menjadi notasi ilmiah (`3.20E+15`) atau kehilangan angka `0` di depan.
- Hitung ulang seluruh formula via LibreOffice/Excel dan verifikasi **0 error** (`#REF!`, `#VALUE!`, `#NAME?`, `#DIV/0!`).
- Periksa pratinjau visual halaman pertama untuk memastikan tabel dan grafik tidak terpotong antarhalaman.
