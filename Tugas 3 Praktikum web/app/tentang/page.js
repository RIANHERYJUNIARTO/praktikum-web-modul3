import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang ApexVault</h1>
        <p className="mt-2 text-slate-600">
          ApexVault adalah katalog digital dan broker otomotif eksotis yang
          menghubungkan kolektor dengan unit hypercar, megacar, dan supercar
          langka bersertifikat resmi.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Layanan Eksklusif</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>• Pengiriman tertutup (Enclosed Carrier) ke seluruh Indonesia</li>
            <li>• Inspeksi 200 titik oleh teknisi tersertifikasi pabrikan</li>
            <li>• Bantuan pengurusan faktur, pajak impor, dan registrasi</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Private Showroom</h2>
          <p className="mt-3 text-sm text-slate-600">
            Kawasan SCBD Lot 14, Jl. Jend. Sudirman, Jakarta Selatan.
            <br />
            <span className="mt-2 block font-medium text-slate-800">
              Kunjungan khusus dengan janji temu (By Appointment Only).
            </span>
          </p>
        </div>
      </div>

      <Link
        href="/mobil"
        className="inline-block rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
      >
        Kembali ke Showroom
      </Link>
    </div>
  );
}