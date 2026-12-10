import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Wrench,
  AlertCircle,
  Bell,
  ClipboardCheck,
  Users,
  UserCheck,
  Layers,
  PenTool,
  Image as ImageIcon,
  FileText,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Jaga Roda — Case Study | Alghazaly Ibhram Santoso",
  description:
    "Studi kasus UI/UX Design Jaga Roda — Vehicle Rental Management App untuk membantu pengelola rental kendaraan menata armada, jadwal, servis, dan transaksi.",
};

export default function JagaRodaPage() {
  return (
    <>
      <Navbar
        isCaseStudy
        backHref="/#works"
        backLabel="Kembali ke Portofolio"
        categoryLabel="UI/UX Case Study — Vehicle Rental Management"
      />

      <main className="max-w-container-max mx-auto px-gutter relative py-12 flex flex-col gap-24">
        {/* A. Hero Section */}
        <header className="reveal flex flex-col gap-12 border-b border-outline/10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-mono-label text-mono-label text-[#00897B] uppercase tracking-widest border border-[#00897B]/25 bg-[#00897B]/5 px-3 py-1 w-max">
                Case Study 03 · UI/UX Design – Vehicle Rental Management App
              </span>
              <h1 className="font-display-xl text-5xl sm:text-6xl md:text-7xl text-on-surface font-extrabold tracking-tight">
                Jaga Roda
              </h1>
              <p className="font-headline-md text-xl md:text-2xl text-on-surface-variant max-w-2xl font-normal leading-relaxed">
                Konsep aplikasi digital untuk membantu pemilik usaha rental kendaraan mengelola data armada, pemesanan,
                jadwal penyewaan, pengingat servis, dan informasi transaksi dalam satu platform yang terstruktur.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <span className="font-mono-label text-xs px-3 py-1.5 border border-outline/20 bg-surface text-on-surface-variant">
                  Kelola rental, lebih mudah
                </span>
                <span className="font-mono-label text-xs px-3 py-1.5 border border-outline/20 bg-surface text-on-surface-variant">
                  Web Dashboard &amp; Mobile Flow
                </span>
              </div>
            </div>

            {/* Hero Visual Mockup (Flayer A4 Jaga Roda) */}
            <div className="lg:col-span-6 relative border border-outline/20 bg-surface p-6 md:p-10 flex justify-center items-center overflow-hidden">
              <div
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0F2640] via-[#00897B] to-[#C4E538]"
                aria-hidden="true"
              />
              <div className="w-full max-w-md border border-outline/15 shadow-2xl overflow-hidden bg-[#0F2640]">
                <Image
                  src="/image/jaga-roda/flayer-a4-jagaroda.jpg"
                  alt="Poster dan mockup perangkat desktop serta mobile aplikasi Jaga Roda"
                  width={723}
                  height={1024}
                  priority
                  sizes="(max-width: 1024px) 90vw, 448px"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 border border-outline/20 bg-surface">
            <div>
              <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                Project Name
              </span>
              <span className="font-semibold text-on-surface">Jaga Roda</span>
            </div>
            <div>
              <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                Category
              </span>
              <span className="font-semibold text-on-surface text-sm">
                UI/UX Design – Vehicle Rental Management App
              </span>
            </div>
            <div>
              <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                Role &amp; Project Type
              </span>
              <span className="font-semibold text-on-surface text-sm">
                UI/UX Design Concept <span className="text-outline font-normal">(Detail peran dapat dilengkapi)</span>
              </span>
            </div>
            <div>
              <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                Tools &amp; Scope
              </span>
              <span className="font-semibold text-on-surface text-sm flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5 text-[#00897B]" aria-hidden="true" /> Research · IA · UI Design
              </span>
            </div>
          </div>
        </header>

        {/* B. Project Overview */}
        <section className="reveal grid grid-cols-1 md:grid-cols-12 gap-gutter items-start border-b border-outline/10 pb-16">
          <div className="md:col-span-4">
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              01 — Project Overview
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Menata Operasional Rental dalam Satu Sistem
            </h2>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border border-outline/20 bg-surface p-6 flex flex-col gap-3">
              <span className="font-mono-label text-xs text-[#00897B] uppercase font-bold">Latar Belakang</span>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Banyak usaha rental kendaraan masih mengandalkan pencatatan manual atau percakapan terpisah untuk
                mengatur jadwal sewa, kondisi unit, dan riwayat servis, sehingga rentan terjadi kesalahan pencatatan.
              </p>
            </div>
            <div className="border border-outline/20 bg-surface p-6 flex flex-col gap-3">
              <span className="font-mono-label text-xs text-[#00897B] uppercase font-bold">Tujuan &amp; Konteks</span>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Jaga Roda hadir sebagai konsep platform operasional rental untuk menyatukan pengelolaan kendaraan,
                kalender pemesanan, handover, pemantauan status, perawatan bengkel, dan transaksi dalam satu alur kerja
                yang mudah diakses.
              </p>
            </div>
          </div>
        </section>

        {/* C. Problem Identification */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              02 — Problem Identification
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Kendala Pengelolaan Rental Manual
            </h2>
            <p className="text-on-surface-variant text-base mt-2 max-w-2xl">
              Lima permasalahan operasional utama yang teridentifikasi dari pengelolaan usaha rental kendaraan secara
              manual:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                num: "01",
                title: "Data Kendaraan Sulit Dikelola",
                desc: "Informasi armada, kelengkapan unit, dan riwayat perawatan tidak tersimpan dalam satu basis data terpadu.",
              },
              {
                num: "02",
                title: "Jadwal Sewa Tidak Terorganisir",
                desc: "Pencatatan jadwal sewa yang tersebar menyulitkan pengecekan ketersediaan unit per tanggal.",
              },
              {
                num: "03",
                title: "Risiko Bentrok Pemesanan",
                desc: "Tanpa kalender terpusat, satu unit kendaraan berisiko dipesan oleh dua penyewa di waktu yang sama.",
              },
              {
                num: "04",
                title: "Status Armada Sulit Dipantau",
                desc: "Pengelola kesulitan membedakan unit yang tersedia, sedang disewa, atau perlu masuk bengkel.",
              },
              {
                num: "05",
                title: "Info Pelanggan & Transaksi Tersebar",
                desc: "Data penyewa, jadwal pengembalian, serta catatan pembayaran tersimpan terpisah-pisah.",
              },
            ].map((problem) => (
              <div
                key={problem.num}
                className="border border-outline/20 bg-surface p-5 flex flex-col gap-3 hover:border-[#00897B] transition-colors"
              >
                <span className="font-mono-label text-xs font-bold text-[#00897B]">{problem.num}</span>
                <h3 className="font-headline-md text-lg font-bold text-on-surface leading-snug">{problem.title}</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">{problem.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* D. Research & User Interview */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              03 — Research &amp; User Interview
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Pendekatan Wawancara Tiga Pihak
            </h2>
            <p className="text-on-surface-variant text-base mt-2 max-w-3xl">
              Eksplorasi riset Jaga Roda melibatkan tiga kelompok narasumber utama dalam ekosistem rental kendaraan.
              Kolom insight di bawah disiapkan sebagai placeholder terstruktur untuk diisi catatan wawancara aktual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: UserCheck,
                group: "Pemilik / Pengelola Rental",
                focus: "Fokus Eksplorasi: Pencatatan jadwal pemesanan, pencegahan double-booking, kontrol status unit, dan rekap transaksi.",
                placeholder:
                  "[Placeholder Insight Wawancara — Masukkan poin temuan atau kutipan langsung dari pemilik/pengelola rental di sini]",
              },
              {
                icon: Users,
                group: "Pengguna Jasa Rental",
                focus: "Fokus Eksplorasi: Kejelasan ketersediaan unit, alur pemesanan, transparansi jadwal sewa, dan proses serah-terima (handover).",
                placeholder:
                  "[Placeholder Insight Wawancara — Masukkan poin temuan atau kutipan langsung dari penyewa kendaraan di sini]",
              },
              {
                icon: Wrench,
                group: "Pihak Bengkel",
                focus: "Fokus Eksplorasi: Penjadwalan servis berkala, pelaporan kerusakan unit, dan estimasi waktu perbaikan armada.",
                placeholder:
                  "[Placeholder Insight Wawancara — Masukkan poin temuan atau kutipan langsung dari pihak bengkel di sini]",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.group} className="border border-outline/20 bg-surface p-6 flex flex-col gap-4">
                  <div className="flex items-center gap-3 border-b border-outline/10 pb-3">
                    <div className="w-9 h-9 rounded bg-[#00897B]/10 text-[#00897B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline-md text-lg font-bold text-on-surface">{item.group}</h3>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.focus}</p>
                  <div className="mt-auto border border-dashed border-outline/40 bg-surface-container-low p-4 text-xs text-outline leading-relaxed">
                    <span className="font-mono-label uppercase font-semibold text-on-surface block mb-1">
                      Data Wawancara (Placeholder)
                    </span>
                    {item.placeholder}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* E. Problem & Solution */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              04 — Problem &amp; Solution
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Menghubungkan Kendala dengan Solusi Produk
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {[
              {
                problem: "Data kendaraan & riwayat kondisi tersebar",
                solution:
                  "Modul Data Kendaraan terpusat yang merangkum status unit, kelayakan, dan riwayat servis dalam satu dashboard.",
              },
              {
                problem: "Jadwal penyewaan tidak terorganisir & berisiko bentrok",
                solution:
                  "Kalender Pemesanan & Jadwal Kendaraan untuk memetakan tanggal sewa setiap armada sebelum booking ditambahkan.",
              },
              {
                problem: "Status armada (tersedia, disewa, servis) sulit dipantau",
                solution:
                  "Ringkasan KPI status kendaraan real-time (Total, Tersedia, Sedang Disewa, Maintenance) dengan filter cepat.",
              },
              {
                problem: "Jadwal servis terlupa & kerusakan terlambat ditangani",
                solution:
                  "Pengingat Servis Berkala dan modul Laporan Kerusakan untuk menandai unit yang perlu ditangani bengkel.",
              },
              {
                problem: "Informasi pelanggan dan transaksi tidak menyatu",
                solution:
                  "Alur Pemesanan, Pembayaran, dan Pengingat Rental dalam satu sistem operasional yang terhubung.",
              },
            ].map((pair) => (
              <div
                key={pair.problem}
                className="grid grid-cols-1 md:grid-cols-12 border border-outline/20 bg-surface overflow-hidden"
              >
                <div className="md:col-span-5 p-6 bg-surface-container-low border-b md:border-b-0 md:border-r border-outline/15 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-outline shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-mono-label text-[11px] uppercase text-outline block mb-1">Permasalahan</span>
                    <p className="font-semibold text-sm text-on-surface">{pair.problem}</p>
                  </div>
                </div>
                <div className="md:col-span-7 p-6 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00897B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-mono-label text-[11px] uppercase text-[#00897B] block mb-1">
                      Solusi Jaga Roda
                    </span>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{pair.solution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* F. User Persona & User Needs */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              05 — User Persona &amp; User Needs
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Profil Pengguna &amp; Kebutuhan Utama
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                role: "Pemilik / Pengelola Rental",
                tag: "Pengguna Utama Dashboard",
                needs: [
                  "Melihat unit yang tersedia, disewa, dan maintenance secara instan",
                  "Mencatat booking baru tanpa bentrok jadwal",
                  "Menerima pengingat rental dan jadwal servis mendekati jatuh tempo",
                ],
                placeholder: "[Placeholder: Nama persona, usia, skala armada, dan kutipan dari riset]",
              },
              {
                role: "Pengguna Jasa Rental",
                tag: "Penyewa Kendaraan",
                needs: [
                  "Memperoleh kepastian unit yang tersedia sesuai tanggal sewa",
                  "Mengetahui layanan dan proses pemesanan dengan jelas",
                  "Mendapatkan alur handover yang tertata dan transparan",
                ],
                placeholder: "[Placeholder: Profil penyewa dan pain point spesifik hasil wawancara]",
              },
              {
                role: "Pihak Bengkel / Teknisi",
                tag: "Mitra Perawatan Armada",
                needs: [
                  "Menerima informasi laporan kerusakan kendaraan secara jelas",
                  "Mengetahui jadwal perawatan berkala agar kondisi armada tetap prima",
                  "Memperbarui status kesiapan kendaraan setelah perbaikan selesai",
                ],
                placeholder: "[Placeholder: Profil mitra bengkel dan kebutuhan koordinasi servis]",
              },
            ].map((persona) => (
              <div key={persona.role} className="border border-outline/20 bg-surface p-6 flex flex-col gap-4">
                <div className="border-b border-outline/10 pb-3">
                  <span className="font-mono-label text-[11px] uppercase text-[#00897B] font-semibold">
                    {persona.tag}
                  </span>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface mt-1">{persona.role}</h3>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-mono-label text-[11px] uppercase text-outline">Kebutuhan Utama:</span>
                  <ul className="flex flex-col gap-2 text-xs text-on-surface-variant">
                    {persona.needs.map((need) => (
                      <li key={need} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00897B] mt-1.5 shrink-0" aria-hidden="true" />
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto border border-dashed border-outline/35 bg-surface-container-low p-3 text-[11px] text-outline">
                  {persona.placeholder}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* G. Design Process */}
        <section className="reveal flex flex-col gap-12 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              06 — Design Process
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Tahapan Perancangan Jaga Roda
            </h2>
          </div>

          {/* 7 Stages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: "01",
                name: "Research",
                desc: "Wawancara dengan pemilik rental, pengguna jasa rental, dan pihak bengkel.",
              },
              {
                num: "02",
                name: "Define Problem",
                desc: "Merumuskan 5 kendala utama pencatatan manual dan risiko bentrok jadwal.",
              },
              {
                num: "03",
                name: "User Flow",
                desc: "Memetakan alur tambah booking, pemantauan status armada, dan penanganan servis.",
              },
              {
                num: "04",
                name: "Information Architecture",
                desc: "Menyusun navigasi dashboard: Dashboard, Pemesanan, Jadwal, Kendaraan, Maintenance, Pembayaran.",
              },
              {
                num: "05",
                name: "Wireframing",
                desc: "Merancang struktur tata letak dashboard web dan tampilan mobile sebelum visual akhir.",
              },
              {
                num: "06",
                name: "UI Design",
                desc: "Menerapkan identitas visual navy-teal-lime dan kartu status yang mudah dipindai.",
              },
              {
                num: "07",
                name: "Prototyping",
                desc: "Menghubungkan alur layar utama menjadi prototipe interaktif untuk pengujian.",
              },
            ].map((step) => (
              <div key={step.num} className="border border-outline/20 bg-surface p-5 flex flex-col gap-2">
                <span className="font-mono-label text-xs font-bold text-[#00897B]">TAHAP {step.num}</span>
                <h3 className="font-headline-md text-lg font-bold text-on-surface">{step.name}</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Information Architecture & Wireframe Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* IA Modules visible in dashboard */}
            <div className="lg:col-span-5 border border-outline/20 bg-surface p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#00897B]" aria-hidden="true" />
                <h3 className="font-headline-md text-lg font-bold text-on-surface">
                  Information Architecture (Dari Desain Dashboard)
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-medium">
                {[
                  "Dashboard",
                  "Pemesanan",
                  "Jadwal Kendaraan",
                  "Kendaraan",
                  "Maintenance & Kerusakan",
                  "Pembayaran",
                  "Notifikasi",
                  "Lainnya / Laporan",
                ].map((nav) => (
                  <div key={nav} className="p-3 border border-outline/20 bg-surface-container-low text-on-surface">
                    {nav}
                  </div>
                ))}
              </div>
            </div>

            {/* Wireframe Placeholder */}
            <div className="lg:col-span-7 border-2 border-dashed border-outline/40 bg-surface-container-low p-8 flex flex-col items-center justify-center text-center gap-3 min-h-[240px]">
              <FileText className="w-8 h-8 text-outline" aria-hidden="true" />
              <span className="font-mono-label text-xs uppercase tracking-wider text-on-surface font-semibold">
                Placeholder — Wireframe &amp; User Flow Diagram
              </span>
              <p className="text-xs text-on-surface-variant max-w-md leading-relaxed">
                Slot ini disiapkan untuk gambar wireframe low-fidelity dan diagram user flow Jaga Roda. Simpan gambar
                ke <code className="text-on-surface">public/image/jaga-roda/wireframe.png</code> untuk menampilkannya
                di sini.
              </p>
            </div>
          </div>
        </section>

        {/* H. Key Features */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              07 — Key Features
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Fitur Utama Berdasarkan Desain Jaga Roda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Calendar,
                title: "Kalender Pemesanan",
                desc: "Menampilkan jadwal sewa kendaraan secara terstruktur untuk membantu mencegah bentrok pemesanan.",
              },
              {
                icon: Car,
                title: "Status & Kondisi Kendaraan",
                desc: "Ringkasan jumlah armada Total, Tersedia, Sedang Disewa, dan Maintenance beserta kartu kondisi per unit.",
              },
              {
                icon: Wrench,
                title: "Pengingat Servis",
                desc: "Panel Maintenance Terdekat untuk mengingatkan jadwal servis berkala sehingga perawatan tidak terlupa.",
              },
              {
                icon: AlertCircle,
                title: "Laporan Kerusakan",
                desc: "Modul pencatatan kerusakan kendaraan yang terhubung dengan status maintenance armada.",
              },
              {
                icon: Bell,
                title: "Pengingat Rental",
                desc: "Notifikasi operasional untuk membantu pengelola memantau jadwal rental yang aktif dan jatuh tempo.",
              },
              {
                icon: ClipboardCheck,
                title: "Booking, Handover & Laporan",
                desc: "Aksi cepat Tambah Booking, pemantauan handover, pembayaran, dan Export Laporan dalam satu sistem.",
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="border border-outline/20 bg-surface p-6 flex flex-col gap-3 hover:border-[#00897B] transition-colors"
                >
                  <div className="w-10 h-10 rounded bg-[#00897B]/10 text-[#00897B] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface">{feat.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* I. UI Showcase */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-[#00897B] uppercase tracking-widest border border-[#00897B]/20 bg-[#00897B]/5 px-3 py-1 w-max block mb-3">
              08 — UI Showcase
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface font-bold">
              Tampilan Antarmuka &amp; Placeholder Layar Tambahan
            </h2>
            <p className="text-on-surface-variant text-base mt-2 max-w-2xl">
              Visual utama menggunakan flyer resmi Jaga Roda yang memperlihatkan dashboard web dan tampilan mobile,
              dilengkapi slot placeholder untuk screenshot layar individual.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Primary Available Visual (Flayer A4 Jaga Roda) */}
            <figure className="lg:col-span-5 border border-outline/20 bg-surface p-6 flex flex-col gap-4">
              <div className="border border-outline/15 overflow-hidden bg-[#0F2640]">
                <Image
                  src="/image/jaga-roda/flayer-a4-jagaroda.jpg"
                  alt="Flayer A4 Jaga Roda menampilkan mockup laptop dan smartphone"
                  width={723}
                  height={1024}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="w-full h-auto object-cover"
                />
              </div>
              <figcaption className="text-xs text-on-surface-variant leading-relaxed">
                <strong className="text-on-surface">Flayer A4 Jaga Roda:</strong> Menampilkan overview dashboard web
                (&quot;Halo, Nino!&quot;) dengan status armada &amp; maintenance terdekat serta tampilan mobile landing
                operasional rental.
              </figcaption>
            </figure>

            {/* Placeholder Grid for Individual Hi-Fi Screens */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: "Dashboard Operasional Web",
                  fileHint: "public/image/jaga-roda/dashboard-web.png",
                  note: "Ringkasan Total Kendaraan, Tersedia, Sedang Disewa, Maintenance, dan panel Maintenance Terdekat.",
                },
                {
                  title: "Kalender Pemesanan & Booking",
                  fileHint: "public/image/jaga-roda/kalender-pemesanan.png",
                  note: "Tampilan jadwal penyewaan kendaraan dan alur Tambah Booking anti-bentrok.",
                },
                {
                  title: "Status Armada & Laporan Kerusakan",
                  fileHint: "public/image/jaga-roda/maintenance-kerusakan.png",
                  note: "Detail kondisi tiap unit kendaraan, pengingat servis, dan pencatatan kerusakan.",
                },
                {
                  title: "Tampilan Mobile Jaga Roda",
                  fileHint: "public/image/jaga-roda/mobile-ui.png",
                  note: "Antarmuka mobile untuk memantau kendaraan, pemesanan, handover, lokasi, dan perawatan.",
                },
              ].map((slot) => (
                <div
                  key={slot.title}
                  className="border-2 border-dashed border-outline/35 bg-surface-container-low p-6 flex flex-col justify-between gap-4 min-h-[220px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[11px] uppercase text-outline font-semibold">
                      Placeholder UI
                    </span>
                    <ImageIcon className="w-4 h-4 text-outline" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-headline-md text-lg font-bold text-on-surface mb-1">{slot.title}</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{slot.note}</p>
                  </div>
                  <div className="pt-2 border-t border-outline/15 text-[11px] text-outline">
                    Siap diisi file: <code className="text-on-surface">{slot.fileHint}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* J. Project Outcome */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              09 — Project Outcome
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Arah Solusi &amp; Hasil Perancangan
            </h2>
          </div>

          <div className="border border-outline/20 bg-surface p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 flex flex-col gap-4">
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                <strong className="text-on-surface">Jaga Roda</strong> merumuskan konsep pengelolaan rental kendaraan
                yang menggantikan pencatatan manual terpisah dengan satu platform operasional terpadu.
              </p>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Sesuai prinsip pada desainnya — <em>jadwal lebih teratur, armada lebih terpantau, servis tidak terlupa</em>{" "}
                — rancangan ini menjadi fondasi antarmuka untuk pengembangan lebih lanjut maupun pengujian bersama
                pengelola rental dan mitra bengkel.
              </p>
            </div>
            <div className="md:col-span-5 grid grid-cols-1 gap-3">
              {[
                "Jadwal lebih teratur tanpa bentrok booking",
                "Armada lebih terpantau lewat status real-time",
                "Servis berkala & kerusakan tercatat rapi",
              ].map((goal) => (
                <div
                  key={goal}
                  className="p-4 border border-[#00897B]/30 bg-[#00897B]/5 text-sm font-medium text-on-surface flex items-center gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#00897B] shrink-0" aria-hidden="true" />
                  <span>{goal}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <footer className="reveal flex flex-col sm:flex-row justify-between items-center gap-6 pt-4">
          <Link
            href="/resq-id"
            className="px-8 py-4 border border-on-surface text-on-surface text-label-caps font-label-caps uppercase tracking-wider hover:bg-on-surface hover:text-on-secondary transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Proyek Sebelumnya: RESQ.ID
          </Link>
          <Link
            href="/#works"
            className="px-8 py-4 bg-[#00897B] text-white text-label-caps font-label-caps uppercase tracking-wider hover:bg-[#0F2640] transition-colors flex items-center gap-2"
          >
            Kembali ke Portofolio <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </footer>
      </main>
    </>
  );
}

