'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FilterMobil({ mobilList }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const daftarKategori = [
    'Semua',
    ...new Set(mobilList.map((mobil) => mobil.kategori)),
  ];

  const mobilTersaring =
    kategoriAktif === 'Semua'
      ? mobilList
      : mobilList.filter((mobil) => mobil.kategori === kategoriAktif);

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2">
        {daftarKategori.map((kategori) => {
          const aktif = kategoriAktif === kategori;
          return (
            <button
              key={kategori}
              type="button"
              onClick={() => setKategoriAktif(kategori)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                aktif
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {kategori}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mobilTersaring.map((mobil) => (
          <div
            key={mobil.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-slate-400 hover:shadow-md"
          >
            <div>
              {/* Foto Mobil */}
              <div className="relative h-44 w-full bg-slate-100">
                <img
                  src={mobil.gambar}
                  alt={mobil.nama}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold shadow-xs ${
                    mobil.status === 'Tersedia'
                      ? 'bg-emerald-100 text-emerald-800'
                      : mobil.status === 'Unit Terbatas'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {mobil.status}
                </span>
              </div>

              <div className="p-5 pb-0">
                <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                  {mobil.merek} &middot; {mobil.tahun}
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {mobil.nama}
                </h2>
                <p className="mt-1 text-base font-extrabold text-slate-800">
                  {mobil.harga}
                </p>

                <div className="mt-3 flex gap-3 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
                  <span>⚡ {mobil.tenaga}</span>
                  <span>•</span>
                  <span>🚀 {mobil.topSpeed}</span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 px-5 py-4">
              <span className="text-xs font-medium text-slate-500">
                {mobil.kategori}
              </span>
              <Link
                href={`/mobil/${mobil.id}`}
                className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
              >
                Spesifikasi &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}