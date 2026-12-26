---
profile_type: portal-configuration-example
domain: generic-membership-portal
pii_included: false
---

# Contoh Profil Portal Keanggotaan / Organisasi (Generik)

Contoh berikut memperlihatkan cara mengisi `portal-profile.template.md` untuk portal keanggotaan 2-tahap (Tahap 1: Modal Anggota Baru -> Tahap 2: Detail Personal, Unggah KTP & Pas Foto, Domisili). Ganti seluruh token `{{...}}` dengan nilai portal Anda sendiri.

```yaml
portal:
  name: "Portal Keanggotaan Organisasi (Contoh)"
  list_url: "{{TARGET_PORTAL_URL}}"
  max_rows_per_page: 100
  save_button_label: "Simpan"
  forbidden_button_labels:
    - "Verifikasi"
    - "Hapus"

workflow_stages:
  stage_1_fields:
    - primary_id: "NIK"
    - full_name: "Nama Lengkap"
    - region_hierarchy: ["Provinsi", "Kab/Kota", "Kecamatan", "Kelurahan/Desa"]
    - address: ["Alamat", "RT", "RW"]
  stage_2_sections:
    - personal_data: "DATA PERSONAL"
    - address_domicile: "ALAMAT"
    - validation_checkbox_text: "Dengan ini saya menyatakan bahwa data yang diisi adalah benar."

ui_quirks:
  disabled_fields:
    - "Gelar Depan"
    - "Gelar Belakang"
  date_picker_fields:
    - "Tanggal Lahir"
  masked_or_protected_inputs:
    - "NIK"
    - "Telp / Nomor HP"
  same_address_dropdown_value: "Ya, Sama dengan KTP"

dropdown_exact_values:
  education:
    - "SD"
    - "SMP / Sederajat"
    - "SMA / Sederajat"
    - "D1"
    - "D2"
    - "D3"
    - "S1"
    - "S2"
    - "S3"
  marital_status:
    - "Belum Kawin"
    - "Kawin"
    - "Cerai Hidup"
    - "Cerai Mati"
  occupation:
    - "Buruh"
    - "Petani"
    - "Nelayan"
    - "Guru"
    - "PNS"
    - "Wirausaha"
    - "Karyawan Swasta"
    - "Pelajar/Mahasiswa"
    - "Mengurus Rumah Tangga"
    - "Pedagang"
    - "Pensiunan"
    - "Wiraswasta"
    - "Belum/Tidak Bekerja"
    - "Lainnya"

spreadsheet_to_portal_mapping:
  occupation:
    "Ibu Rumah Tangga": "Mengurus Rumah Tangga"
    "IRT": "Mengurus Rumah Tangga"
    "Pelajar": "Pelajar/Mahasiswa"
    "Mahasiswa": "Pelajar/Mahasiswa"
    "Tidak Bekerja": "Belum/Tidak Bekerja"
  education:
    "SLTP": "SMP / Sederajat"
    "SMP": "SMP / Sederajat"
    "SLTA": "SMA / Sederajat"
    "SMA": "SMA / Sederajat"
    "SMK": "SMA / Sederajat"

media_rules:
  id_card_photo:
    generative_ai_allowed: false
    non_generative_enhance_allowed: true
    crop_rule: "Seluruh kartu KTP utuh tepi-ke-tepi tanpa terpotong"
  portrait_photo:
    crop_rule: "Kepala, rambut/penutup kepala utuh dengan margin atas yang jelas"
    sop_edit_allowed: true
    sop_reference_asset: "{{UNIFORM_REFERENCE_IMAGE_FILENAME}}"
    conditional_rules:
      - condition: "Agama == Islam && Jenis Kelamin == Perempuan && tanpa penutup kepala"
        action: "Sesuaikan dengan SOP seragam & hijab tanpa mengubah wajah/ekspresi asli"

batching:
  records_per_browser_call: 2
  records_per_user_checkpoint: 4
  audit_detail_batch_size: 15
```
