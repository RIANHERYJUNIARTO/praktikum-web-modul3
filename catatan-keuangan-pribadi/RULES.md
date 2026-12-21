# RULES — Pedoman Pengembangan & Workflow

## 1. Standar Kode & Struktur
- Menggunakan React + Vite dengan ekstensi file `.jsx` untuk seluruh komponen UI.
- Tanpa library UI, CSS framework, atau ikon eksternal; seluruh gaya ditulis di `src/App.css` dan `src/index.css`.
- Komponen dipisahkan di dalam folder `src/components/`: `TransactionForm.jsx`, `SummaryCards.jsx`, dan `TransactionList.jsx`.
- Nama field objek transaksi (`id`, `title`, `amount`, `type`, `category`, `date`) dan key `localStorage` (`keuangan-pribadi-transaksi`) wajib mengikuti kontrak di `PRD.md`.
- Format angka Rupiah menggunakan `Intl.NumberFormat('id-ID')`.

## 2. Alur Git & Pull Request
- Proyek berada di dalam repositori `praktikum-web-modul3` pada subfolder `catatan-keuangan-pribadi` (tanpa nested `git init`).
- Branch `main` selalu dalam kondisi bisa di-*build* (`npm run build` lolos tanpa error).
- Setiap fitur baru dikerjakan di *feature branch* terpisah (`fitur/...`).
- Setiap Pull Request wajib mengarah ke `base: main`, menyertakan deskripsi ringkas perubahan dan cara uji, serta disinkronkan ke lokal via `git pull origin main` setelah di-*merge*.
- Pesan commit memakai format konvensional: `feat(...)`, `fix(...)`, `chore(...)`, `docs(...)`.