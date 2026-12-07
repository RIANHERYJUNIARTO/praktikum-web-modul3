import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data-gear.json');

const dataAwal = [
  {
    id: 1,
    nama: 'Intercom Bluetooth Mesh Pro',
    kategori: 'Aksesoris',
    harga: 'Rp 1.350.000',
    stok: 3,
    tersedia: true,
    gambar: '/Intercome.jpg',
    deskripsi: 'Komunikasi jarak jauh hingga 1,5 km antar-rider dengan audio jernih dan tahan hujan.',
  },
  {
    id: 2,
    nama: 'Knalpot Racing Full System',
    kategori: 'Aksesoris',
    harga: 'Rp 1.850.000',
    stok: 2,
    tersedia: true,
    gambar: '/Knalpot.jpg',
    deskripsi: 'Material stainless steel anti karat dengan karakter suara ngebas padat dan meningkatkan tarikan.',
  },
  {
    id: 3,
    nama: 'Velg Racing Alloy Ring 14',
    kategori: 'Aksesoris',
    harga: 'Rp 1.450.000',
    stok: 0,
    tersedia: false,
    gambar: '/velg-ok.jpg',
    deskripsi: 'Velg ringan berbahan aluminium alloy presisi tinggi untuk tampilan sporty dan handling stabil.',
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