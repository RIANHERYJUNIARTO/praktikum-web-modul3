import { useState } from 'react';

const SEMUA_KATEGORI = {
  Semua: ['Uang Saku', 'Gaji', 'Makan', 'Transport', 'Kebutuhan', 'Tagihan', 'Lainnya'],
  pemasukan: ['Uang Saku', 'Gaji', 'Lainnya'],
  pengeluaran: ['Makan', 'Transport', 'Kebutuhan', 'Tagihan', 'Lainnya'],
};

const FILTER_JENIS = [
  { value: 'Semua', label: 'Semua' },
  { value: 'pemasukan', label: 'Pemasukan' },
  { value: 'pengeluaran', label: 'Pengeluaran' },
];

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

function formatTanggal(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function escapeCsvValue(value) {
  const stringValue = String(value ?? '');
  return `"${stringValue.replace(/"/g, '""')}"`;
}

function getCsvFilename() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `catatan-keuangan-${year}-${month}-${day}.csv`;
}

function TransactionList({
  transactions,
  onDeleteTransaction,
  onEditTransaction,
  editingId,
}) {
  const [typeFilter, setTypeFilter] = useState('Semua');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const isFilterActive =
    typeFilter !== 'Semua' ||
    categoryFilter !== 'Semua' ||
    searchQuery.trim() !== '';

  const handleTypeFilter = (value) => {
    setTypeFilter(value);
    setCategoryFilter('Semua');
  };

  const handleResetFilter = () => {
    setTypeFilter('Semua');
    setCategoryFilter('Semua');
    setSearchQuery('');
  };

  const filteredTransactions = transactions
    .filter((item) => {
      const matchesType = typeFilter === 'Semua' || item.type === typeFilter;
      const matchesCategory =
        categoryFilter === 'Semua' || item.category === categoryFilter;
      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchesType && matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (b.date !== a.date) {
        return b.date.localeCompare(a.date);
      }
      return b.id - a.id;
    });

  const handleExportCsv = () => {
    if (filteredTransactions.length === 0) return;

    const header = ['Tanggal', 'Keterangan', 'Jenis', 'Kategori', 'Nominal'];
    const rows = filteredTransactions.map((item) => [
      escapeCsvValue(item.date),
      escapeCsvValue(item.title),
      escapeCsvValue(item.type),
      escapeCsvValue(item.category),
      escapeCsvValue(item.amount),
    ]);

    const csvContent =
      '\uFEFF' + [header.join(','), ...rows.map((row) => row.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', getCsvFilename());
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="kartu">
      <div className="header-riwayat">
        <h2>Riwayat Transaksi</h2>
        {transactions.length > 0 && (
          <div className="grup-header-kanan">
            <p className="info-jumlah">
              Menampilkan {filteredTransactions.length} dari {transactions.length}{' '}
              transaksi
            </p>
            <button
              type="button"
              className="tombol tombol-export"
              onClick={handleExportCsv}
              disabled={filteredTransactions.length === 0}
            >
              Export CSV
            </button>
          </div>
        )}
      </div>

      <input
        type="text"
        className="input"
        placeholder="Cari keterangan transaksi..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ marginBottom: '12px' }}
      />

      <div className="baris-filter">
        <div className="grup-tombol">
          {FILTER_JENIS.map((jenis) => (
            <button
              key={jenis.value}
              type="button"
              className={`tombol tombol-filter ${
                typeFilter === jenis.value ? 'aktif' : ''
              }`}
              onClick={() => handleTypeFilter(jenis.value)}
            >
              {jenis.label}
            </button>
          ))}
        </div>

        <div className="grup-filter-kanan">
          <select
            className="input"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ width: 'auto', minWidth: '150px' }}
          >
            <option value="Semua">Semua Kategori</option>
            {SEMUA_KATEGORI[typeFilter].map((kat) => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="tombol tombol-reset"
            onClick={handleResetFilter}
            disabled={!isFilterActive}
          >
            Reset Filter
          </button>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="kosong">
          {transactions.length === 0
            ? 'Belum ada transaksi. Tambahkan transaksi pertama di atas.'
            : 'Tidak ada transaksi yang cocok dengan filter atau pencarian.'}
        </p>
      ) : (
        <ul className="daftar-transaksi">
          {filteredTransactions.map((item) => (
            <li
              key={item.id}
              className={`item-transaksi ${
                editingId === item.id ? 'sedang-edit' : ''
              }`}
            >
              <div className="info-transaksi">
                <p className="judul-transaksi">{item.title}</p>
                <p className="meta-transaksi">{formatTanggal(item.date)}</p>
              </div>

              <span className={`badge badge-${item.type}`}>
                {item.category}
              </span>

              <span className={`nominal nominal-${item.type}`}>
                {item.type === 'pemasukan' ? '+ ' : '- '}
                {formatRupiah(item.amount)}
              </span>

              <div className="aksi-item">
                <button
                  type="button"
                  className="tombol tombol-edit"
                  onClick={() => onEditTransaction(item)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="tombol tombol-hapus"
                  onClick={() => onDeleteTransaction(item.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TransactionList;