# PRD — Catatan Keuangan Pribadi

## 1. Tujuan Aplikasi
Membantu pengguna mencatat pemasukan dan pengeluaran harian secara cepat, memantau saldo terkini secara otomatis, serta mencari ulang riwayat transaksi langsung di browser tanpa backend.

## 2. Daftar Fitur Bertahap
### Iterasi 1: Form Transaksi & Penyimpanan Lokal (`fitur/form-transaksi`)
- Input judul/keterangan transaksi (wajib, maks. 50 karakter).
- Input nominal angka positif dalam Rupiah (Rp).
- Pilihan jenis transaksi: `pemasukan` atau `pengeluaran`.
- Pilihan kategori yang menyesuaikan jenis transaksi:
  - Pemasukan: `Uang Saku`, `Gaji`, `Lainnya`
  - Pengeluaran: `Makan`, `Transport`, `Kebutuhan`, `Tagihan`, `Lainnya`
- Input tanggal transaksi (default hari ini).
- Penyimpanan otomatis ke `localStorage` dengan key `keuangan-pribadi-transaksi`.

### Iterasi 2: Ringkasan Saldo & Daftar Transaksi (`fitur/ringkasan-daftar`)
- Tiga kartu ringkasan otomatis: **Total Saldo**, **Total Pemasukan**, dan **Total Pengeluaran**.
- Daftar riwayat transaksi terurut dari tanggal terbaru dengan format mata uang `Rp`.
- Penanda warna berbeda antara pemasukan (hijau) dan pengeluaran (merah).
- Tombol **Hapus** untuk setiap item transaksi.

### Iterasi 3: Filter & Pencarian Transaksi (`fitur/filter-pencarian`)
- Filter berdasarkan jenis: `Semua`, `Pemasukan`, `Pengeluaran`.
- Filter berdasarkan kategori transaksi.
- Input pencarian teks (*case-insensitive*) berdasarkan keterangan transaksi.
- Pesan kosong yang jelas saat tidak ada transaksi yang cocok.

### Iterasi Lanjutan (Penyempurnaan Fitur)
- **Edit Transaksi:** Pengguna dapat mengubah keterangan, nominal, jenis, kategori, dan tanggal transaksi yang sudah tersimpan beserta tombol **Batal**.
- **Reset Filter & Penghitung (`fitur/reset-filter-dan-info`):** Menampilkan jumlah transaksi tersaring (`Menampilkan X dari Y transaksi`) dan tombol **Reset Filter**.
- **Export CSV (`fitur/export-csv`):** Mengunduh daftar transaksi yang sedang tampil ke file `.csv` dengan dukungan karakter UTF-8.

## 3. Kontrak Struktur Data
Setiap transaksi disimpan sebagai objek:
```json
{
  "id": 1734729600000,
  "title": "Makan siang",
  "amount": 25000,
  "type": "pengeluaran",
  "category": "Makan",
  "date": "2026-12-21"
}
```