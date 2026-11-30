export default function MobilLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-300 bg-slate-900 px-5 py-4 text-white">
        <p className="text-sm font-semibold text-amber-400">
          🛡️ Garansi Keaslian &amp; Riwayat Servis Resmi
        </p>
        <p className="mt-1 text-xs text-slate-300">
          Seluruh harga di bawah adalah estimasi Off-The-Road. Hubungi tim
          spesialis kami untuk jadwal inspeksi unit secara privat.
        </p>
      </div>
      {children}
    </section>
  );
}