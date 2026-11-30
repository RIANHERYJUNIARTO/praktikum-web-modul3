import { Geist } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata = {
  title: 'ApexVault — Katalog Hypercar & Supercar Eksklusif',
  description: 'Showroom digital mobil sport mewah, hypercar, dan megacar.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
          ApexVault Motorsport &copy; 2026 — Tugas Praktikum Web Modul 3
        </footer>
      </body>
    </html>
  );
}