import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  AlertTriangle,
  ShieldCheck,
  Navigation,
  Users,
  CheckSquare,
  Bell,
  PhoneCall,
  BookOpen,
  Layers,
  PenTool,
  Play,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import PhoneFrame from "@/components/resq-id/PhoneFrame";
import ResqWireframes from "@/components/resq-id/ResqWireframes";
import ResqUiShowcase from "@/components/resq-id/ResqUiShowcase";

const FIGMA_PROTOTYPE_URL =
  "https://www.figma.com/proto/ml8W6Uz0dBgk2d8vF3lvDu/RESQ.ID?node-id=730-1092&p=f&viewport=-630%2C67%2C0.19&t=uEZgaJ8yT5Bjj6Y1-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=730%3A1092&show-proto-sidebar=1&page-id=730%3A947";

export const metadata: Metadata = {
  title: "RESQ.ID — Case Study | Alghazaly Ibhram Santoso",
  description:
    "Studi kasus UI/UX Design RESQ.ID — Disaster Decision Support Platform untuk membantu pengambilan keputusan dalam situasi darurat.",
};

export default function ResqIdPage() {
  return (
    <>
      <Navbar
        isCaseStudy
        backHref="/#works"
        backLabel="Kembali ke Portofolio"
        categoryLabel="UI/UX Case Study — Disaster Decision Support"
      />

      <main className="max-w-container-max mx-auto px-gutter relative py-12 flex flex-col gap-24">
        {/* 1. Hero Section */}
        <header className="reveal flex flex-col gap-12 border-b border-outline/10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="font-mono-label text-mono-label text-[#8B1E2D] uppercase tracking-widest border border-[#8B1E2D]/25 bg-[#8B1E2D]/5 px-3 py-1 w-max">
                Case Study 02 · UI/UX Design – Disaster Decision Support Platform
              </span>
              <h1 className="font-display-xl text-5xl sm:text-6xl md:text-7xl text-on-surface font-extrabold tracking-tight">
                RESQ.ID
              </h1>
              <p className="font-headline-md text-xl md:text-2xl text-on-surface-variant max-w-2xl font-normal leading-relaxed">
                Platform pendukung pengambilan keputusan dalam situasi bencana yang dirancang untuk membantu pengguna
                memahami kondisi, menentukan prioritas, dan memperoleh informasi yang relevan dalam menghadapi situasi
                darurat.
              </p>

              {/* Prototype CTA Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-2">
                <a
                  href={FIGMA_PROTOTYPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 bg-[#8B1E2D] text-white text-label-caps font-label-caps uppercase tracking-wider hover:bg-[#60241E] transition-colors inline-flex items-center justify-center gap-2.5"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  Explore Interactive Prototype
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={FIGMA_PROTOTYPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 border border-[#60241E] text-[#60241E] text-label-caps font-label-caps uppercase tracking-wider hover:bg-[#60241E] hover:text-white transition-colors inline-flex items-center justify-center gap-2.5"
                >
                  View Figma Prototype
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Hero Primary Mockup */}
            <div className="lg:col-span-5 relative border border-outline/20 bg-surface p-8 md:p-10 flex justify-center items-center overflow-hidden">
              <div
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#60241E] via-[#8B1E2D] to-[#B34A44]"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#B34A44]/10 pointer-events-none"
                aria-hidden="true"
              />
              <PhoneFrame
                src="/image/resq-id/home-screen.jpg"
                alt="Mockup utama layar beranda aplikasi mobile RESQ.ID"
                priority
                className="relative z-10 w-full max-w-[250px]"
                imageClassName="hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 border border-outline/20 bg-surface">
            <div>
              <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                Project Name
              </span>
              <span className="font-semibold text-on-surface">RESQ.ID</span>
            </div>
            <div>
              <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                Category
              </span>
              <span className="font-semibold text-on-surface text-sm">
                UI/UX Design – Disaster Decision Support Platform
              </span>
            </div>
            <div>
              <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                Tools
              </span>
              <span className="font-semibold text-on-surface flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5 text-[#8B1E2D]" aria-hidden="true" /> Figma
              </span>
            </div>
            <div>
              <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                Visual Identity
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-4 h-4 rounded-sm bg-[#60241E] border border-outline/20" title="#60241E" />
                <span className="w-4 h-4 rounded-sm bg-[#8B1E2D] border border-outline/20" title="#8B1E2D" />
                <span className="w-4 h-4 rounded-sm bg-[#B34A44] border border-outline/20" title="#B34A44" />
                <span className="text-xs text-on-surface-variant font-mono-label">#60241E · #8B1E2D · #B34A44</span>
              </div>
            </div>
          </div>
        </header>

        {/* 2. Project Overview */}
        <section className="reveal grid grid-cols-1 md:grid-cols-12 gap-gutter items-start border-b border-outline/10 pb-16">
          <div className="md:col-span-4">
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              01 — Project Overview
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Pengambilan Keputusan Cepat Saat Situasi Darurat
            </h2>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border border-outline/20 bg-surface p-6 flex flex-col gap-3">
              <span className="font-mono-label text-xs text-[#8B1E2D] uppercase font-bold">Latar Belakang</span>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Dalam kondisi bencana seperti banjir atau keadaan darurat lokal, informasi peringatan, prosedur
                keselamatan, lokasi shelter aman, hingga kabar keluarga sering tersebar di berbagai saluran sehingga
                menyulitkan pengguna menentukan langkah pertama.
              </p>
            </div>
            <div className="border border-outline/20 bg-surface p-6 flex flex-col gap-3">
              <span className="font-mono-label text-xs text-[#8B1E2D] uppercase font-bold">Tujuan Project</span>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Merancang antarmuka mobile yang menyatukan status peringatan tervalidasi, panduan tindakan berprioritas,
                navigasi rute evakuasi aman, dan koordinasi keluarga dalam satu alur keputusan yang ringkas dan mudah
                dipindai.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Problem & Solution */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              02 — Problem &amp; Solution
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Permasalahan &amp; Pendekatan Solusi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Problem */}
            <div className="border border-outline/20 bg-surface p-8 flex flex-col gap-5">
              <div className="flex items-center gap-3 border-b border-outline/10 pb-4">
                <div className="w-10 h-10 rounded bg-[#60241E]/10 text-[#60241E] flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline-md text-2xl font-bold text-on-surface">Permasalahan</h3>
              </div>
              <ul className="flex flex-col gap-3 text-sm md:text-base text-on-surface-variant">
                <li className="border-l-2 border-[#B34A44] pl-4">
                  Informasi kondisi darurat sering tidak terstruktur sehingga pengguna bingung membedakan mana yang paling
                  mendesak.
                </li>
                <li className="border-l-2 border-[#B34A44] pl-4">
                  Panduan keselamatan umum terasa panjang untuk dibaca saat panik dan belum berurutan berdasarkan
                  prioritas tindakan.
                </li>
                <li className="border-l-2 border-[#B34A44] pl-4">
                  Menentukan jalur evakuasi yang bebas genangan, mengecek kapasitas shelter, dan memastikan kondisi
                  keluarga memerlukan perpindahan aplikasi yang lambat.
                </li>
              </ul>
            </div>

            {/* Solution */}
            <div className="border-2 border-[#8B1E2D]/35 bg-[#8B1E2D]/[0.03] p-8 flex flex-col gap-5">
              <div className="flex items-center gap-3 border-b border-[#8B1E2D]/15 pb-4">
                <div className="w-10 h-10 rounded bg-[#8B1E2D]/10 text-[#8B1E2D] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline-md text-2xl font-bold text-on-surface">Pendekatan Solusi</h3>
              </div>
              <ul className="flex flex-col gap-3 text-sm md:text-base text-on-surface-variant">
                <li className="border-l-2 border-[#8B1E2D] pl-4">
                  Menempatkan kartu <strong className="text-on-surface">Peringatan Darurat</strong> dan parameter
                  validasi BPBD sebagai fokus utama di layar beranda.
                </li>
                <li className="border-l-2 border-[#8B1E2D] pl-4">
                  Menyusun <strong className="text-on-surface">Panduan Darurat Adaptif</strong> berlabel Prioritas 1–4
                  dan <strong className="text-on-surface">Checklist Darurat</strong> sebelum evakuasi.
                </li>
                <li className="border-l-2 border-[#8B1E2D] pl-4">
                  Mengintegrasikan <strong className="text-on-surface">Peta &amp; Rute Evakuasi</strong> dengan zona
                  bahaya, daftar shelter berkapasitas, check-in keluarga, pelaporan GPS, dan panggilan Tim SAR.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Target Users */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              03 — Target Users
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Pengguna Sasaran
            </h2>
            <p className="text-on-surface-variant text-base mt-2 max-w-2xl">
              Sesuai konteks pada layar onboarding dan profil di desain RESQ.ID, platform ini ditujukan untuk tanggap
              bencana pelajar, warga sekitar, dan koordinasi keluarga.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-outline/20 bg-surface p-8 flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-outline/10 pb-4">
                <Users className="w-7 h-7 text-[#8B1E2D]" aria-hidden="true" />
                <div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface">
                    Pelajar &amp; Warga di Area Rawan Bencana
                  </h3>
                  <span className="font-mono-label text-xs text-outline uppercase">Pengguna Utama</span>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Membutuhkan peringatan situasi sekitar yang tervalidasi, panduan tindakan cepat yang jelas, checklist
                persiapan evakuasi, serta rute aman menuju posko/shelter terdekat.
              </p>
            </div>

            <div className="border border-outline/20 bg-surface p-8 flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-outline/10 pb-4">
                <ShieldCheck className="w-7 h-7 text-[#B34A44]" aria-hidden="true" />
                <div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface">
                    Anggota Keluarga &amp; Pelapor Komunitas
                  </h3>
                  <span className="font-mono-label text-xs text-outline uppercase">Koordinasi Keselamatan</span>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Memantau status keamanan anggota keluarga melalui check-in, mengirim notifikasi pengingat, membagikan
                status ke WhatsApp, serta melaporkan kondisi lapangan berbasis GPS kepada relawan/BPBD.
              </p>
            </div>
          </div>
        </section>

        {/* 5. My Role */}
        <section className="reveal grid grid-cols-1 md:grid-cols-12 gap-gutter items-start border-b border-outline/10 pb-16">
          <div className="md:col-span-4">
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              04 — My Role
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Kontribusi dalam UI/UX Design
            </h2>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Information Architecture",
                desc: "Menyusun struktur informasi peringatan, panduan prioritas, navigasi evakuasi, dan tab utama (Beranda, Peta, Lapor, Keluarga, Profil).",
              },
              {
                title: "User Flow Mapping",
                desc: "Merancang alur pengambilan keputusan dari munculnya peringatan darurat hingga rute turn-by-turn dan kontak Tim SAR.",
              },
              {
                title: "Wireframing & Layout Hierarchy",
                desc: "Menentukan tata letak komponen berfokus pada keterbacaan cepat dan aksi darurat satu ketukan.",
              },
              {
                title: "UI Design & Interactive Prototype",
                desc: "Menerapkan identitas visual (#60241E, #8B1E2D, #B34A44) ke seluruh layar high-fidelity dan prototipe interaktif di Figma.",
              },
            ].map((item) => (
              <div key={item.title} className="border border-outline/20 bg-surface p-6 flex flex-col gap-2">
                <h3 className="font-headline-md text-lg font-bold text-on-surface">{item.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Design Process */}
        <section className="reveal flex flex-col gap-14 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              05 — Design Process
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Dari Pemahaman Masalah ke Prototipe Interaktif
            </h2>
          </div>

          {/* 5 Process Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                step: "01",
                name: "Research",
                detail: "Mengidentifikasi kebutuhan informasi cepat dan hambatan pengambilan keputusan saat darurat.",
              },
              {
                step: "02",
                name: "User Flow",
                detail: "Memetakan alur Peringatan → Detail Bencana → Panduan → Checklist → Peta & Rute → Tim SAR.",
              },
              {
                step: "03",
                name: "Wireframing",
                detail: "Menyusun kerangka low-fidelity untuk menguji urutan hierarki informasi sebelum visualisasi.",
              },
              {
                step: "04",
                name: "UI Design",
                detail: "Membangun antarmuka kontras tinggi dengan palet #60241E, #8B1E2D, dan #B34A44.",
              },
              {
                step: "05",
                name: "Prototyping",
                detail: "Menghubungkan seluruh layar menjadi alur interaktif siap uji di Figma Prototype.",
              },
            ].map((phase) => (
              <div
                key={phase.step}
                className="border border-outline/20 bg-surface p-5 flex flex-col gap-2 hover:border-[#8B1E2D] transition-colors"
              >
                <span className="font-mono-label text-xs font-bold text-[#8B1E2D]">TAHAP {phase.step}</span>
                <h3 className="font-headline-md text-lg font-bold text-on-surface">{phase.name}</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">{phase.detail}</p>
              </div>
            ))}
          </div>

          {/* Decision User Flow Visual */}
          <div className="border border-outline/20 bg-surface p-6 md:p-8 flex flex-col gap-5">
            <span className="font-mono-label text-xs text-outline uppercase tracking-wider font-semibold">
              Primary Emergency Decision Flow
            </span>
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-sm font-semibold">
              {[
                "Peringatan Banjir",
                "Detail Bencana",
                "Panduan Adaptif",
                "Checklist Darurat",
                "Peta & Rute Aman",
              ].map((node, index, arr) => (
                <div key={node} className="flex flex-col md:flex-row items-center gap-3 flex-1">
                  <div
                    className={`w-full text-center px-4 py-3 border ${
                      index === arr.length - 1
                        ? "border-[#8B1E2D] bg-[#8B1E2D] text-white"
                        : "border-outline/25 bg-background text-on-surface"
                    }`}
                  >
                    {node}
                  </div>
                  {index < arr.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#8B1E2D] shrink-0 rotate-90 md:rotate-0" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Low-Fidelity Wireframe derived from Hi-Fi */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="font-mono-label text-xs text-[#8B1E2D] uppercase tracking-wider font-semibold">
                Low-Fidelity Wireframe (Derived from Hi-Fi Structure)
              </span>
              <h3 className="font-headline-md text-2xl font-bold text-on-surface mt-1">
                Struktur Layar Utama Sebelum Penerapan Visual
              </h3>
            </div>
            <ResqWireframes />
          </div>

          {/* Visual Identity Palette */}
          <div className="flex flex-col gap-5">
            <div>
              <span className="font-mono-label text-xs text-[#8B1E2D] uppercase tracking-wider font-semibold">
                Visual Identity System
              </span>
              <h3 className="font-headline-md text-2xl font-bold text-on-surface mt-1">
                Palet Warna Asli RESQ.ID
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-outline/20 bg-surface p-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded shrink-0 bg-[#60241E]" />
                <div>
                  <span className="font-bold text-on-surface block">Deep Maroon</span>
                  <span className="font-mono-label text-xs text-outline">#60241E</span>
                  <p className="text-xs text-on-surface-variant mt-1">Aksen atmosfer gelap &amp; header peringatan</p>
                </div>
              </div>
              <div className="border border-outline/20 bg-surface p-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded shrink-0 bg-[#8B1E2D]" />
                <div>
                  <span className="font-bold text-on-surface block">Crimson Primary</span>
                  <span className="font-mono-label text-xs text-outline">#8B1E2D</span>
                  <p className="text-xs text-on-surface-variant mt-1">CTA utama darurat &amp; identitas merek</p>
                </div>
              </div>
              <div className="border border-outline/20 bg-surface p-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded shrink-0 bg-[#B34A44]" />
                <div>
                  <span className="font-bold text-on-surface block">Terracotta Alert</span>
                  <span className="font-mono-label text-xs text-outline">#B34A44</span>
                  <p className="text-xs text-on-surface-variant mt-1">Penekanan badge status &amp; kartu siaga</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Key Features */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              06 — Key Features
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Fitur Utama Berdasarkan Desain Asli
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: AlertTriangle,
                title: "Peringatan & Detail Bencana",
                desc: "Kartu peringatan banjir tervalidasi BPBD beserta parameter wilayah terdampak, ketinggian air, cuaca, dan langkah cepat awal.",
              },
              {
                icon: Layers,
                title: "Panduan Darurat Adaptif",
                desc: "Instruksi keselamatan terstruktur dari Prioritas 1 (Segera) hingga Prioritas 4 (Panduan) agar keputusan diambil berurutan.",
              },
              {
                icon: CheckSquare,
                title: "Checklist Darurat",
                desc: "Daftar periksa kesiapan ponsel (>60%), dokumen penting, obat/P3K, kontak keluarga, dan keamanan saklar listrik rumah.",
              },
              {
                icon: Navigation,
                title: "Peta, Rute & Lokasi Aman",
                desc: "Pemetaan zona bahaya vs jalur aman, navigasi turn-by-turn yang menghindari jalan tergenang, serta filter kapasitas & fasilitas shelter.",
              },
              {
                icon: Users,
                title: "Kondisi & Check-in Keluarga",
                desc: "Pemantauan status aman anggota keluarga secara langsung, pengingat check-in, dan integrasi berbagi status ke WhatsApp.",
              },
              {
                icon: PhoneCall,
                title: "Lapor Kondisi & Hubungi Tim SAR",
                desc: "Pelaporan kejadian berbasis GPS + foto untuk tim BPBD/relawan serta tombol panggilan Tim SAR dengan ringkasan lokasi otomatis.",
              },
              {
                icon: Bell,
                title: "Notifikasi Terfilter",
                desc: "Pemisahan pembaruan Semua, Darurat, status verifikasi Laporan warga, dan News kebencanaan secara rapi.",
              },
              {
                icon: BookOpen,
                title: "Profil & Pusat Edukasi Prosedur",
                desc: "Pengaturan alarm bunyi keras, daftar kontak darurat 112/115, dan prosedur tanggap Banjir, Gempa, Cuaca Ekstrem, serta Tanah Longsor.",
              },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="border border-outline/20 bg-surface p-6 flex flex-col gap-3 hover:border-[#8B1E2D] transition-colors"
                >
                  <div className="w-10 h-10 rounded bg-[#8B1E2D]/10 text-[#8B1E2D] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface">{feature.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. UI Showcase */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono-label text-mono-label text-[#8B1E2D] uppercase tracking-widest border border-[#8B1E2D]/20 bg-[#8B1E2D]/5 px-3 py-1 w-max block mb-3">
                07 — UI Showcase
              </span>
              <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface font-bold">
                Tampilan Antarmuka High-Fidelity
              </h2>
              <p className="text-on-surface-variant text-base mt-2 max-w-2xl">
                Seluruh layar antarmuka RESQ.ID dikelompokkan berdasarkan alur penggunaan dari beranda peringatan hingga
                navigasi evakuasi dan koordinasi darurat.
              </p>
            </div>
          </div>

          <ResqUiShowcase />
        </section>

        {/* 9. Project Outcome */}
        <section className="reveal flex flex-col gap-10 border-b border-outline/10 pb-16">
          <div>
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest">
              08 — Project Outcome
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-2 font-bold">
              Hasil &amp; Tujuan Pengembangan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border border-outline/20 bg-surface p-8 md:p-10">
            <div className="md:col-span-7 flex flex-col gap-4">
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Perancangan <strong className="text-on-surface">RESQ.ID</strong> menghasilkan sistem antarmuka dan
                prototipe interaktif berbasis skenario darurat yang mengutamakan kejelasan hierarki, kecepatan akses
                tindakan, serta koordinasi keselamatan antarwarga dan keluarga.
              </p>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Prototipe ini siap digunakan sebagai dasar validasi usability lanjutan maupun pengembangan aplikasi
                mobile tanggap bencana di tahap berikutnya.
              </p>
            </div>

            <div className="md:col-span-5 flex flex-col gap-3">
              <a
                href={FIGMA_PROTOTYPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-4 bg-[#8B1E2D] text-white text-label-caps font-label-caps uppercase tracking-wider hover:bg-[#60241E] transition-colors inline-flex items-center justify-center gap-2.5"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                Explore Interactive Prototype
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={FIGMA_PROTOTYPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-4 border border-[#60241E] text-[#60241E] text-label-caps font-label-caps uppercase tracking-wider hover:bg-[#60241E] hover:text-white transition-colors inline-flex items-center justify-center gap-2.5"
              >
                View Figma Prototype
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <footer className="reveal flex flex-col sm:flex-row justify-between items-center gap-6 pt-4">
          <Link
            href="/student-service-hub"
            className="px-8 py-4 border border-on-surface text-on-surface text-label-caps font-label-caps uppercase tracking-wider hover:bg-on-surface hover:text-on-secondary transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Proyek Sebelumnya: Student Service Hub
          </Link>
          <Link
            href="/#works"
            className="px-8 py-4 bg-[#8B1E2D] text-white text-label-caps font-label-caps uppercase tracking-wider hover:bg-[#60241E] transition-colors flex items-center gap-2"
          >
            Kembali ke Portofolio <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </footer>
      </main>
    </>
  );
}

