import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "UI/UX Design Portfolio — Alghazaly Ibhram Santoso",
  description:
    "UI/UX Design portfolio focusing on Product Design, User Research, User Flow, Wireframing, Prototyping, and Interface Design.",
};

const UIUX_DISCIPLINES = [
  {
    code: "01",
    title: "Product Design",
    description:
      "Merumuskan solusi produk digital end-to-end yang selaras dengan konteks masalah nyata dan tujuan pengguna.",
  },
  {
    code: "02",
    title: "User Research",
    description:
      "Menggali kebutuhan, kendala, dan pola perilaku pengguna melalui observasi, wawancara, dan eksplorasi skenario.",
  },
  {
    code: "03",
    title: "User Flow",
    description:
      "Memetakan alur interaksi dan arsitektur informasi agar pengguna menyelesaikan tugas dengan langkah yang efisien.",
  },
  {
    code: "04",
    title: "Wireframing",
    description:
      "Menyusun struktur tata letak low-fidelity untuk memvalidasi hierarki informasi sebelum masuk ke detail visual.",
  },
  {
    code: "05",
    title: "Prototyping",
    description:
      "Membangun prototype interaktif di Figma untuk menguji transisi, keterbacaan, dan kejelasan alur aplikasi.",
  },
  {
    code: "06",
    title: "Interface Design",
    description:
      "Merancang antarmuka high-fidelity yang konsisten, aksesibel, dan siap diimplementasikan secara terstruktur.",
  },
];

export default function UiUxPortfolioPage() {
  return (
    <>
      <Navbar />

      <main className="max-w-container-max mx-auto px-gutter relative">
        {/* Background Grid Lines */}
        <div
          className="absolute inset-0 pointer-events-none hidden md:grid grid-cols-12 gap-gutter px-gutter"
          aria-hidden="true"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={`col-span-1 grid-guide h-full ${
                i === 11 ? "border-r border-outline/10" : ""
              }`}
            />
          ))}
        </div>

        {/* Hero Section */}
        <section className="reveal pt-28 md:pt-36 pb-20 md:pb-28 grid-guide-b relative z-10">
          <div className="max-w-4xl">
            <span className="font-mono-label text-mono-label text-primary uppercase tracking-widest border border-primary/25 bg-primary/5 px-3 py-1 inline-block mb-6">
              UI/UX Design Portfolio
            </span>
            <h1 className="font-display-xl text-5xl sm:text-6xl lg:text-[82px] text-on-surface leading-[1.03] tracking-tighter mb-6">
              Designing intuitive<br />
              <span className="text-outline">digital experiences.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed mb-8">
              Berfokus pada perancangan produk digital melalui riset pengguna,
              penyusunan user flow, wireframing, prototyping, hingga interface
              design yang fungsional dan berpusat pada manusia.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#uiux-works"
                className="px-7 py-4 bg-on-surface text-surface font-label-caps text-xs uppercase tracking-wider hover:bg-primary transition-colors inline-flex items-center gap-2"
              >
                Lihat Studi Kasus UI/UX
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/social-media"
                className="px-7 py-4 border border-on-surface text-on-surface font-label-caps text-xs uppercase tracking-wider hover:bg-on-surface hover:text-surface transition-colors"
              >
                Switch to Social Media Portfolio
              </Link>
            </div>
          </div>
        </section>

        {/* Core UI/UX Focus Pillars */}
        <section className="reveal py-16 md:py-24 grid-guide-b relative z-10">
          <div className="mb-10">
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest block mb-2">
              Design Capabilities
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface">
              Pendekatan Perancangan UI/UX
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {UIUX_DISCIPLINES.map((item) => (
              <div
                key={item.code}
                className="border border-outline/20 bg-surface p-6 flex flex-col gap-3"
              >
                <span className="font-mono-label text-xs text-primary font-semibold">
                  {item.code}
                </span>
                <h3 className="font-headline-md text-xl text-on-surface font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Existing Case Studies Showcase */}
        <section className="py-20 md:py-28 relative z-10" id="uiux-works">
          <div className="reveal mb-16 md:mb-24">
            <h2 className="font-headline-lg text-4xl md:text-headline-lg text-on-surface">
              Selected Case Studies
            </h2>
            <p className="font-mono-label text-mono-label text-outline mt-2 uppercase tracking-widest">
              Karya UI/UX Design yang Tersedia
            </p>
          </div>

          <div className="flex flex-col gap-24 md:gap-32">
            {/* Project 01: Student Service Hub */}
            <div className="reveal grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
              <div className="md:col-span-7 order-2 md:order-1 flex justify-center items-center py-6">
                <div className="max-w-xs md:max-w-sm w-full">
                  <Image
                    className="w-full h-auto drop-shadow-2xl object-contain hover:scale-[1.02] transition-transform duration-500"
                    alt="Tampilan antarmuka mobile Student Service Hub"
                    src="/image/ssh_mobile_ui.png"
                    width={400}
                    height={800}
                  />
                </div>
              </div>
              <div className="md:col-span-4 md:col-start-9 order-1 md:order-2 flex flex-col items-start mb-8 md:mb-0">
                <span className="font-mono-label text-mono-label text-outline mb-4 border-b border-outline/20 pb-2 w-full">
                  01 — Desain UI/UX · Academic Portal
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                  Student Service Hub
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  Merancang ulang pengalaman administrasi akademik agar lebih
                  cepat dan jelas. Berfokus pada riset pengguna yang mendalam
                  dan arsitektur informasi yang intuitif.
                </p>
                <Link
                  className="inline-flex items-center gap-2 text-on-surface font-label-caps text-label-caps uppercase hover:text-primary transition-colors border-b border-on-surface pb-1"
                  href="/student-service-hub"
                >
                  Baca Studi Kasus <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Project 02: RESQ.ID */}
            <article className="reveal grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
              <div className="md:col-span-4 flex flex-col items-start mb-8 md:mb-0">
                <span className="font-mono-label text-mono-label text-outline mb-4 border-b border-outline/20 pb-2 w-full">
                  02 — UI/UX Design · Decision Support
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                  RESQ.ID
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  Platform pendukung pengambilan keputusan dalam situasi bencana
                  yang membantu pengguna memahami kondisi darurat, menentukan
                  prioritas tindakan, dan mengakses rute evakuasi aman.
                </p>
                <Link
                  className="inline-flex items-center gap-2 text-on-surface font-label-caps text-label-caps uppercase hover:text-[#8B1E2D] transition-colors border-b border-on-surface hover:border-[#8B1E2D] pb-1"
                  href="/resq-id"
                >
                  Baca Studi Kasus <span className="sr-only">RESQ.ID</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="md:col-span-7 md:col-start-6">
                <div className="relative border border-outline/20 bg-surface p-6 md:p-10 overflow-hidden flex justify-center items-center">
                  <div
                    className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#60241E] via-[#8B1E2D] to-[#B34A44]"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#8B1E2D]/5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6 md:gap-8 w-full justify-center">
                    <div className="w-52 sm:w-56 md:w-60 rounded-[2rem] border-[6px] border-[#1a1c1c] bg-[#1a1c1c] p-1 shadow-2xl">
                      <div className="overflow-hidden rounded-[1.55rem]">
                        <Image
                          className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-500"
                          alt="Tampilan Beranda aplikasi mobile RESQ.ID"
                          src="/image/resq-id/home-screen.jpg"
                          width={440}
                          height={956}
                        />
                      </div>
                    </div>
                    <div className="hidden lg:flex flex-col gap-3 max-w-[200px]">
                      <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#8B1E2D] border border-[#8B1E2D]/25 bg-[#8B1E2D]/5 px-2.5 py-1 w-max">
                        Disaster Decision Support
                      </span>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        Peringatan darurat real-time, panduan prioritas adaptif,
                        peta evakuasi, dan check-in keluarga dalam satu alur
                        cepat.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Project 03: Jaga Roda */}
            <Link
              href="/jaga-roda"
              className="reveal group block focus-visible:outline-2 focus-visible:outline-[#00897B]"
            >
              <article className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
                <div className="md:col-span-7 flex justify-center items-center">
                  <div className="relative w-full border border-outline/20 bg-surface p-6 md:p-10 overflow-hidden flex justify-center items-center group-hover:border-[#00897B]/60 transition-colors duration-300">
                    <div
                      className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#0F2640] via-[#00897B] to-[#C4E538]"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 w-full max-w-sm shadow-2xl border border-outline/15 overflow-hidden bg-[#0F2640]">
                      <Image
                        className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        alt="Poster dan mockup aplikasi Jaga Roda untuk pengelolaan rental kendaraan"
                        src="/image/jaga-roda/flayer-a4-jagaroda.jpg"
                        width={723}
                        height={1024}
                        sizes="(max-width: 768px) 90vw, 384px"
                      />
                    </div>
                  </div>
                </div>
                <div className="md:col-span-4 md:col-start-9 flex flex-col items-start mt-6 md:mt-0">
                  <span className="font-mono-label text-mono-label text-outline mb-4 border-b border-outline/20 pb-2 w-full">
                    03 — UI/UX Design · Vehicle Rental Management
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-4 group-hover:text-[#00897B] transition-colors">
                    Jaga Roda
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                    Konsep aplikasi digital untuk membantu pemilik usaha rental
                    kendaraan mengelola data armada, kalender pemesanan, jadwal
                    sewa, servis, dan transaksi dalam satu platform terstruktur.
                  </p>
                  <span className="inline-flex items-center gap-2 text-on-surface font-label-caps text-label-caps uppercase group-hover:text-[#00897B] transition-colors border-b border-on-surface group-hover:border-[#00897B] pb-1">
                    Baca Studi Kasus{" "}
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            </Link>
          </div>
        </section>

        {/* Cross-Navigation CTA to Social Media Portfolio */}
        <section className="reveal py-16 md:py-24 relative z-10 border-t border-outline/10">
          <div className="border border-outline/20 bg-surface p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="font-mono-label text-xs uppercase tracking-widest text-outline block mb-2">
                Spesialisasi Lainnya
              </span>
              <h2 className="font-headline-md text-2xl sm:text-3xl text-on-surface font-semibold">
                Lihat Karya Social Media &amp; Creative Content
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2 max-w-xl">
                Eksplorasi arah kreatif, strategi konten Instagram, copywriting,
                serta galeri visual postingan di halaman Social Media Specialist.
              </p>
            </div>
            <Link
              href="/social-media"
              className="shrink-0 inline-flex items-center gap-2.5 bg-[#141616] text-white px-6 py-4 font-label-caps text-xs uppercase tracking-wider hover:bg-[#8B1E2D] transition-colors"
            >
              Explore Social Media Portfolio
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
