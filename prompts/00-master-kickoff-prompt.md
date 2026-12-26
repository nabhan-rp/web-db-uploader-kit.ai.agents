---
prompt_id: 00-master-kickoff
usage: Salin prompt ini di awal sesi baru setelah melampirkan kit (.md / llms.txt) dan spreadsheet sumber.
---

# Prompt Induk — Memulai Proyek Upload DB Web (Semi-Otomatis)

```text
Saya ingin menjalankan proyek input data massal secara (semi) otomatis ke portal web admin.

=== SUMBER ATURAN & PROFIL ===
- Ikuti seluruh aturan pada Web DB Uploader Kit (SKILL.md dan core/01 s.d. 06).
- Jika memakai mode remote, baca indeks di: {{KIT_BASE_URL}}/llms.txt (atau {{KIT_BASE_URL}}/bundle.md).
- Profil portal target: {{PORTAL_PROFILE_FILE_OR_INLINE}}

=== PARAMETER PROYEK ===
- URL Portal Target      : {{TARGET_PORTAL_URL}}
- File Sumber Data       : {{SOURCE_SPREADSHEET_FILENAME}} (Sheet: {{SOURCE_SHEET_NAME}})
- Kolom Kunci (ID)       : {{PRIMARY_ID_COL}}
- Kolom Media            : {{ID_PHOTO_COL}} dan {{PORTRAIT_PHOTO_COL}}
- Cadence Checkpoint     : per {{CHECKPOINT_SIZE}} record (eksekusi batch {{RECORDS_PER_CALL}} record per panggilan browser)
- Tombol Simpan          : {{SAVE_BUTTON_LABEL}}
- Tombol DILARANG Klik   : {{VERIFY_BUTTON_LABEL}}

=== TAHAP AWAL YANG DIMINTA ===
1. Jalankan Fase 1 (Pre-Flight): cek duplikasi/status ID di portal, validasi pola ID vs TTL/Gender, lalu buat daftar antrean "Belum Terdaftar" bernomor urut tetap (#01 s.d. #N).
2. Jalankan Fase 2 (Persiapan Media): unduh media untuk batch awal, normalisasi format ke JPEG/PNG, dan lakukan inspeksi visual untuk mendeteksi foto salah orang, buram, atau tidak sesuai SOP.
3. Laporkan ringkasan hasil Pre-Flight dan daftar anomali awal sebelum mulai input Batch 1.
```
