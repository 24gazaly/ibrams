"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Instagram,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import {
  FEATURED_SOCIAL_PROJECT,
  type SocialMediaSlide,
} from "@/data/socialMedia";

export default function SocialMediaGallery() {
  const project = FEATURED_SOCIAL_PROJECT;
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeSlide: SocialMediaSlide = project.slides[activeSlideIndex];
  const lightboxSlide: SocialMediaSlide | null =
    lightboxIndex !== null ? project.slides[lightboxIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (lightboxIndex === null && dialog.open) {
      dialog.close();
    }
  }, [lightboxIndex]);

  const closeLightbox = () => {
    dialogRef.current?.close();
    setLightboxIndex(null);
  };

  // Fallback light-dismiss for browsers (e.g. Safari) without native `closedby="any"`
  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) {
      closeLightbox();
    }
  };

  const stepLightbox = (direction: -1 | 1) => {
    if (lightboxIndex === null) return;
    const total = project.slides.length;
    setLightboxIndex((lightboxIndex + direction + total) % total);
  };

  return (
    <div className="space-y-16">
      {/* Featured Work Showcase Card */}
      <article className="border border-outline/20 bg-surface shadow-[0_20px_50px_rgba(26,28,28,0.05)] overflow-hidden">
        {/* Top Creative Editorial Bar */}
        <div className="border-b border-outline/15 bg-[#141616] text-[#f9f9f9] px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#B7FF3C] text-[#141616] font-mono-label text-[11px] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {project.status}
            </span>
            <span className="font-mono-label text-xs uppercase tracking-widest text-white/75">
              {project.platform} · {project.format}
            </span>
          </div>
          <span className="font-mono-label text-xs text-white/65 tracking-wider">
            {project.handle} · {project.aspectRatioLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Interactive Instagram 4:5 Preview & Multi-Slide Strip */}
          <div className="lg:col-span-6 p-6 sm:p-10 bg-surface-container-low border-b lg:border-b-0 lg:border-r border-outline/15 flex flex-col gap-6">
            {/* Active 4:5 Instagram Frame */}
            <div className="bg-surface border border-outline/20 shadow-xl mx-auto w-full max-w-[430px] overflow-hidden">
              {/* Instagram Header Chrome */}
              <div className="px-4 py-3 border-b border-outline/15 flex items-center justify-between bg-surface">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#8B1E2D] via-[#D946EF] to-[#F59E0B] p-[2px]">
                    <div className="w-full h-full rounded-full bg-surface flex items-center justify-center text-[10px] font-bold text-on-surface">
                      Z
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-on-surface leading-none">
                      {project.handle}
                    </p>
                    <p className="text-[10px] text-outline mt-0.5 leading-none">
                      Zaly Project · Carousel
                    </p>
                  </div>
                </div>
                <span className="font-mono-label text-[11px] bg-on-surface text-surface px-2 py-0.5">
                  {activeSlideIndex + 1} / {project.slides.length}
                </span>
              </div>

              {/* 4:5 Preserved Aspect Ratio Image */}
              <div className="relative group aspect-[4/5] w-full bg-[#1a1c1c] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activeSlideIndex)}
                  aria-label={`Perbesar ${activeSlide.label}`}
                  className="w-full h-full block cursor-pointer focus-visible:outline-offset-[-3px]"
                >
                  <img
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    width={activeSlide.width}
                    height={activeSlide.height}
                    className="w-full h-full object-contain group-hover:scale-[1.015] transition-transform duration-500"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 bg-[#141616]/85 backdrop-blur-md text-white px-3 py-1.5 font-mono-label text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#B7FF3C]" />
                    Zoom Slide
                  </span>
                </button>
              </div>

              {/* Instagram Footer Dots + Quick Slide Switch */}
              <div className="px-4 py-3 border-t border-outline/15 flex items-center justify-between bg-surface">
                <div className="flex items-center gap-1.5">
                  {project.slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={`Pilih ${slide.label}`}
                      aria-current={idx === activeSlideIndex ? "true" : undefined}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeSlideIndex
                          ? "w-6 bg-[#8B1E2D]"
                          : "w-2 bg-outline/30 hover:bg-outline/60"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono-label text-[11px] text-outline">
                  {activeSlide.label}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip (All Slides inside Project) */}
            <div className="max-w-[430px] w-full mx-auto">
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-outline inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  Carousel Slides ({project.slides.length})
                </span>
                <span className="font-mono-label text-[11px] text-outline">
                  Klik slide untuk preview
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {project.slides.map((slide, index) => {
                  const isSelected = index === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(index)}
                      className={`group relative aspect-[4/5] border overflow-hidden bg-[#1a1c1c] transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#8B1E2D] ring-2 ring-[#8B1E2D]/30"
                          : "border-outline/25 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        width={slide.width}
                        height={slide.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute top-1.5 left-1.5 bg-[#141616]/85 text-white font-mono-label text-[10px] px-1.5 py-0.5">
                        0{index + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Structured Project Details & Instagram CTA */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <span className="font-mono-label text-xs uppercase tracking-widest text-[#8B1E2D] inline-block mb-2">
                  Project 01 · Featured Case
                </span>
                <h3 className="font-headline-md text-2xl sm:text-3xl text-on-surface font-bold tracking-tight">
                  {project.title}
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant mt-2">
                  {activeSlide.slideNote}
                </p>
              </div>

              {/* Project Detail Breakdown */}
              <dl className="divide-y divide-outline/15 border-y border-outline/15">
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-mono-label text-xs uppercase tracking-wider text-outline">
                    Platform
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-on-surface font-medium">
                    {project.platform} ({project.format})
                  </dd>
                </div>

                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-mono-label text-xs uppercase tracking-wider text-outline">
                    Content Objective
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-on-surface-variant leading-relaxed">
                    {project.details.contentObjective}
                  </dd>
                </div>

                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-mono-label text-xs uppercase tracking-wider text-outline">
                    Creative Direction
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-on-surface-variant leading-relaxed">
                    {project.details.creativeDirection}
                  </dd>
                </div>

                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-mono-label text-xs uppercase tracking-wider text-outline">
                    Content Strategy
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-on-surface-variant leading-relaxed">
                    {project.details.contentStrategy}
                  </dd>
                </div>

                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-mono-label text-xs uppercase tracking-wider text-outline">
                    Visual Design
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-on-surface-variant leading-relaxed">
                    {project.details.visualDesign}
                  </dd>
                </div>

                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="font-mono-label text-xs uppercase tracking-wider text-outline">
                    Caption / Copywriting
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-on-surface-variant leading-relaxed">
                    {project.details.captionOrCopywriting}
                  </dd>
                </div>
              </dl>
            </div>

            {/* CTAs: View Instagram Post + Expand Gallery */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={project.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#141616] text-white px-6 py-3.5 font-label-caps text-xs uppercase tracking-wider hover:bg-[#8B1E2D] transition-colors shadow-sm"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                View Instagram Post
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setLightboxIndex(activeSlideIndex)}
                className="inline-flex items-center gap-2 border border-on-surface text-on-surface px-5 py-3.5 font-label-caps text-xs uppercase tracking-wider hover:bg-on-surface hover:text-surface transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                Open Gallery View
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Instagram-Style Editorial Grid Showcase (All Slides Side by Side) */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono-label text-xs uppercase tracking-widest text-outline block mb-1">
              Instagram Carousel Breakdown
            </span>
            <h3 className="font-headline-md text-2xl text-on-surface font-semibold">
              Slide-by-Slide Content Preview (4:5 Ratio)
            </h3>
          </div>
          <span className="font-mono-label text-xs text-outline">
            Klik gambar mana saja untuk melihat ukuran penuh
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.slides.map((slide, idx) => (
            <article
              key={slide.id}
              className="group border border-outline/20 bg-surface flex flex-col justify-between transition-all duration-300 hover:border-outline/50 hover:shadow-[0_12px_30px_rgba(26,28,28,0.06)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Lihat ukuran penuh ${slide.label}`}
                className="relative aspect-[4/5] w-full bg-[#1a1c1c] overflow-hidden border-b border-outline/15 cursor-pointer"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#141616]/85 backdrop-blur-sm text-white px-2.5 py-1 font-mono-label text-[11px] uppercase tracking-wider">
                  Slide 0{idx + 1}
                </span>
              </button>

              <div className="p-5 flex flex-col gap-2">
                <h4 className="font-headline-md text-base font-semibold text-on-surface">
                  {slide.label}
                </h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {slide.slideNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native Accessible Lightbox Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby={lightboxSlide ? "social-slide-dialog-title" : undefined}
        onClose={() => setLightboxIndex(null)}
        onClick={handleDialogClick}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[calc(100%-1.5rem)] max-w-4xl max-h-[92dvh] overflow-y-auto p-0 bg-surface text-on-surface border border-outline/25 shadow-2xl"
      >
        {lightboxSlide && lightboxIndex !== null && (
          <div className="flex flex-col">
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 bg-surface/95 backdrop-blur-md border-b border-outline/15 px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#8B1E2D] block">
                  {project.title} · Slide {lightboxIndex + 1} / {project.slides.length}
                </span>
                <h3
                  id="social-slide-dialog-title"
                  className="font-headline-md text-lg text-on-surface font-semibold"
                >
                  {lightboxSlide.label}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery preview"
                className="w-9 h-9 border border-outline/25 bg-surface-container-low hover:bg-on-surface hover:text-surface text-on-surface flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Frame */}
            <div className="bg-[#141616] p-4 sm:p-8 flex items-center justify-center relative">
              <img
                src={lightboxSlide.src}
                alt={lightboxSlide.alt}
                width={lightboxSlide.width}
                height={lightboxSlide.height}
                className="max-w-full max-h-[68dvh] w-auto h-auto object-contain shadow-2xl"
              />
            </div>

            {/* Footer Navigation */}
            <div className="px-5 sm:px-7 py-4 border-t border-outline/15 bg-surface flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous slide"
                  className="inline-flex items-center gap-1.5 border border-outline/30 px-3 py-2 font-mono-label text-xs uppercase tracking-wider hover:bg-on-surface hover:text-surface transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next slide"
                  className="inline-flex items-center gap-1.5 border border-outline/30 px-3 py-2 font-mono-label text-xs uppercase tracking-wider hover:bg-on-surface hover:text-surface transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <a
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#141616] text-white px-4 py-2 font-label-caps text-xs uppercase tracking-wider hover:bg-[#8B1E2D] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  View Instagram Post
                </a>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex items-center gap-2 border border-outline/30 px-4 py-2 font-label-caps text-xs uppercase tracking-wider hover:bg-on-surface hover:text-surface transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
