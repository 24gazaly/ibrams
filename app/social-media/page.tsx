import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Instagram, Plus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialMediaGallery from "@/components/SocialMediaGallery";
import {
  FEATURED_SOCIAL_PROJECT,
  SOCIAL_MEDIA_CAPABILITIES,
  SOCIAL_MEDIA_INSTAGRAM_HANDLE,
} from "@/data/socialMedia";

export const metadata: Metadata = {
  title: "Social Media Specialist Portfolio — Alghazaly Ibhram Santoso",
  description:
    "Social Media & Creative Content portfolio featuring creative direction, content strategy, copywriting, and visual communication.",
};

export default function SocialMediaPage() {
  const banner = FEATURED_SOCIAL_PROJECT.coverImage;

  return (
    <>
      <Navbar />

      <main className="max-w-container-max mx-auto px-gutter relative">
        {/* Background Editorial Grid */}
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

        {/* A. Hero Section — Social Media & Creative Content */}
        <section className="reveal pt-28 md:pt-36 pb-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center grid-guide-b relative z-10">
          <div className="lg:col-span-7 flex flex-col items-start gap-7">
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 bg-[#141616] text-[#B7FF3C] font-mono-label text-[11px] uppercase tracking-widest">
                Social Media Specialist
              </span>
              <span className="px-3 py-1 border border-outline/25 text-outline font-mono-label text-[11px] uppercase tracking-wider">
                {SOCIAL_MEDIA_INSTAGRAM_HANDLE}
              </span>
            </div>

            <h1 className="font-display-xl text-5xl sm:text-6xl lg:text-[78px] text-on-surface leading-[1.03] tracking-tighter">
              Social Media &amp;<br />
              <span className="text-[#8B1E2D]">Creative Content</span>
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Turning ideas into engaging content through creative direction,
              strategic thinking, and meaningful digital communication.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#featured-works"
                className="px-7 py-4 bg-[#141616] text-white font-label-caps text-xs uppercase tracking-wider hover:bg-[#8B1E2D] transition-colors inline-flex items-center gap-2"
              >
                Explore Featured Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={FEATURED_SOCIAL_PROJECT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 border border-on-surface text-on-surface font-label-caps text-xs uppercase tracking-wider hover:bg-on-surface hover:text-surface transition-colors inline-flex items-center gap-2"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                View Instagram Post
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Hero Visual: Knock1 Cover Banner inside Expressive Creative Frame */}
          <div className="lg:col-span-5 mt-8 lg:mt-0 flex justify-center">
            <div className="relative w-full max-w-[380px]">
              {/* Creative offset backdrop accent */}
              <div
                className="absolute -inset-3 bg-[#141616] -rotate-2 shadow-xl"
                aria-hidden="true"
              />
              <div
                className="absolute -top-4 -right-4 bg-[#B7FF3C] text-[#141616] px-3 py-1.5 font-mono-label text-[11px] font-bold uppercase tracking-wider shadow-md z-20 rotate-2"
                aria-hidden="true"
              >
                Featured Banner · 4:5
              </div>

              <div className="relative z-10 border border-white/15 bg-[#141616] p-3 shadow-2xl">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#7D1416]">
                  <img
                    src={banner.src}
                    alt={banner.alt}
                    width={banner.width}
                    height={banner.height}
                    fetchPriority="high"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between text-white/80">
                  <span className="font-mono-label text-[11px] uppercase tracking-wider">
                    Zaly Project · Slide 01 Cover
                  </span>
                  <span className="font-mono-label text-[11px] text-[#B7FF3C]">
                    3 Slides Inside →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B. About My Social Media Work */}
        <section
          className="reveal py-20 md:py-28 grid-guide-b relative z-10"
          id="social-about"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-14">
            <div className="lg:col-span-5">
              <span className="font-mono-label text-xs text-outline uppercase tracking-widest border border-outline/20 px-3 py-1 inline-block mb-4">
                About My Social Media Work
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl md:text-5xl text-on-surface leading-tight">
                Creative direction meets purposeful storytelling.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-center">
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Dalam bidang Social Media Specialist, saya berfokus mengubah ide
                menjadi konten yang tidak hanya kuat secara visual, tetapi juga
                terarah dari sisi perencanaan pesan, storytelling antar-slide,
                hingga keterlibatan audiens.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOCIAL_MEDIA_CAPABILITIES.map((capability) => (
              <div
                key={capability.id}
                className="border border-outline/20 bg-surface p-6 flex flex-col justify-between hover:border-[#8B1E2D]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-label text-xs text-[#8B1E2D] font-semibold">
                      {capability.number}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#B7FF3C] border border-on-surface/30" />
                  </div>
                  <h3 className="font-headline-md text-xl text-on-surface font-semibold mb-2.5">
                    {capability.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                    {capability.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-outline/10">
                  {capability.focusPoints.map((point) => (
                    <span
                      key={point}
                      className="font-mono-label text-[10px] uppercase tracking-wider bg-surface-container-low border border-outline/15 px-2.5 py-1 text-on-surface-variant"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* C. Featured Works + Interactive Instagram Gallery */}
        <section
          className="reveal py-20 md:py-28 grid-guide-b relative z-10"
          id="featured-works"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-xs text-outline uppercase tracking-widest border border-outline/20 px-3 py-1 inline-block mb-4">
                Featured Works
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl md:text-5xl text-on-surface">
                Social Media Content Showcase
              </h2>
            </div>
            <p className="font-body-md text-sm text-on-surface-variant max-w-md">
              Menampilkan karya konten Instagram asli dengan rasio 4:5 tanpa
              pemotongan, dilengkapi detail arahan kreatif dan tautan langsung ke
              postingan terkait.
            </p>
          </div>

          <SocialMediaGallery />

          {/* Clean Placeholder Slot for Upcoming Projects (No Fake Content) */}
          <div className="mt-12 border border-dashed border-outline/30 bg-surface-container-low/60 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 border border-outline/25 bg-surface flex items-center justify-center text-outline">
                <Plus className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-widest text-outline block mb-1">
                  Upcoming Archive Slot
                </span>
                <p className="font-headline-md text-lg text-on-surface font-semibold">
                  Slot Karya Social Media Berikutnya Siap Ditambahkan
                </p>
                <p className="text-sm text-on-surface-variant mt-1">
                  Struktur galeri mendukung penambahan project carousel, single
                  post, maupun kampanye baru secara bertahap melalui{" "}
                  <code className="font-mono text-xs bg-surface px-1.5 py-0.5 border border-outline/20">
                    data/socialMedia.ts
                  </code>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Cross-Navigation CTA to UI/UX Specialization */}
        <section className="reveal py-16 md:py-24 relative z-10">
          <div className="border border-outline/20 bg-surface p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="font-mono-label text-xs uppercase tracking-widest text-outline block mb-2">
                Spesialisasi Lainnya
              </span>
              <h2 className="font-headline-md text-2xl sm:text-3xl text-on-surface font-semibold">
                Ingin melihat karya Product &amp; UI/UX Design?
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2 max-w-xl">
                Jelajahi studi kasus riset pengguna, alur antarmuka, wireframing,
                dan prototype interaktif di halaman UI/UX Design Portfolio.
              </p>
            </div>
            <Link
              href="/ui-ux"
              className="shrink-0 inline-flex items-center gap-2.5 bg-on-surface text-surface px-6 py-4 font-label-caps text-xs uppercase tracking-wider hover:bg-primary transition-colors"
            >
              Explore UI/UX Portfolio
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
