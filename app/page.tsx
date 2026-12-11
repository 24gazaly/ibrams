import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CertificatesSection from "@/components/CertificatesSection";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="max-w-container-max mx-auto px-gutter relative">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 pointer-events-none hidden md:grid grid-cols-12 gap-gutter px-gutter">
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full"></div>
          <div className="col-span-1 grid-guide h-full border-r border-outline/10"></div>
        </div>

        {/* 1. Hero Section */}
        <section className="reveal relative pt-20 md:pt-32 pb-24 md:pb-36 grid grid-cols-1 md:grid-cols-12 gap-gutter items-center grid-guide-b">
          <div className="md:col-span-7 flex flex-col items-start gap-8 z-10">
            <h1 className="font-display-xl text-5xl sm:text-6xl md:text-display-xl text-on-surface leading-none tracking-tighter">
              UI/UX Designer &amp;<br />
              <span className="text-outline">Social Media Specialist</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Berfokus pada perancangan pengalaman digital yang intuitif serta pengembangan strategi media sosial dan
              konten kreatif yang relevan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
              <Link
                className="px-8 py-4 bg-on-surface text-on-secondary text-label-caps font-label-caps uppercase tracking-wider hover:bg-primary-container hover:text-on-surface transition-colors flex items-center justify-center text-center"
                href="#works"
              >
                Lihat Karya Saya
              </Link>
              <Link
                className="px-8 py-4 border border-on-surface text-on-surface text-label-caps font-label-caps uppercase tracking-wider hover:bg-on-surface hover:text-on-secondary transition-colors flex items-center justify-center text-center"
                href="#contact"
              >
                Hubungi Saya
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 relative mt-12 md:mt-0 z-10 flex justify-center">
            <div className="aspect-[3/4] w-full max-w-md relative border border-outline/20 bg-surface p-2">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  className="w-full h-full object-cover hover:scale-[1.02] transition-all duration-500"
                  alt="Foto Alghazaly Ibhram Santoso"
                  src="/image/profile.jpg"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary-container border border-outline/10 mix-blend-multiply pointer-events-none"></div>
            </div>
          </div>
        </section>

        {/* 2. Portfolio Selection / Specialization Section */}
        <section
          className="reveal py-20 md:py-28 grid-guide-b relative z-10"
          id="specializations"
          aria-labelledby="specializations-heading"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest border border-outline/20 px-3 py-1 inline-block mb-4">
                Choose Specialization
              </span>
              <h2
                id="specializations-heading"
                className="font-headline-lg text-3xl sm:text-4xl md:text-5xl text-on-surface"
              >
                Two Focused Disciplines
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Dua bidang keahlian yang berbeda dalam satu portofolio personal—pilih fokus yang ingin Anda jelajahi lebih dalam.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Specialization 1: UI/UX Design */}
            <article className="group border border-outline/20 bg-surface flex flex-col justify-between transition-all duration-300 hover:border-primary hover:shadow-[0_18px_42px_rgba(26,28,28,0.06)]">
              <div>
                {/* Visual Preview 1: UI/UX Interface Composition */}
                <div className="relative h-72 sm:h-80 bg-surface-container-low border-b border-outline/15 p-6 overflow-hidden flex items-center justify-center">
                  <div
                    className="absolute inset-0 opacity-40 pointer-events-none"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 1px 1px, rgba(57,100,118,0.22) 1px, transparent 0)",
                      backgroundSize: "18px 18px",
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-end justify-center gap-4 translate-y-3 group-hover:translate-y-1 transition-transform duration-500">
                    <div className="w-32 sm:w-36 rounded-2xl border-4 border-[#1a1c1c] bg-[#1a1c1c] shadow-xl overflow-hidden -rotate-3">
                      <Image
                        src="/image/ssh_mobile_ui.png"
                        alt="Pratinjau antarmuka Student Service Hub"
                        width={220}
                        height={440}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    <div className="w-36 sm:w-40 rounded-2xl border-4 border-[#1a1c1c] bg-[#1a1c1c] shadow-2xl overflow-hidden rotate-2">
                      <Image
                        src="/image/resq-id/home-screen.jpg"
                        alt="Pratinjau antarmuka RESQ.ID"
                        width={240}
                        height={520}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                  <span className="absolute top-4 left-4 bg-surface/95 border border-outline/20 px-3 py-1 font-mono-label text-[11px] uppercase tracking-wider text-primary">
                    01 · Product &amp; Interface Systems
                  </span>
                </div>

                {/* Card Copy */}
                <div className="p-7 sm:p-9 pb-6">
                  <h3 className="font-headline-md text-2xl sm:text-3xl text-on-surface font-bold mb-3">
                    UI/UX Design
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
                    Designing intuitive digital experiences through research,
                    creativity, and user-centered solutions.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Product Design",
                      "User Research",
                      "User Flow",
                      "Wireframing",
                      "Prototyping",
                      "Interface Design",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label text-[11px] uppercase tracking-wider bg-surface-container-low border border-outline/15 px-2.5 py-1 text-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-7 sm:px-9 pb-8 pt-2">
                <Link
                  href="/ui-ux"
                  className="inline-flex items-center gap-2.5 bg-on-surface text-surface px-6 py-3.5 font-label-caps text-xs uppercase tracking-wider hover:bg-primary transition-colors"
                >
                  Explore UI/UX Portfolio
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Specialization 2: Social Media Specialist */}
            <article className="group border border-outline/20 bg-surface flex flex-col justify-between transition-all duration-300 hover:border-[#8B1E2D] hover:shadow-[0_18px_42px_rgba(26,28,28,0.08)]">
              <div>
                {/* Visual Preview 2: Knock1 Instagram Creative Frame */}
                <div className="relative h-72 sm:h-80 bg-[#141616] border-b border-outline/15 p-6 overflow-hidden flex items-center justify-center">
                  <div
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-center gap-5">
                    <div className="w-44 sm:w-48 aspect-[4/5] border border-white/20 bg-[#7D1416] shadow-2xl overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                      <Image
                        src="/image/social-media/knock1.png"
                        alt="Pratinjau konten Instagram Social Media Specialist Zaly Project Knock Knock"
                        width={1080}
                        height={1350}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="hidden sm:flex flex-col gap-2.5 text-white max-w-[160px]">
                      <span className="bg-[#B7FF3C] text-[#141616] font-mono-label text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 w-max">
                        Instagram Carousel
                      </span>
                      <p className="text-xs text-white/80 leading-relaxed">
                        Creative direction, 4:5 visual storytelling, &amp; interactive hook strategy.
                      </p>
                      <span className="font-mono-label text-[11px] text-white/60">
                        @alghazalyibhram_
                      </span>
                    </div>
                  </div>
                  <span className="absolute top-4 left-4 bg-[#141616]/90 border border-white/20 px-3 py-1 font-mono-label text-[11px] uppercase tracking-wider text-[#B7FF3C]">
                    02 · Creative Content &amp; Strategy
                  </span>
                </div>

                {/* Card Copy */}
                <div className="p-7 sm:p-9 pb-6">
                  <h3 className="font-headline-md text-2xl sm:text-3xl text-on-surface font-bold mb-3">
                    Social Media Specialist
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
                    Creating engaging digital content and developing creative
                    social media strategies that connect brands with their
                    audiences.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Social Media Content",
                      "Content Planning",
                      "Creative Direction",
                      "Content Strategy",
                      "Copywriting",
                      "Visual Communication",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label text-[11px] uppercase tracking-wider bg-surface-container-low border border-outline/15 px-2.5 py-1 text-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-7 sm:px-9 pb-8 pt-2">
                <Link
                  href="/social-media"
                  className="inline-flex items-center gap-2.5 bg-[#141616] text-white px-6 py-3.5 font-label-caps text-xs uppercase tracking-wider hover:bg-[#8B1E2D] transition-colors"
                >
                  Explore Social Media Portfolio
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* 3. About Section */}
        <section className="reveal py-20 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-gutter grid-guide-b" id="about">
          <div className="md:col-span-4 flex flex-col gap-12">
            <h2 className="font-headline-lg text-4xl md:text-headline-lg text-on-surface leading-tight">
              Merancang<br />dengan tujuan.
            </h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="font-mono-label text-mono-label text-on-surface w-8">01</span>
                <span className="border border-outline/20 px-4 py-2 font-label-caps text-label-caps uppercase text-on-surface">
                  UI/UX Design
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono-label text-mono-label text-on-surface w-8">02</span>
                <span className="border border-outline/20 px-4 py-2 font-label-caps text-label-caps uppercase text-on-surface">
                  Social Media Strategy
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono-label text-mono-label text-on-surface w-8">03</span>
                <span className="border border-outline/20 px-4 py-2 font-label-caps text-label-caps uppercase text-on-surface">
                  Content Planning &amp; Creation
                </span>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6 flex flex-col justify-center">
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
              Sebagai UI/UX Designer dan Social Media Specialist, saya berfokus pada perancangan pengalaman digital yang
              intuitif, fungsional, dan berorientasi pada kebutuhan pengguna, sekaligus mengembangkan komunikasi digital
              yang relevan bagi audiens.
            </p>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Baik saat merancang alur interaksi dan antarmuka produk maupun menyusun strategi konten, content planning,
              dan pengelolaan media sosial, tujuannya tetap sama: menghadirkan pengalaman yang jelas, menarik, dan
              berdampak.
            </p>
          </div>
        </section>

        {/* 4. Selected Works */}
        <section className="py-20 md:py-32" id="works">
          <div className="reveal mb-16 md:mb-24 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="font-headline-lg text-4xl md:text-headline-lg text-on-surface">Karya Pilihan</h2>
              <p className="font-mono-label text-mono-label text-outline mt-2 uppercase tracking-widest">
                Studi Kasus UI/UX Design &amp; Proyek
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/ui-ux"
                className="font-label-caps text-xs uppercase tracking-wider border border-outline/30 px-4 py-2 text-on-surface hover:border-primary hover:text-primary transition-colors"
              >
                Semua Karya UI/UX
              </Link>
              <Link
                href="/social-media"
                className="font-label-caps text-xs uppercase tracking-wider border border-outline/30 px-4 py-2 text-on-surface hover:border-[#8B1E2D] hover:text-[#8B1E2D] transition-colors"
              >
                Galeri Social Media
              </Link>
            </div>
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
                  01 — Desain UI/UX
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Student Service Hub</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  Merancang ulang pengalaman administrasi akademik agar lebih cepat dan jelas. Berfokus pada riset
                  pengguna yang mendalam dan arsitektur informasi yang intuitif.
                </p>
                <Link
                  className="inline-flex items-center gap-2 text-on-surface font-label-caps text-label-caps uppercase hover:text-primary transition-colors border-b border-on-surface pb-1"
                  href="/student-service-hub"
                >
                  Baca Studi Kasus <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Project 02: RESQ.ID */}
            <article className="reveal grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
              <div className="md:col-span-4 flex flex-col items-start mb-8 md:mb-0">
                <span className="font-mono-label text-mono-label text-outline mb-4 border-b border-outline/20 pb-2 w-full">
                  02 — UI/UX Design · Decision Support
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">RESQ.ID</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  Platform pendukung pengambilan keputusan dalam situasi bencana yang membantu pengguna memahami kondisi
                  darurat, menentukan prioritas tindakan, dan mengakses rute evakuasi aman.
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
                          alt="Tampilan Beranda aplikasi mobile RESQ.ID yang menampilkan peringatan banjir, aksi cepat, dan navigasi evakuasi"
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
                        Peringatan darurat real-time, panduan prioritas adaptif, peta evakuasi, dan check-in keluarga
                        dalam satu alur cepat.
                      </p>
                      <div className="flex items-center gap-2 pt-1" aria-label="Palet warna utama RESQ.ID">
                        <span className="w-4 h-4 rounded-full bg-[#60241E] border border-outline/20" title="#60241E" />
                        <span className="w-4 h-4 rounded-full bg-[#8B1E2D] border border-outline/20" title="#8B1E2D" />
                        <span className="w-4 h-4 rounded-full bg-[#B34A44] border border-outline/20" title="#B34A44" />
                      </div>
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
                    Konsep aplikasi digital untuk membantu pemilik usaha rental kendaraan mengelola data armada,
                    kalender pemesanan, jadwal sewa, servis, dan transaksi dalam satu platform terstruktur.
                  </p>
                  <span className="inline-flex items-center gap-2 text-on-surface font-label-caps text-label-caps uppercase group-hover:text-[#00897B] transition-colors border-b border-on-surface group-hover:border-[#00897B] pb-1">
                    Baca Studi Kasus <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </article>
            </Link>
          </div>
        </section>

        {/* 4. Certificates & Achievements Section */}
        <CertificatesSection />

        {/* 5. Let's Talk Section */}
        <section className="reveal py-20 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-gutter grid-guide-b" id="contact">
          <div className="md:col-span-5 flex flex-col gap-6">
            <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest border border-outline/20 px-3 py-1 w-max">
              Kontak
            </span>
            <h2 className="font-headline-lg text-4xl md:text-headline-lg text-on-surface leading-tight">
              Hubungi Saya.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              Punya ide proyek, pertanyaan, atau ingin berdiskusi? Silakan hubungi saya melalui telepon atau email.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6 flex flex-col justify-center gap-6 mt-8 md:mt-0">
            {/* Phone Card */}
            <a
              href="tel:08113086130"
              className="group border border-outline/20 p-6 bg-surface hover:border-primary transition-all duration-300 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-container/50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                    Telepon / WhatsApp
                  </span>
                  <span className="font-headline-md text-xl md:text-2xl text-on-surface font-semibold group-hover:text-primary transition-colors">
                    08113086130
                  </span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-outline group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </a>

            {/* Email Card */}
            <a
              href="mailto:alghazalyibhram@gmail.com"
              className="group border border-outline/20 p-6 bg-surface hover:border-primary transition-all duration-300 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-container/50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-label text-mono-label text-outline block uppercase tracking-wider mb-1">
                    Email
                  </span>
                  <span className="font-headline-md text-xl md:text-2xl text-on-surface font-semibold group-hover:text-primary transition-colors">
                    alghazalyibhram@gmail.com
                  </span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-outline group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
