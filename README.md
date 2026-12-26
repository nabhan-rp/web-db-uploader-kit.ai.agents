---
title: Web DB Uploader Kit (LLM-Assisted Semi-Auto Portal Data Entry)
version: 1.0.0
license: MIT
modes:
  - manual-upload (Gemini Task / Add Files / Gem / Project Knowledge)
  - github-raw-fetch
  - cloudflare-workers-pages
pii_policy: strict-zero-pii
---

# Web DB Uploader Kit

Framework dokumentasi, skill, prompt, dan *guardrails* berbasis Markdown (`.md`) untuk mempercepat proses **input massal data ke portal web admin** secara (semi) otomatis menggunakan asisten LLM dengan kemampuan *browser automation* — tanpa hardcode ke satu situs tertentu dan tanpa data pribadi.

## Struktur Folder

```text
web-db-uploader-kit/
├── README.md                            # Panduan utama & cara pakai 3 mode
├── llms.txt                             # Indeks penemuan standar untuk LLM
├── manifest.json                        # Manifest mesin untuk fetch otomatis
├── SKILL.md                             # Ringkasan skill padat (drop-in untuk Gem/Task)
├── core/
│   ├── 01-workflow-end-to-end.md        # Alur 5 fase: Pre-flight -> Media -> Input -> Audit -> Rekap
│   ├── 02-rules-guards-boundaries.md    # Aturan keras, batasan keamanan, dan pemisahan Simpan vs Verifikasi
│   ├── 03-data-reconciliation.md        # Hierarki sumber kebenaran (Dokumen ID vs Spreadsheet) & log anomali
│   ├── 04-media-and-crop-sop.md         # Standar crop pas foto & dokumen ID, batas edit generatif vs non-generatif
│   ├── 05-browser-friction-playbook.md  # Taktik menghadapi masked input, klik Lanjutkan/Izinkan, dan batas langkah
│   └── 06-audit-and-recap-protocol.md   # Protokol audit read-only 2 tahap & spesifikasi rekap akhir CSV/XLSX
├── prompts/
│   ├── 00-master-kickoff-prompt.md      # Prompt induk untuk memulai proyek upload baru
│   ├── 01-preflight-check-prompt.md     # Prompt cek duplikasi & validasi pola ID
│   ├── 02-batch-input-prompt.md         # Prompt eksekusi input per batch dengan checkpoint
│   ├── 03-readonly-audit-prompt.md      # Prompt audit read-only tanpa memicu tombol konfirmasi
│   └── 04-final-recap-prompt.md         # Prompt pembuatan rekap akhir Excel + CSV
├── profiles/
│   ├── portal-profile.template.md       # Template konfigurasi portal (isi sesuai target portal Anda)
│   └── example-membership-portal.md     # Contoh isian generik untuk portal keanggotaan/organisasi
└── deploy/
    ├── wrangler.toml                    # Konfigurasi siap pakai Cloudflare Workers / Pages
    ├── worker.js                        # Worker ringan penyaji /llms.txt, /bundle.md, dan semua file .md
    └── index.html                       # Halaman statis ringkas untuk Cloudflare Pages
```

## 3 Mode Penggunaan (Dual / Triple Mode)

### Mode 1 — Upload Manual (Gemini Task / Add Files / Gem / Project)
1. Ekstrak file `.zip` ini (atau unggah langsung folder `core/`, `SKILL.md`, dan `profiles/` yang sudah diisi ke kolom *Add Files* / *Knowledge*).
2. Isi salinan `profiles/portal-profile.template.md` dengan URL portal target, nama kolom, dan aturan dropdown milik Anda (tanpa mencantumkan data pribadi anggota).
3. Tempel prompt dari `prompts/00-master-kickoff-prompt.md`, lampirkan spreadsheet sumber Anda, lalu jalankan.

### Mode 2 — Fetch via GitHub (Raw Content)
1. Push isi folder `web-db-uploader-kit/` ke repositori GitHub publik Anda (mis. `https://github.com/<username>/<repo>`).
2. Di awal sesi LLM, arahkan asisten membaca indeks:
   ```text
   Baca https://raw.githubusercontent.com/<username>/<repo>/main/llms.txt
   lalu ikuti seluruh aturan pada file core/ yang tercantum di dalamnya.
   ```
3. Simpan profil portal spesifik Anda di cabang/file terpisah atau lampirkan langsung di chat agar repositori tetap bersih dan generik.

### Mode 3 — Serve / Download via Cloudflare Workers atau Cloudflare Pages
1. **Cloudflare Pages (Statis):** Hubungkan repositori GitHub ke Cloudflare Pages dengan *Build output directory* `/` (root) atau salin `deploy/index.html` ke root sebagai halaman indeks. File dapat diakses langsung via `https://<project>.pages.dev/llms.txt` atau domain kustom `https://<subdomain>.<domain>/core/01-workflow-end-to-end.md`.
2. **Cloudflare Workers (Dinamis + `/bundle.md`):**
   - Salin `deploy/wrangler.toml` dan `deploy/worker.js` ke root repositori.
   - Sesuaikan `GITHUB_OWNER`, `GITHUB_REPO`, dan `GITHUB_BRANCH` pada `wrangler.toml`.
   - Jalankan `npx wrangler deploy`.
   - Worker akan menyajikan:
     - `GET /llms.txt` — indeks LLM
     - `GET /manifest.json` — daftar file JSON
     - `GET /bundle.md` — gabungan seluruh dokumen `SKILL.md` + `core/*.md` dalam 1 request (paling hemat untuk *single-fetch* LLM)
     - `GET /<path>.md` — file individual dengan header `text/markdown; charset=utf-8` dan CORS aktif.

## Aturan Privasi Ketat
Jangan pernah melakukan *commit* atau memasukkan **data pribadi (PII)** — seperti nama asli, nomor identitas (NIK/KTP/Paspor), nomor telepon, alamat rumah, atau tautan foto pribadi — ke dalam file `.md` di dalam paket ini maupun ke repositori publik. Data operasional hanya boleh dilampirkan langsung di sesi kerja privat.
