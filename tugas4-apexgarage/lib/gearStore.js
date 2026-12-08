import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data-gear.json');

const dataAwal = [
  {
    id: 1,
    nama: 'Knalpot Racing Full System',
    kategori: 'Aksesoris',
    harga: 'Rp 1.850.000',
    stok: 4,
    tersedia: true,
    gambar: '/Knalpot.jpg',
    deskripsi: 'Knalpot racing stainless steel dengan karakter suara ngebas padat dan peningkatan performa.',
  },
  {
    id: 2,
    nama: 'Intercom Bluetooth Mesh Pro',
    kategori: 'Aksesoris',
    harga: 'Rp 1.350.000',
    stok: 3,
    tersedia: true,
    gambar: '/Intercome.jpg',
    deskripsi: 'Komunikasi jarak jauh hingga 1,5 km antar-rider dengan audio jernih dan tahan hujan.',
  },
  {
    id: 3,
    nama: 'Velg Racing Alloy Forged',
    kategori: 'Aksesoris',
    harga: 'Rp 2.750.000',
    stok: 2,
    tersedia: true,
    gambar: '/Velg-baru.jpg',
    deskripsi: 'Velg cast alloy ringan dan presisi untuk meningkatkan kestabilan handling saat berkendara.',
  },
];

export function getSemuaGear() {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(dataAwal, null, 2), 'utf8');
      return [...dataAwal];
    }
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return [...dataAwal];
  }
}

export function setSemuaGear(daftarBaru) {
  fs.writeFileSync(filePath, JSON.stringify(daftarBaru, null, 2), 'utf8');
}