# EduSphere International — Paket Implementasi Google Sites & Ekosistem Sekolah

Paket ini menyatukan seluruh fitur yang telah dirancang:
1. `index.html` — Portal interaktif siap di-embed ke **Google Sites** (Insert → Embed → By URL / Embed Code), mencakup:
   - 6 role inti + atribusi berlapis (`siswa`, `guru`, `wali`, `staf_admin`, `pengurus_yayasan_komite`, `pengelola_gedung`)
   - Zona terpisah `alumni` dan `sponsor_event`
   - Kebijakan *Zero-Interaction* (tanpa Add Friend & tanpa Block mandiri)
   - Absen multi-lapis (masuk–pulang, per jam mapel, indikasi biometrik/device)
   - *Evidence grading* berbantuan AI (approval final oleh guru) + Lab Bahasa Digital
   - Antrean *review* kredit poin `+ / -` per bagian
   - *Marketplace* kantin + pre-order slot + barcode ID + SPP & patungan
   - Konfigurasi biaya sistem & pajak + *ledger* terpisah + slot AdSense selektif di portal publik
   - Pengelola gedung (sampah, air, listrik/lampu, taman, KIR)
   - UKS klinis + alergi + MBG + GPS *time-window* & tombol SOS
   - Feed narasi, e-voting kelas & OSIS, serta G-Form *intake* potensi
   - *Audit log* + tombol *Apps Script Sync*
2. `apps_script_bridge.gs` — *Webhook* Google Apps Script ke Google Sheets untuk mencatat *audit bridge* dari Google Sites.
3. `firestore.rules` — Kontrak keamanan produksi untuk isolasi role, atribusi, UKS, *ledger*, dan sponsor.
