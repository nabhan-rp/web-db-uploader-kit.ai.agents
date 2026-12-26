---
prompt_id: 01-preflight-check
usage: Gunakan jika ingin mengecek status terdaftar/belum terdaftar dan validasi pola ID saja sebelum input.
---

# Prompt Fase 1 — Pre-Flight & Validasi Pola ID (Read-Only)

```text
Lakukan pengecekan Pre-Flight (100% READ-ONLY, jangan ubah atau tambah data apa pun) terhadap seluruh baris di {{SOURCE_SPREADSHEET_FILENAME}} pada portal {{TARGET_PORTAL_URL}}:

1. Periksa setiap {{PRIMARY_ID_COL}} apakah sudah terdaftar di portal atau belum.
2. Pisahkan hasilnya ke dalam file Excel baru dengan sheet:
   - Rekapitulasi (ringkasan per {{GROUPING_COLUMN}})
   - Belum Terdaftar (bernomor urut #01 s.d. #N)
   - Sheet detail per {{GROUPING_COLUMN}}
3. Jalankan validasi pola ID terhadap Tanggal Lahir & Jenis Kelamin di spreadsheet; tandai baris yang tidak cocok sebagai kandidat anomali.
4. Sajikan ringkasan jumlah Terdaftar vs Belum Terdaftar serta daftar kandidat anomali.
```
