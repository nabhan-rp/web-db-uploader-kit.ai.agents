---
profile_type: portal-configuration-template
pii_included: false
---

# Template Profil Portal Target (`portal-profile`)

Salin file ini, isi sesuai portal web target Anda, lalu lampirkan saat memulai proyek. **Jangan masukkan data pribadi (PII) di file ini.**

```yaml
portal:
  name: "{{PORTAL_NAME}}"
  list_url: "{{TARGET_PORTAL_URL}}"
  max_rows_per_page: 100
  save_button_label: "{{SAVE_BUTTON_LABEL}}"         # contoh: "Simpan"
  forbidden_button_labels:
    - "{{VERIFY_BUTTON_LABEL}}"                      # contoh: "Verifikasi", "Approve", "Publish"

workflow_stages:
  stage_1_fields:
    - primary_id: "{{PRIMARY_ID_FIELD_LABEL}}"       # contoh: "NIK"
    - full_name: "{{FULL_NAME_FIELD_LABEL}}"         # contoh: "Nama"
    - region_hierarchy: ["Provinsi", "Kab/Kota", "Kecamatan", "Kelurahan/Desa"]
    - address: ["Alamat", "RT", "RW"]
  stage_2_sections:
    - personal_data: "{{PERSONAL_SECTION_LABEL}}"
    - address_domicile: "{{ADDRESS_SECTION_LABEL}}"
    - validation_checkbox_text: "{{VALIDATION_CHECKBOX_TEXT}}"

ui_quirks:
  disabled_fields:
    - "{{DISABLED_FIELD_1}}"                         # contoh: "Gelar Depan"
    - "{{DISABLED_FIELD_2}}"                         # contoh: "Gelar Belakang"
  date_picker_fields:
    - "{{DATE_FIELD_1}}"                             # wajib pilih via kalender hingga teks aktif/hitam
  masked_or_protected_inputs:
    - "{{MASKED_FIELD_1}}"                           # contoh: "NIK", "No HP"
  same_address_dropdown_value: "{{SAME_ADDRESS_OPTION}}"

dropdown_exact_values:
  education: []                                      # isi opsi persis dari UI portal
  marital_status: []                                 # isi opsi persis dari UI portal
  occupation: []                                     # isi opsi persis dari UI portal

spreadsheet_to_portal_mapping:
  occupation:
    "{{RAW_EXCEL_VALUE_1}}": "{{EXACT_PORTAL_VALUE_1}}"
  education:
    "{{RAW_EXCEL_VALUE_2}}": "{{EXACT_PORTAL_VALUE_2}}"

media_rules:
  id_card_photo:
    generative_ai_allowed: false
    non_generative_enhance_allowed: true
    crop_rule: "Full edge-to-edge card without clipping corners or text"
  portrait_photo:
    crop_rule: "Full head and headwear with clear top margin; never clip top of head"
    sop_edit_allowed: false                          # ubah ke true hanya jika ada SOP seragam/atribut resmi
    sop_reference_asset: "{{OPTIONAL_REFERENCE_IMAGE}}"
    conditional_rules:
      - condition: "{{OPTIONAL_CONDITION}}"          # contoh: "Agama == Islam"
        action: "{{OPTIONAL_ACTION}}"

batching:
  records_per_browser_call: 2
  records_per_user_checkpoint: 4
  audit_detail_batch_size: 15
```
