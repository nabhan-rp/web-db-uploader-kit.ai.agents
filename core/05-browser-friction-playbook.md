---
module: 05-browser-friction-playbook
role: browser-automation-optimization
---

# Playbook Mengurangi Hambatan Browser (Konsistensi & Kecepatan)

Saat menjalankan otomasi browser lewat LLM, operator sering menemui jeda seperti permintaan klik **"Lanjutkan"**, **"Izinkan"**, kolom ID/telepon yang tiba-tiba berubah menjadi **tipe password (*masked*)**, atau klik tombol yang tertahan pengaman. Dokumen ini merangkum penyebab dan cara menanganinya secara sistematis agar alur tetap cepat dan konsisten.

## 1. Mengapa Hambatan Terjadi?

| Gejala di Browser | Penyebab Teknis | Solusi Operasional |
|---|---|---|
| **Kolom NIK / No. HP berubah jadi `••••` (masked)** | Sistem keamanan browser mendeteksi input sensitif (pola 16 digit / nomor telepon / atribut `type="password"` atau proteksi anti-autofill). | **Jangan dipaksa ketik ulang berkali-kali.** Biarkan LLM mengisi **seluruh kolom lain** sampai tuntas, lalu kirimkan 1 blok `text` berisi angka NIK/HP agar operator cukup *paste* -> klik **Simpan**. |
| **Klik tombol `Simpan` / `Crop & Simpan` / `+ Tambah` diblokir pengaman** | *Safety guard* browser memblokir aksi klik pada elemen yang dianggap sensitif/berisiko di sesi tertentu. | **Aturan berhenti bersih:** Jangan mengulang klik yang sama. Laporkan posisi modal yang sudah siap, minta operator klik 1 tombol tersebut, lalu balas `Lanjutkan`. |
| **Sesi berhenti di tengah batch** | Batas jumlah langkah (*step limit*) per satu panggilan aktuasi browser tercapai. | Batasi **2 record per panggilan aktuasi browser** (atau 10–16 record per batch untuk audit *read-only*). |
| **Banyak dialog konfirmasi "Izinkan" saat audit** | Prompt audit tercampur dengan instruksi edit/simpan sehingga memicu gerbang konfirmasi aksi tulis. | Pisahkan total antara **sesi audit (*100% read-only*)** dan **sesi perbaikan**. Pada audit, tegaskan `READ-ONLY: JANGAN ubah, JANGAN simpan, JANGAN klik Verifikasi`. |
| **Usia / Tanggal tersimpan kosong (`—`) meski sudah diketik** | Komponen *date picker* web hanya menyimpan nilai jika dipilih lewat kalender, bukan sekadar diketik ke input *placeholder*. | Wajib klik/pilih tanggal lewat *date picker* sampai warna teks berubah hitam/aktif, dan verifikasi di daftar setelah simpan. |

## 2. Pola Batching & Checkpoint Optimal

### A. Mode Input Data (Write Mode)
- **Ukuran per panggilan browser:** `2 record` (paling stabil sebelum batas langkah).
- **Cadence checkpoint operator:** `4 record` (jalankan **2 panggilan berurutan `2 + 2`** dalam satu giliran; jika panggilan pertama lancar tanpa *masked input*, langsung lanjut panggilan kedua tanpa memotong alur operator).
- **Pre-check State Sebelum Klik**: Selalu instruksikan agen browser untuk memeriksa kondisi layar saat ini lebih dulu:
  - *"Jika formulir Tahap 2 untuk `#XX` sudah terbuka, langsung lanjutkan isi; jika kembali ke daftar, buka dari daftar."*
  - Ini mencegah kerja ulang ketika operator baru saja mengklik tombol **Simpan** atau **Crop & Simpan**.

### B. Mode Audit Kelengkapan (Read-Only Mode)
- **Tahap 1 (Scan Daftar):** Ubah `Baris per halaman` ke nilai maksimum (`50` atau `100`). Cek seluruh 50–100 baris sekaligus dalam **1 panggilan** tanpa membuka form dan tanpa memicu konfirmasi tulis.
- **Tahap 2 (Scan Detail 1-per-1):** Bagi total record menjadi batch **10–16 record per panggilan berurutan**. Agen membuka halaman detail secara *read-only*, memeriksa keberadaan lampiran (Foto ID, Pas Foto) dan kelengkapan field, lalu melanjutkannya ke batch berikutnya dalam satu alur.

## 3. Format Serah Terima (Handoff) Cepat ke Operator
Ketika input *masked* atau klik manual tidak terhindarkan, LLM wajib menggunakan format serah terima standar agar operator bisa menyelesaikannya dalam `< 5 detik`:

```markdown
**[Status Singkat]** `#NN NAMA_ENTITAS` tersimpan (`Baru`). Progres: `X/Y selesai`.

Modal/Form untuk **`#MM NAMA_BERIKUTNYA`** sudah terisi lengkap, tinggal kolom **`{{MASKED_FIELD}}`**.
Silakan tempel nilai berikut, lalu klik **Simpan** (tanpa Verifikasi):

```text
{{VALUE_TO_PASTE}}
```

Balas **Lanjutkan** setelah tersimpan.
```

## 4. Tips Lingkungan Eksekusi (Sandbox)
- Simpan seluruh file gambar yang sudah disiapkan di direktori sementara yang konsisten (mis. `/tmp/{{ID}}_id.jpg`, `/tmp/{{ID}}_portrait.jpg`).
- Sebelum memulai batch baru setelah jeda lama, lakukan 1 cek cepat keberadaan file (`ls`) agar tidak terkena error `file not found` jika container sempat reset — jika hilang, unduh ulang otomatis dari tautan spreadsheet sumber.
