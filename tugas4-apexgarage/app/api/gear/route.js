import { NextResponse } from 'next/server';
import { getSemuaGear } from '@/lib/gearStore';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaGear();

  if (kataKunci) {
    hasil = hasil.filter((item) => item.nama.toLowerCase().includes(kataKunci));
  }

  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter(
      (item) => item.kategori.toLowerCase() === kategori.toLowerCase()
    );
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const nama = (body.nama || '').trim();
    const kategori = (body.kategori || 'Riding Gear').trim();
    const harga = (body.harga || 'Rp 350.000').trim();
    const stok = Number(body.stok);
    const gambar =
      (body.gambar || '').trim() ||
      'https://images.unsplash.com/photo-1558981805-ec6f3268a4d8?auto=format&fit=crop&w=800&q=80';
    const deskripsi =
      (body.deskripsi || '').trim() ||
      'Perlengkapan riding nyaman dan tahan lama untuk harian maupun touring.';

    if (!nama || Number.isNaN(stok) || stok < 0) {
      return NextResponse.json(
        { pesan: 'Nama gear wajib diisi dan stok tidak boleh kurang dari 0.' },
        { status: 400 }
      );
    }

    const daftarGear = getSemuaGear();
    const idBaru =
      daftarGear.length > 0
        ? Math.max(...daftarGear.map((item) => item.id)) + 1
        : 1;

    const gearBaru = {
      id: idBaru,
      nama,
      kategori,
      harga,
      stok,
      tersedia: stok > 0,
      gambar,
      deskripsi,
    };

    daftarGear.push(gearBaru);

    return NextResponse.json(
      { pesan: 'Produk gear berhasil ditambahkan.', data: gearBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}
