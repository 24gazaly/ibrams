"use client";

import { useState } from "react";
import PhoneFrame from "./PhoneFrame";

interface ScreenItem {
  id: string;
  title: string;
  stage: "peringatan" | "evakuasi" | "koordinasi" | "akses";
  stageLabel: string;
  src: string;
  alt: string;
  caption: string;
}

const SCREENS: ScreenItem[] = [
  {
    id: "home-screen",
    title: "Beranda (Home Screen)",
    stage: "peringatan",
    stageLabel: "Situasi & Peringatan",
    src: "/image/resq-id/home-screen.jpg",
    alt: "Tampilan Beranda RESQ.ID dengan kartu peringatan banjir, akses cepat, dan kategori kebutuhan darurat",
    caption:
      "Menampilkan lokasi aktif, kartu peringatan darurat tervalidasi BPBD dengan tombol Lihat Tindakan, serta akses cepat ke seluruh fitur.",
  },
  {
    id: "detail-bencana",
    title: "Detail Bencana",
    stage: "peringatan",
    stageLabel: "Situasi & Peringatan",
    src: "/image/resq-id/detail-bencana.png",
    alt: "Layar Detail Bencana menampilkan status siaga, ketinggian air, cuaca, sumber BPBD, dan langkah awal",
    caption:
      "Menyajikan wilayah terdampak, ketinggian air, kondisi cuaca, sumber validasi, serta 3 langkah awal yang harus dilakukan.",
  },
  {
    id: "panduan-darurat",
    title: "Panduan Darurat Adaptif",
    stage: "evakuasi",
    stageLabel: "Panduan & Evakuasi",
    src: "/image/resq-id/panduan-darurat.png",
    alt: "Layar Panduan Darurat Adaptif berisi kartu instruksi Prioritas 1 sampai Prioritas 4",
    caption:
      "Mengurutkan tindakan keselamatan berdasarkan tingkat urgensi (Prioritas 1–4) sebelum memulai proses evakuasi.",
  },
  {
    id: "checklist-darurat",
    title: "Checklist Darurat",
    stage: "evakuasi",
    stageLabel: "Panduan & Evakuasi",
    src: "/image/resq-id/checklist-darurat.png",
    alt: "Layar Checklist Darurat untuk memastikan barang esensial dan tindakan pengamanan rumah selesai",
    caption:
      "Memverifikasi kesiapan barang penting (ponsel >60%, dokumen, P3K, komunikasi keluarga, dan keamanan listrik rumah).",
  },
  {
    id: "peta-evakuasi",
    title: "Peta Evakuasi",
    stage: "evakuasi",
    stageLabel: "Panduan & Evakuasi",
    src: "/image/resq-id/peta-evakuasi.png",
    alt: "Layar Peta Evakuasi menampilkan area bahaya banjir, jalur aman hijau, lokasi pengguna, dan bottom sheet shelter",
    caption:
      "Membedakan zona bahaya, jalur aman terverifikasi, posisi pengguna, dan kapasitas shelter terdekat lewat bottom sheet.",
  },
  {
    id: "rute-evakuasi",
    title: "Rute Evakuasi Aman",
    stage: "evakuasi",
    stageLabel: "Panduan & Evakuasi",
    src: "/image/resq-id/rute-evakuasi.png",
    alt: "Layar Rute Evakuasi Aman menampilkan estimasi waktu jalan kaki, jalan berbahaya yang harus dihindari, dan panduan langkah demi langkah",
    caption:
      "Memberikan rute bebas genangan secara turn-by-turn sekaligus memperingatkan ruas jalan yang terdampak banjir atau tiang roboh.",
  },
  {
    id: "lokasi-aman",
    title: "Daftar Lokasi Aman",
    stage: "evakuasi",
    stageLabel: "Panduan & Evakuasi",
    src: "/image/resq-id/lokasi-aman.png",
    alt: "Layar Daftar Lokasi Aman dengan filter jarak, kapasitas, fasilitas medis, dan sisa kapasitas tiap shelter",
    caption:
      "Memudahkan pemilihan posko pengungsian berdasarkan jarak, sisa kapasitas, serta ketersediaan air bersih, medis/P3K, dan dapur umum.",
  },
  {
    id: "kondisi-keluarga",
    title: "Kondisi Keluarga",
    stage: "koordinasi",
    stageLabel: "Koordinasi & Pelaporan",
    src: "/image/resq-id/kondisi-keluarga.png",
    alt: "Layar Kondisi Keluarga menampilkan status aman pengguna dan status check-in anggota keluarga",
    caption:
      "Memantau status keamanan anggota keluarga, mengirim notifikasi check-in, dan membagikan status ke WhatsApp keluarga.",
  },
  {
    id: "lapor-kondisi",
    title: "Laporkan Kondisi Sekitar",
    stage: "koordinasi",
    stageLabel: "Koordinasi & Pelaporan",
    src: "/image/resq-id/lapor-kondisi.png",
    alt: "Layar Laporkan Kondisi Sekitar dengan pilihan jenis kejadian, GPS otomatis, unggah foto, dan deskripsi",
    caption:
      "Form pelaporan cepat berbasis GPS dan bukti foto untuk diteruskan langsung kepada tim BPBD dan relawan terdekat.",
  },
  {
    id: "hubungi-sar",
    title: "Hubungi Tim SAR",
    stage: "koordinasi",
    stageLabel: "Koordinasi & Pelaporan",
    src: "/image/resq-id/hubungi-sar.png",
    alt: "Layar Hubungi Tim SAR menampilkan tombol panggilan darurat dan ringkasan lokasi yang dikirimkan",
    caption:
      "Tombol panggilan darurat satu ketukan yang otomatis menyertakan lokasi, tujuan shelter, status, dan waktu kejadian.",
  },
  {
    id: "notifikasi",
    title: "Notifikasi",
    stage: "peringatan",
    stageLabel: "Situasi & Peringatan",
    src: "/image/resq-id/notifikasi.png",
    alt: "Layar Notifikasi dengan filter Semua, Darurat, Laporan, dan News serta status tindak lanjut laporan",
    caption:
      "Menyaring pembaruan darurat, status verifikasi laporan warga, dan berita kebencanaan tanpa mencampur informasi penting.",
  },
  {
    id: "onboarding",
    title: "Onboarding",
    stage: "akses",
    stageLabel: "Akses & Edukasi",
    src: "/image/resq-id/onboarding.png",
    alt: "Layar Onboarding RESQ.ID bertajuk Kenali Situasi di Sekitarmu untuk pelajar dan warga",
    caption:
      "Memperkenalkan nilai utama RESQ.ID dengan ilustrasi peringatan lokasi dan opsi lewati untuk akses darurat cepat.",
  },
  {
    id: "login",
    title: "Masuk ke Akun Anda",
    stage: "akses",
    stageLabel: "Akses & Edukasi",
    src: "/image/resq-id/login.jpg",
    alt: "Layar Login RESQ.ID dengan opsi Masuk dengan Google serta input email dan password",
    caption:
      "Alur autentikasi ringkas menggunakan akun Google atau email agar profil pelajar/warga dan kontak keluarga tersinkron.",
  },
  {
    id: "profil-edukasi",
    title: "Profil & Pusat Edukasi",
    stage: "akses",
    stageLabel: "Akses & Edukasi",
    src: "/image/resq-id/profil-edukasi.png",
    alt: "Layar Profil menampilkan akun terverifikasi BPBD, kontak darurat, notifikasi bunyi keras, dan pusat edukasi bencana",
    caption:
      "Mengelola kontak keluarga, nomor darurat 112/115, pengaturan bunyi alarm keras, serta pusat edukasi 4 jenis bencana.",
  },
];

const FILTERS = [
  { id: "all", label: "Semua Layar (14)" },
  { id: "peringatan", label: "Situasi & Peringatan" },
  { id: "evakuasi", label: "Panduan & Evakuasi" },
  { id: "koordinasi", label: "Koordinasi & Pelaporan" },
  { id: "akses", label: "Akses & Edukasi" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export default function ResqUiShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const visibleScreens =
    activeFilter === "all" ? SCREENS : SCREENS.filter((item) => item.stage === activeFilter);

  return (
    <div className="flex flex-col gap-10">
      {/* Filter Controls */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tampilan antarmuka berdasarkan alur">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2.5 text-label-caps font-label-caps uppercase tracking-wider border transition-colors ${
                isActive
                  ? "bg-[#8B1E2D] text-white border-[#8B1E2D]"
                  : "bg-surface text-on-surface-variant border-outline/25 hover:border-[#8B1E2D] hover:text-on-surface"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Screens Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibleScreens.map((screen) => (
          <article
            key={screen.id}
            className="border border-outline/20 bg-surface p-6 flex flex-col gap-5 hover:border-[#B34A44] transition-colors"
          >
            <div className="flex items-center justify-between gap-2 border-b border-outline/10 pb-3">
              <h3 className="font-headline-md text-lg font-bold text-on-surface">{screen.title}</h3>
              <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#8B1E2D] bg-[#8B1E2D]/8 border border-[#8B1E2D]/20 px-2 py-0.5 shrink-0">
                {screen.stageLabel}
              </span>
            </div>

            <div className="py-2 flex justify-center">
              <PhoneFrame
                src={screen.src}
                alt={screen.alt}
                className="w-full max-w-[220px]"
                imageClassName="hover:scale-[1.015] transition-transform duration-300"
              />
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed mt-auto">{screen.caption}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

