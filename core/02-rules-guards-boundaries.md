---
module: 02-rules-guards-boundaries
role: safety-and-governance
---

# Aturan Keras, Guardrails & Batasan Operasional

Dokumen ini mendefinisikan batas yang **tidak boleh dilanggar** oleh LLM maupun skrip otomasi selama menjalankan proyek upload database.

## 1. Batasan Keamanan & Kepatuhan Portal
| Aturan | Status | Penjelasan |
|---|---|---|
| **Jangan klik tombol Verifikasi/Approve** | WAJIB | Otomasi berhenti di tombol **Simpan** (`Baru`/`Draft`). Verifikasi akhir adalah kewenangan manusia. |
| **Jangan pernah bypass keamanan/CAPTCHA/2FA** | WAJIB | Jika muncul CAPTCHA, sesi login habis, atau konfirmasi sensitif, jeda dan serahkan kendali ke operator. |
| **Jangan mengulang klik yang diblokir pengaman** | WAJIB | Jika sistem pengaman browser menolak satu aksi klik (mis. tombol Simpan/Crop/Tambah), **berhenti segera** dan minta operator mengklik tombol tersebut secara manual. |
| **Jangan edit data milik operator lain** | WAJIB | Di portal multi-admin, baris baru bisa masuk bersamaan dari admin lain. Hanya proses ID yang ada di daftar antrean Anda. |

## 2. Batasan Privasi & Zero-PII
- **File Dokumentasi & Prompt (`.md`, `.json`, `.toml`, `.js`)**: **DILARANG** berisi nama asli, nomor identitas (NIK/KTP/SIM/Paspor), nomor telepon, alamat rumah, ID formulir internal, atau URL foto pribadi.
- **Sesi Kerja**: Hanya bagikan data identitas yang benar-benar dibutuhkan ke portal target. Jangan mencetak ulang seluruh tabel berisi PII ke chat jika sudah disajikan dalam file hasil.
- **Pemisahan Repositori**: Pisahkan repositori *framework* (publik, 100% generik) dari data operasional (lokal/privat, tidak pernah di-commit ke Git).

## 3. Batasan Integritas Data
1. **Dilarang Mengarang Data (Zero Hallucination)**: Jika suatu kolom wajib tidak ada di spreadsheet maupun dokumen ID (mis. foto asli belum tersedia atau foto milik orang lain), **LEWATI** record tersebut dan catat di `Daftar Anomali`.
2. **Dilarang Memodifikasi Dokumen ID dengan AI Generatif**: Kartu identitas resmi (KTP, SIM, Paspor, KK) tidak boleh diubah, direkonstruksi, atau di-upscale menggunakan model AI generatif. Hanya pemrosesan piksel deterministik non-generatif (*crop*, rotasi, kontras, *unsharp mask*) yang diizinkan.
3. **Verifikasi Setelah Simpan**: Jangan mengklaim record "tersimpan" sebelum halaman portal menampilkan notifikasi berhasil atau record muncul di daftar dengan data terisi.
4. **Wajib Date Picker Aktif**: Tanggal lahir/tanggal penting tidak boleh diketik mentah jika UI portal memakai *date picker* yang menyisakan teks abu-abu (*placeholder*). Wajib pilih lewat komponen kalender hingga teks berubah aktif/hitam.

## 4. Batasan Mode Read-Only (Audit)
Saat menjalankan perintah audit/crosscheck:
- **Diizinkan**: Navigasi halaman, ubah jumlah baris per halaman, gunakan filter/pencarian, buka halaman detail/lihat.
- **Dilarang**: Klik tombol Tambah, Edit, Simpan, Hapus, Unggah, atau Verifikasi.
