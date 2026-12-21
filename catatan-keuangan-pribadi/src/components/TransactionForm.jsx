import { useState } from 'react';

const KATEGORI_BY_TYPE = {
  pemasukan: ['Uang Saku', 'Gaji', 'Lainnya'],
  pengeluaran: ['Makan', 'Transport', 'Kebutuhan', 'Tagihan', 'Lainnya'],
};

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function TransactionForm({
  onAddTransaction,
  editingTransaction,
  onUpdateTransaction,
  onCancelEdit,
}) {
  const [title, setTitle] = useState(editingTransaction?.title ?? '');
  const [amount, setAmount] = useState(
    editingTransaction ? String(editingTransaction.amount) : ''
  );
  const [type, setType] = useState(editingTransaction?.type ?? 'pengeluaran');
  const [category, setCategory] = useState(
    editingTransaction?.category ?? KATEGORI_BY_TYPE.pengeluaran[0]
  );
  const [date, setDate] = useState(editingTransaction?.date ?? getTodayDate());
  const [error, setError] = useState('');

  const handleTypeChange = (e) => {
    const newType = e.target.value;
    setType(newType);
    setCategory(KATEGORI_BY_TYPE[newType][0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const numericAmount = Number(amount);

    if (!trimmedTitle) {
      setError('Keterangan transaksi wajib diisi.');
      return;
    }

    if (trimmedTitle.length > 50) {
      setError('Keterangan maksimal 50 karakter.');
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Nominal harus berupa angka lebih dari 0.');
      return;
    }

    if (!date) {
      setError('Tanggal transaksi wajib dipilih.');
      return;
    }

    const payload = {
      id: editingTransaction ? editingTransaction.id : Date.now(),
      title: trimmedTitle,
      amount: Math.round(numericAmount),
      type,
      category,
      date,
    };

    if (editingTransaction) {
      onUpdateTransaction(payload);
    } else {
      onAddTransaction(payload);
      setTitle('');
      setAmount('');
      setDate(getTodayDate());
      setError('');
    }
  };

  return (
    <section className="kartu">
      <h2>{editingTransaction ? 'Edit Transaksi' : 'Tambah Transaksi'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <input
            type="text"
            className="input"
            placeholder="Keterangan (mis. Makan siang)"
            maxLength={50}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="number"
            className="input"
            placeholder="Nominal (Rp)"
            min="1"
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="form-baris">
          <select className="input" value={type} onChange={handleTypeChange}>
            <option value="pengeluaran">Pengeluaran</option>
            <option value="pemasukan">Pemasukan</option>
          </select>

          <select
            className="input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {KATEGORI_BY_TYPE[type].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <input
            type="date"
            className="input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <div className="grup-aksi-form">
            <button type="submit" className="tombol tombol-utama">
              {editingTransaction ? 'Simpan' : 'Tambah'}
            </button>
            {editingTransaction && (
              <button
                type="button"
                className="tombol tombol-batal"
                onClick={onCancelEdit}
              >
                Batal
              </button>
            )}
          </div>
        </div>

        {error && <p className="pesan-error">{error}</p>}
      </form>
    </section>
  );
}

export default TransactionForm;