---
prompt_id: 04-final-recap
usage: Gunakan setelah audit selesai untuk menghasilkan file Excel + CSV rekap akhir.
---

# Prompt Fase 5 — Pembuatan Rekap Akhir (Excel + CSV)

```text
Berdasarkan hasil input dan audit akhir di {{TARGET_PORTAL_URL}}, buatkan file rekap akhir dalam 2 format:
1. REKAP_INPUT_{{PROJECT_CODE}}.xlsx dengan 4 sheet:
   - Rekapitulasi (KPI cards, ringkasan per {{GROUPING_COLUMN}} dengan formula COUNTIF/COUNTIFS, dan 1 stacked bar chart yang muat rapi 1 halaman).
   - Detail Semua Record (seluruh antrean awal, ID sumber vs ID diinput, status input, status verifikasi, kategori anomali, dan catatan rekonsiliasi; simpan ID & No HP sebagai teks).
   - Daftar Anomali (khusus record yang dilewati dan yang diinput dengan penyesuaian).
   - Sisa Belum Terdaftar (Update) (hanya record yang belum berhasil diinput beserta alasan & tindak lanjut).
2. REKAP_INPUT_{{PROJECT_CODE}}.csv (UTF-8 with BOM, salinan datar dari sheet Detail Semua Record).

Validasi seluruh formula (0 error) dan periksa pratinjau visual sebelum dikirim.
```
