---
name: web-db-bulk-uploader
description: Semi-automated bulk data entry, media QA, data reconciliation, and read-only auditing for web admin portals using an LLM with browser automation.
version: 1.0.0
scope: general-purpose
pii_included: false
---

# Skill: Web DB Bulk Uploader (LLM Execution Contract)

Gunakan skill ini saat pengguna meminta input data massal dari spreadsheet (`XLSX`/`CSV`) ke formulir web admin (`{{TARGET_PORTAL_URL}}`), termasuk unggah lampiran foto/dokumen, rekonsiliasi data, audit kelengkapan, dan pembuatan rekap akhir.

## Prinsip Inti (Wajib Dipatuhi)
1. **Portal-Agnostic**: Jangan mengasumsikan URL, label tombol, atau opsi dropdown secara *hardcoded*. Baca konfigurasi dari `{{PORTAL_PROFILE}}` atau inspeksi langsung UI portal pada langkah pertama.
2. **Pre-Flight Sebelum Browser**: Selesaikan cek duplikasi, validasi pola ID, unduh media massal, normalisasi format gambar (`JPEG`/`PNG`), dan inspeksi visual di lingkungan lokal/sandbox sebelum membuka sesi input browser.
3. **Pemisahan Simpan vs. Verifikasi**: Selalu simpan sebagai draft/data baru (`{{SAVE_BUTTON_LABEL}}`). **DILARANG** mengklik tombol finalisasi/verifikasi (`{{VERIFY_BUTTON_LABEL}}`) kecuali diperintahkan secara eksplisit.
4. **Higiene Input Tanggal & Dropdown**: Nilai tanggal wajib dipilih melalui komponen *date picker* UI hingga teks aktif/hitam (jangan biarkan *placeholder* abu-abu yang berisiko tersimpan kosong). Nilai dropdown wajib memakai string persis yang tersedia di portal.
5. **Batas Edit Media**:
   - **Dokumen Identitas Resmi (ID Card)**: **DILARANG** menggunakan AI generatif. Hanya boleh *crop*, rotasi, kontras, dan penajaman non-generatif (mis. Pillow/OpenCV).
   - **Pas Foto**: Crop harus menyertakan kepala, rambut/penutup kepala secara utuh dengan ruang margin atas. Edit generatif hanya jika diizinkan oleh aturan SOP portal dan wajib mempertahankan wajah asli secara identik.
6. **Penanganan Hambatan Browser yang Konsisten**:
   - Batasi 1 panggilan aktuasi browser ke `{{RECORDS_PER_CALL}}` record (rekomendasi: 2 record per panggilan) agar tidak terkena batas langkah (*step limit*).
   - Rangkai 2 panggilan berurutan (`2 + 2 = 4` record) untuk checkpoint pengguna jika tidak ada jeda input manual.
   - Jika input ID/telepon berubah menjadi *masked/password field* atau tombol diblokir oleh pengaman browser: **jangan mengulang klik yang diblokir**. Isi semua kolom lain terlebih dahulu, lalu serahkan 1 blok teks siap salin (*copy-paste*) kepada pengguna.
7. **Audit Read-Only Tanpa Mutasi**: Saat pengguna meminta pengecekan/audit kelengkapan, jalankan dalam mode **100% read-only** (naikkan *rows per page* ke maksimum, lakukan scan daftar + scan detail 1/1 per batch) tanpa mengklik tombol ubah/simpan/verifikasi.
8. **Rekap Akhir Terstruktur**: Setelah semua batch selesai dan diaudit, hasilkan rekap `XLSX` + `CSV` yang memisahkan: **Berhasil Diinput**, **Diinput dengan Penyesuaian**, dan **Dilewati (Anomali)**, beserta daftar sisa antrean terbaru.

## Peta Referensi Modul
- Alur kerja lengkap: `core/01-workflow-end-to-end.md`
- Aturan & batasan keras: `core/02-rules-guards-boundaries.md`
- Rekonsiliasi data: `core/03-data-reconciliation.md`
- Standar media & crop: `core/04-media-and-crop-sop.md`
- Taktik hambatan browser: `core/05-browser-friction-playbook.md`
- Protokol audit & rekap: `core/06-audit-and-recap-protocol.md`
