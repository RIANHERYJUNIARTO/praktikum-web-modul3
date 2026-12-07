'use client';

import { useEffect, useState } from 'react';

const KATEGORI_LIST = ['Semua', 'Riding Gear', 'Aksesoris', 'Tools'];
const FOTO_CADANGAN = '/Intercome.jpg';

function formatPathGambar(input) {
  const teks = (input || '').trim();
  if (!teks) return FOTO_CADANGAN;
  if (teks.startsWith('/') || teks.startsWith('http')) return teks;
  return '/' + teks;
}

export default function InventarisClient() {
  const [daftarGear, setDaftarGear] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');

  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Riding Gear');
  const [harga, setHarga] = useState('');
  const [stok, setStok] = useState('');
  const [namaFile, setNamaFile] = useState('');
  const [deskripsi, setDeskripsi] = useState('');

  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatGear(kata = cari, kat = filterKategori) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);

      const res = await fetch('/api/gear?' + params.toString());
      if (!res.ok) throw new Error('Gagal memuat etalase gear.');
      const json = await res.json();
      setDaftarGear(json.data || []);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    muatGear('', 'Semua');
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');

    const res = await fetch('/api/gear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama,
        kategori,
        harga: harga || 'Rp 350.000',
        stok: Number(stok),
        gambar: formatPathGambar(namaFile),
        deskripsi,
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan gear.');
      return;
    }

    setNama('');
    setHarga('');
    setStok('');
    setNamaFile('');
    setDeskripsi('');
    muatGear(cari, filterKategori);
  }

  async function handleGantiFoto(item) {
    const fileBaru = window.prompt(
      'Ketik nama file foto di folder public (contoh: velg-baru.jpg):',
      item.gambar.replace('/', '')
    );
    if (!fileBaru || !fileBaru.trim()) return;

    await fetch('/api/gear/' + item.id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ gambar: formatPathGambar(fileBaru) }),
    });
    muatGear(cari, filterKategori);
  }

  async function handleToggleStatus(item) {
    await fetch('/api/gear/' + item.id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tersedia: !item.tersedia }),
    });
    muatGear(cari, filterKategori);
  }

  async function handleHapus(id) {
    await fetch('/api/gear/' + id, { method: 'DELETE' });
    muatGear(cari, filterKategori);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white p-5 shadow-sm border border-slate-200">
        <h1 className="text-xl font-bold text-slate-900">Etalase Riding Gear &amp; Aksesoris</h1>
        <p className="text-sm text-slate-500 mt-1">
          Simpan foto ke folder <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">public</code> lalu ketik nama filenya di bawah
        </p>

        <form onSubmit={handleTambah} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            placeholder="Nama gear (mis. Velg Racing)..."
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-amber-500 focus:outline-none"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-amber-500 focus:outline-none"
          >
            <option value="Riding Gear">Riding Gear</option>
            <option value="Aksesoris">Aksesoris</option>
            <option value="Tools">Tools</option>
          </select>
          <input
            type="text"
            placeholder="Harga (mis. Rp 750.000)..."
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-amber-500 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Jumlah stok"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-amber-500 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Nama file di public (mis. velg-baru.jpg)..."
            value={namaFile}
            onChange={(e) => setNamaFile(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-amber-500 focus:outline-none sm:col-span-2"
          />
          <input
            type="text"
            placeholder="Deskripsi singkat produk..."
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-amber-500 focus:outline-none sm:col-span-2"
          />
          <button
            type="submit"
            className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-zinc-950 hover:bg-amber-300 transition cursor-pointer"
          >
            + Pajang ke Etalase
          </button>
        </form>

        {pesanError && (
          <p className="mt-3 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">
            {pesanError}
          </p>
        )}
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Cari nama gear..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-800 focus:border-amber-500 focus:outline-none"
          />
          <button
            onClick={() => muatGear(cari, filterKategori)}
            className="rounded-lg bg-zinc-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 transition cursor-pointer"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              onClick={() => {
                setFilterKategori(kat);
                muatGear(cari, kat);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                filterKategori === kat
                  ? 'bg-amber-400 text-zinc-950 border-amber-400'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Memuat etalase produk...</p>
      ) : daftarGear.length === 0 ? (
        <div className="rounded-xl bg-white p-8 text-center text-sm text-slate-500 border border-slate-200">
          Produk gear yang dicari tidak ditemukan.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {daftarGear.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="h-44 w-full bg-slate-100 overflow-hidden relative">
                  <img
                    src={item.gambar || FOTO_CADANGAN}
                    alt={item.nama}
                    onError={(e) => {
                      e.currentTarget.src = FOTO_CADANGAN;
                    }}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-xs font-semibold shadow-sm ${
                      item.tersedia
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {item.tersedia ? 'Ready Stock' : 'Sold Out'}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-amber-600">
                    <span className="uppercase">{item.kategori}</span>
                    <span className="text-slate-400">#{item.id}</span>
                  </div>
                  <h2 className="mt-1 text-base font-bold text-slate-900">{item.nama}</h2>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{item.deskripsi}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">{item.harga}</span>
                    <span className="text-xs text-slate-500">Stok: {item.stok} pcs</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 p-3 bg-slate-50 flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleGantiFoto(item)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Ganti Foto
                </button>
                <button
                  onClick={() => handleToggleStatus(item)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Ubah Status
                </button>
                <button
                  onClick={() => handleHapus(item.id)}
                  className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-rose-700 cursor-pointer ml-auto"
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}