---
prompt_id: 03-readonly-audit
usage: Gunakan untuk audit kelengkapan (daftar + detail 1/1) tanpa memicu tombol konfirmasi edit/simpan.
---

# Prompt Fase 4 — Audit Read-Only (Daftar + Detail 1-per-1)

```text
Lakukan AUDIT 100% READ-ONLY terhadap seluruh record yang sudah diinput di {{TARGET_PORTAL_URL}}.
PENTING: JANGAN ubah, JANGAN tambah, JANGAN simpan, dan JANGAN klik Verifikasi. Cukup tampung semua temuan terlebih dahulu agar tidak memicu konfirmasi perubahan.

Jalankan 2 tahap:
1. Audit Daftar (ubah "Baris per halaman" ke opsi maksimum, mis. 100):
   - Cek apakah seluruh ID terinput ada di daftar (0 hilang).
   - Cek apakah kolom turunan (mis. Usia) terisi semua (tidak "—"/kosong).
   - Cek apakah foto profil tampil (bukan avatar default) dan status tetap "Baru".
2. Audit Detail 1-per-1 (buka halaman detail per batch 10–16 record secara berurutan):
   - Cek apakah lampiran Foto Dokumen ID benar-benar terunggah, tampil, tidak rusak, dan nilainya terbaca.
   - Cek apakah ada kolom detail wajib yang kosong.

Laporkan hasil audit terpisah antara:
- Temuan kritis (data/foto kosong, rusak, atau terlewat) -> untuk diperbaiki nanti.
- Catatan minor (opsional).
```
