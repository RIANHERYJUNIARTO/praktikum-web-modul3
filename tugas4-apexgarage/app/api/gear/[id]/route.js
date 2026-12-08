import { NextResponse } from 'next/server';
import { getSemuaGear, setSemuaGear } from '@/lib/gearStore';

// GET /api/gear/[id] -> Ambil detail 1 gear
export async function GET(request, { params }) {
  const { id } = await params;
  const item = getSemuaGear().find((g) => g.id === Number(id));

  if (!item) {
    return NextResponse.json(
      { pesan: `Gear dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: item }, { status: 200 });
}

// PATCH /api/gear/[id] -> Update sebagian data (status, stok, harga, foto, nama)
export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const daftar = getSemuaGear();
    const item = daftar.find((g) => g.id === Number(id));

    if (!item) {
      return NextResponse.json(
        { pesan: `Gear dengan ID ${id} tidak ditemukan.` },
        { status: 404 }
      );
    }

    const body = await request.json();
    if (typeof body.tersedia === 'boolean') item.tersedia = body.tersedia;
    if (typeof body.nama === 'string' && body.nama.trim()) item.nama = body.nama.trim();
    if (typeof body.harga === 'string' && body.harga.trim()) item.harga = body.harga.trim();
    if (typeof body.gambar === 'string' && body.gambar.trim()) item.gambar = body.gambar.trim();
    if (typeof body.stok === 'number' && body.stok >= 0) {
      item.stok = body.stok;
      item.tersedia = body.stok > 0;
    }

    setSemuaGear(daftar);
    return NextResponse.json(
      { pesan: 'Data gear berhasil diperbarui.', data: item },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/gear/[id] -> Hapus gear + cek 404 jika ID tidak ada
export async function DELETE(request, { params }) {
  const { id } = await params;
  const daftar = getSemuaGear();
  const ada = daftar.some((g) => g.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Gear dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  const sisa = daftar.filter((g) => g.id !== Number(id));
  setSemuaGear(sisa);

  return NextResponse.json(
    { pesan: `Gear dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}