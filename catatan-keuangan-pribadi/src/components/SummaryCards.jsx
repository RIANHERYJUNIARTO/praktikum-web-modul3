function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

function SummaryCards({ transactions }) {
  const totalPemasukan = transactions
    .filter((item) => item.type === 'pemasukan')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalPengeluaran = transactions
    .filter((item) => item.type === 'pengeluaran')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalSaldo = totalPemasukan - totalPengeluaran;

  return (
    <section className="grid-ringkasan">
      <div className="kartu-ringkasan">
        <p className="label">Total Saldo</p>
        <p className="nilai nilai-saldo">{formatRupiah(totalSaldo)}</p>
      </div>
      <div className="kartu-ringkasan">
        <p className="label">Total Pemasukan</p>
        <p className="nilai nilai-masuk">{formatRupiah(totalPemasukan)}</p>
      </div>
      <div className="kartu-ringkasan">
        <p className="label">Total Pengeluaran</p>
        <p className="nilai nilai-keluar">{formatRupiah(totalPengeluaran)}</p>
      </div>
    </section>
  );
}

export default SummaryCards;