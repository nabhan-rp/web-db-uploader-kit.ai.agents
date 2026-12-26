---
prompt_id: 02-batch-input
usage: Gunakan untuk menjalankan atau melanjutkan batch input dengan aturan konsisten.
---

# Prompt Fase 3 — Eksekusi Input Batch Ber-Checkpoint

```text
Lanjutkan input data ke {{TARGET_PORTAL_URL}} untuk batch berikutnya ({{START_NO}} s.d. {{END_NO}}) sesuai aturan core/02 s.d. core/05:

- Jalankan {{RECORDS_PER_CALL}} record per panggilan browser (rangkai 2 panggilan untuk checkpoint {{CHECKPOINT_SIZE}} record jika tidak ada jeda manual).
- Rekonsiliasi data: ikuti Dokumen ID untuk identitas tetap & alamat; ambil nilai tertinggi untuk field bertingkat (Pendidikan); ambil spreadsheet untuk field dinamis (Pekerjaan, No HP).
- Crop Pas Foto: kepala & penutup kepala utuh dengan ruang margin atas.
- Crop Foto ID: penuh tepi-ke-tepi tanpa terpotong. Jangan gunakan AI generatif pada Foto ID.
- Tanggal Lahir wajib dipilih via date picker sampai teks aktif/hitam.
- Alamat Domisili: pilih "{{SAME_ADDRESS_OPTION}}".
- Centang validasi lalu klik "{{SAVE_BUTTON_LABEL}}". JANGAN klik "{{VERIFY_BUTTON_LABEL}}".
- Jika ada input masked (NIK/HP) atau tombol tertahan pengaman, isi semua kolom lain dulu, berhenti bersih tanpa mengulang klik yang diblokir, lalu berikan teks siap copy-paste agar saya cukup klik Simpan dan balas "Lanjutkan".
```
