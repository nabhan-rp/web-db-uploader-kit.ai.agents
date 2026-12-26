---
module: 01-workflow-end-to-end
role: pipeline-blueprint
---

# Alur Kerja End-to-End (5 Fase)

Pekerjaan input database web massal paling cepat dan minim kesalahan jika dibagi menjadi **5 fase berurutan**. Jangan langsung membuka browser untuk input sebelum Fase 1 dan Fase 2 selesai.

## Fase 1 — Pre-Flight & Deduplikasi
**Tujuan:** Memastikan hanya record yang benar-benar belum terdaftar dan valid yang masuk ke antrean input.

1. **Baca Sumber Data**: Ekstrak seluruh baris dari `{{SOURCE_SPREADSHEET}}` (pertahankan ID dan nomor telepon sebagai teks agar angka nol di depan tidak hilang dan tidak berubah menjadi notasi ilmiah).
2. **Cek Status di Portal (Read-Only)**: Cek seluruh `{{PRIMARY_ID_FIELD}}` terhadap `{{TARGET_PORTAL_URL}}` untuk memisahkan:
   - `Terdaftar` (sudah ada di portal — tidak perlu diinput ulang)
   - `Belum Terdaftar` (masuk ke antrean kerja)
3. **Validasi Pola ID Otomatis**: Jika format ID mengandung kode tanggal lahir dan jenis kelamin (seperti format KTP/identitas nasional 16 digit), jalankan skrip lokal untuk mencocokkan pola ID terhadap kolom tanggal lahir & jenis kelamin di spreadsheet. Tandai ketidakcocokan sejak awal sebagai kandidat anomali.
4. **Bekukan Daftar Antrean**: Simpan hasil cek ke file kerja terpisah (mis. `PREFLIGHT_QUEUE.xlsx`) dengan nomor urut tetap (`#01` s.d. `#N`) sebagai acuan checkpoint.

## Fase 2 — Persiapan Media & Inspeksi Visual
**Tujuan:** Menghindari kegagalan unggah di tengah jalan akibat tautan mati, format gambar tidak didukung, atau foto salah orang.

1. **Unduh Massal ke Direktori Kerja Sementara**: Unduh seluruh file media (`{{ID_PHOTO_COL}}` dan `{{PORTRAIT_PHOTO_COL}}`) dengan *User-Agent* standar dan mekanisme *retry*.
2. **Normalisasi Format**: Konversi gambar berformat non-standar (`.webp`, `.heic`, `.jfif`, atau PNG transparan bermasalah) menjadi `.jpg` / `.png` RGB standar.
3. **Inspeksi Visual 100%**: Periksa setiap pasangan dokumen ID dan pas foto sebelum mulai input:
   - Verifikasi nama, ID, dan alamat pada dokumen ID sesuai dengan baris spreadsheet.
   - Deteksi segera **foto tertukar / milik orang lain** -> tandai **SKIP (ANOMALI)**, jangan pernah diinput.
   - Pisahkan foto yang memerlukan penajaman non-generatif (dokumen ID buram) atau penyesuaian SOP (pas foto) dan proses seluruhnya sebelum sesi browser dimulai.

## Fase 3 — Input Semi-Otomatis Ber-Checkpoint
**Tujuan:** Memasukkan data ke portal dengan kecepatan stabil dan kontrol penuh oleh operator.

1. **Inspeksi Skema UI Sekali di Awal**: Catat nilai *exact string* untuk semua dropdown (pendidikan, pekerjaan, status, wilayah) dan kolom yang `disabled`.
2. **Eksekusi Batch Terukur**:
   - Jalankan maksimal `{{RECORDS_PER_CALL}}` (umumnya **2 anggota**) per panggilan aktuasi browser.
   - Untuk checkpoint per **4 anggota**, rangkai 2 panggilan berurutan (`2 + 2`) dalam satu giliran selama tidak ada jeda input *masked*.
3. **Urutan Pengisian Formulir per Record**:
   - **Tahap 1 (Pembuatan Record):** Isi ID, nama, wilayah, alamat -> klik `{{STAGE1_SAVE_BUTTON}}`.
   - **Tahap 2 (Detail & Media):** Unggah dokumen ID & pas foto (cek *crop*), isi tempat/tanggal lahir (via *date picker*), pilih seluruh dropdown, atur domisili (`{{SAME_ADDRESS_OPTION}}`), centang pernyataan validasi -> klik `{{STAGE2_SAVE_BUTTON}}`.
   - **Larangan:** Jangan klik `{{VERIFY_BUTTON_LABEL}}`.
4. **Catat Anomali Real-Time**: Setiap penyesuaian (perbedaan ejaan, perbedaan alamat/RT-RW, kolom *disabled*, foto diedit) langsung dicatat di log anomali.

## Fase 4 — Audit Read-Only 2 Tahap
**Tujuan:** Memastikan tidak ada satu pun field wajib atau lampiran yang diam-diam tersimpan kosong.

1. **Tahap 4A — Audit Daftar Cepat**: Atur tampilan tabel portal ke jumlah baris maksimum (`per_page=100` atau tertinggi). Verifikasi keberadaan 100% record, status `Baru`, usia/field turunan tidak kosong (`—`), dan avatar profil bukan default.
2. **Tahap 4B — Audit Detail 1-per-1**: Buka halaman detail tiap record secara ber-batch (10–16 record per batch, 100% *read-only*) untuk memastikan lampiran sekunder (seperti **Foto KTP**) benar-benar tampil dan terbaca, bukan kosong/rusak.
3. **Tampung Temuan Dulu**: Kumpulkan seluruh temuan audit dalam satu laporan terlebih dahulu. Lakukan perbaikan terpusat hanya setelah operator menyetujui daftar perbaikan.

## Fase 5 — Rekap Akhir & Serah Terima
**Tujuan:** Menghasilkan bukti kerja yang rapi dan daftar tindak lanjut bagi tim lapangan.

1. Hasilkan file **Excel multi-sheet** (`Rekapitulasi` + grafik, `Detail Semua Record`, `Daftar Anomali`, `Sisa Belum Terdaftar`) dan **CSV pendamping** (`UTF-8 with BOM`).
2. Pastikan seluruh formula Excel terhitung ulang dan lolos validasi tanpa error (`#REF!`, `#VALUE!`, `#NAME?`).
