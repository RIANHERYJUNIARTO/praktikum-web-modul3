'use client';

import { useState } from 'react';

export default function TombolWishlist({ namaMobil }) {
  const [disimpan, setDisimpan] = useState(false);
  const [totalKolektor, setTotalKolektor] = useState(14);

  function handleKlik() {
    if (disimpan) {
      setDisimpan(false);
      setTotalKolektor((prev) => prev - 1);
    } else {
      setDisimpan(true);
      setTotalKolektor((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleKlik}
        className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
          disimpan
            ? 'bg-red-600 text-white hover:bg-red-700'
            : 'border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
        }`}
      >
        {disimpan ? '♥ Tersimpan di Garasi Impian' : '♡ Simpan ke Garasi Impian'}
      </button>
      <span className="text-sm text-slate-600">
        {totalKolektor} kolektor meminati <strong>{namaMobil}</strong>
      </span>
    </div>
  );
}