---
module: 03-data-reconciliation
role: data-truth-hierarchy
---

# Protokol Rekonsiliasi Data & Klasifikasi Anomali

Dalam proyek upload massal, perbedaan antara **Dokumen Identitas (KTP/ID)** dan **Spreadsheet (Excel/CSV)** hampir pasti terjadi. Gunakan hierarki keputusan deterministik berikut agar seluruh admin dan LLM mengambil keputusan yang konsisten.

## 1. Hierarki Sumber Kebenaran (Authoritative Precedence)

| Kategori Field | Contoh Field | Sumber Otoritatif | Aturan Eksekusi |
|---|---|---|---|
| **Identitas Tetap (Immutable)** | Nomor ID/NIK, Nama Lengkap, Tempat & Tanggal Lahir, Jenis Kelamin | **Dokumen ID (KTP)** | Selalu ikuti ejaan dan angka persis pada dokumen ID. Catat perbedaan terhadap spreadsheet di log anomali. |
| **Alamat Administratif** | Alamat Jalan/Kampung, RT/RW, Desa/Kelurahan, Kecamatan | **Dokumen ID (KTP)** | Ikuti alamat pada dokumen ID (kecuali portal memiliki kolom domisili terpisah yang memang diminta berbeda). |
| **Atribut Dinamis Bertingkat (Stratified)** | Pendidikan Terakhir | **Nilai Tertinggi** | Bandingkan KTP vs Spreadsheet -> ambil jenjang yang lebih tinggi (mis. KTP `SMA`, Spreadsheet `S1` -> pakai `S1`). |
| **Atribut Dinamis Non-Bertingkat** | Pekerjaan, Nomor Kontak/HP, Email | **Spreadsheet (Lebih Baru)** | Data spreadsheet umumnya lebih mutakhir daripada dokumen ID lama (mis. KTP `Pelajar/Mahasiswa`, Spreadsheet `Karyawan Swasta` -> pakai `Karyawan Swasta`). |
| **Status Sipil & Agama** | Status Perkawinan, Agama | **Dokumen ID (kecuali ada pembaruan eksplisit)** | Gunakan nilai KTP jika spreadsheet kosong; jika konflik, utamakan data yang terkonfirmasi paling baru dan catat di log. |
| **Kolom Terkunci (`disabled`)** | Gelar Depan, Gelar Belakang (pada sebagian portal) | **Lewati & Catat** | Jangan memaksa input ke kolom `disabled`. Masukkan nama inti di kolom Nama dan catat gelar di log anomali. |

## 2. Normalisasi Format Sebelum Input
- **Nomor ID / NIK**: Hapus spasi, tanda petik awal (`'`), atau tanda hubung. Pastikan panjang digit sesuai standar (mis. 16 digit).
- **Nomor Telepon**: Ubah awalan kode negara (`628...` atau `+628...`) ke format lokal portal (mis. `08...`) jika portal mewajibkan awalan `0`.
- **Pemetaan Dropdown**: Selalu petakan nilai bebas dari spreadsheet ke **exact string** dropdown portal (contoh: `"Ibu Rumah Tangga"` -> `"Mengurus Rumah Tangga"`, `"SMA"` -> `"SMA / Sederajat"`). Definisi pemetaan disimpan di `profiles/{{PORTAL_PROFILE}}.md`.

## 3. Taksonomi Anomali (Wajib Dicatat di Rekap)

| Status Rekap | Kode Kategori | Contoh Kasus | Tindakan |
|---|---|---|---|
| **Dilewati (Anomali)** | `WRONG_PERSON_MEDIA` | Foto ID dan/atau pas foto milik orang lain | **SKIP.** Jangan diinput; masukkan ke sheet `Sisa Belum Terdaftar`. |
| **Dilewati (Anomali)** | `MISSING_MANDATORY_ASSET` | Tautan foto mati (404) atau dokumen ID tidak terbaca sama sekali | **SKIP.** Minta ulang berkas ke tim lapangan. |
| **Diinput (Penyesuaian)** | `ID_MISMATCH_SHEET_VS_CARD` | Nomor ID di spreadsheet typo dibanding kartu ID asli | Input memakai ID kartu asli + catat kedua nomor di log. |
| **Diinput (Penyesuaian)** | `ID_PATTERN_VS_DOB_MISMATCH` | Kode tanggal/tahun di dalam angka ID tidak cocok dengan TTL tercetak di kartu | Input mengikuti TTL tercetak di kartu + beri catatan audit. |
| **Diinput (Penyesuaian)** | `NAME_OR_ADDRESS_DIFF` | Perbedaan ejaan nama, tempat lahir, atau RT/RW antara spreadsheet & kartu | Input sesuai kartu ID + catat perbedaannya. |
| **Diinput (Penyesuaian)** | `DISABLED_FIELD` | Gelar depan/belakang tidak bisa diisi karena field terkunci | Input nama inti + catat di log. |
| **Diinput (Penyesuaian)** | `MEDIA_ENHANCED_OR_SOP_EDIT` | Foto ID dipertajam (non-generatif) atau pas foto disesuaikan dengan SOP | Input hasil olahan + catat jenis penyesuaiannya. |
