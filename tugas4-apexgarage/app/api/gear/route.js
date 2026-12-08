import { NextResponse } from 'next/server';
import { getSemuaGear, setSemuaGear } from '@/lib/gearStore';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = (searchParams.get('cari') || '').toLowerCase();
  const kategori = searchParams.get('kategori') || '';

  let hasil = getSemuaGear();

  if (cari) {
    hasil = hasil.filter((g) => g.nama.toLowerCase().includes(cari));
  }
  if (kategori) {
    hasil = hasil.filter((g) => g.kategori === kategori);
  }

  return NextResponse.json({ data: hasil }, { status: 200 });
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.nama || !body.nama.trim()) {
      return NextResponse.json(
        { pesan: 'Nama gear wajib diisi.' },
        { status: 400 }
      );
    }

    const daftar = getSemuaGear();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((g) => g.id)) + 1 : 1;
    const jumlahStok = Number(body.stok) > 0 ? Number(body.stok) : 0;

    const gearBaru = {
      id: idBaru,
      nama: body.nama.trim(),
      kategori: body.kategori || 'Riding Gear',
      harga: body.harga || 'Rp 350.000',
      stok: jumlahStok,
      tersedia: jumlahStok > 0,
      gambar: body.gambar || '/Intercome.jpg',
      deskripsi: body.deskripsi || 'Perlengkapan berkendara berkualitas tinggi.',
    };

    daftar.push(gearBaru);
    setSemuaGear(daftar);

    return NextResponse.json(
      { pesan: 'Gear berhasil ditambahkan.', data: gearBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Gagal memproses data yang dikirim.' },
      { status: 500 }
    );
  }
}