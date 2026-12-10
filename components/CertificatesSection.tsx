"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Award, ExternalLink, Eye, X } from "lucide-react";
import {
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from "@/data/certificates";

type FilterCategory = "All" | CertificateCategory;

const CATEGORY_ORDER: CertificateCategory[] = [
  "Competition",
  "Achievement",
  "Certification",
  "Training",
];

export default function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const availableCategories = useMemo<FilterCategory[]>(() => {
    const presentCategories = new Set(CERTIFICATES.map((item) => item.category));
    return [
      "All",
      ...CATEGORY_ORDER.filter((category) => presentCategories.has(category)),
    ];
  }, []);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === "All") {
      return CERTIFICATES;
    }
    return CERTIFICATES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCertificate && !dialog.open) {
      dialog.showModal();
    } else if (!selectedCertificate && dialog.open) {
      dialog.close();
    }
  }, [selectedCertificate]);

  const closeModal = () => {
    dialogRef.current?.close();
    setSelectedCertificate(null);
  };

  // Fallback light-dismiss for browsers (e.g. Safari) without native `closedby="any"` support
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
      closeModal();
    }
  };

  return (
    <section
      className="reveal py-20 md:py-32 grid-guide-b"
      id="certificates"
      aria-labelledby="certificates-heading"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div className="max-w-2xl">
          <span className="font-mono-label text-mono-label text-outline uppercase tracking-widest border border-outline/20 px-3 py-1 inline-block mb-4">
            Kredensial &amp; Prestasi
          </span>
          <h2
            id="certificates-heading"
            className="font-headline-lg text-4xl md:text-headline-lg text-on-surface mb-4"
          >
            Certificates &amp; Achievements
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Some milestones, achievements, and learning experiences that reflect
            my journey and continuous growth.
          </p>
        </div>

        {/* Category Filter Tabs */}
        {availableCategories.length > 2 && (
          <div
            role="group"
            aria-label="Filter certificates by category"
            className="flex flex-wrap items-center gap-2"
          >
            {availableCategories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((c) => c.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 font-mono-label text-xs uppercase tracking-wider border transition-colors duration-200 cursor-pointer inline-flex items-center gap-2 ${
                    isActive
                      ? "bg-on-surface text-surface border-on-surface"
                      : "bg-surface text-on-surface-variant border-outline/25 hover:border-outline/60 hover:text-on-surface"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-surface/75" : "text-outline"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Curated Certificate Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCertificates.map((certificate) => (
          <article
            key={certificate.id}
            className="group border border-outline/20 bg-surface flex flex-col justify-between transition-all duration-300 hover:border-outline/50 hover:shadow-[0_12px_32px_rgba(26,28,28,0.06)]"
          >
            {/* Uncropped Document Preview */}
            <div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(certificate)}
                aria-label={`Preview ${certificate.title}`}
                className="relative w-full aspect-[4/3] bg-surface-container-low border-b border-outline/15 p-4 flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-offset-[-2px]"
              >
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  width={certificate.width}
                  height={certificate.height}
                  loading="lazy"
                  decoding="async"
                  className="max-w-full max-h-full w-auto h-auto object-contain shadow-[0_6px_18px_rgba(26,28,28,0.08)] group-hover:scale-[1.02] transition-transform duration-500"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 bg-surface/95 backdrop-blur-sm border border-outline/20 text-on-surface px-2.5 py-1 font-mono-label text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
                >
                  <Eye className="w-3.5 h-3.5 text-primary" />
                  Preview
                </span>
              </button>

              {/* Card Metadata */}
              <div className="p-6 pb-4">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-wider bg-primary/10 text-primary px-2.5 py-1">
                    <Award className="w-3 h-3" aria-hidden="true" />
                    {certificate.category}
                  </span>
                  <span className="font-mono-label text-xs text-outline tracking-wider">
                    {certificate.year}
                  </span>
                </div>

                <h3 className="font-headline-md text-xl text-on-surface font-semibold leading-snug mb-2 group-hover:text-primary transition-colors">
                  {certificate.title}
                </h3>

                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                  {certificate.issuer}
                </p>
              </div>
            </div>

            {/* Card Actions */}
            <div className="px-6 pb-6 pt-3 mt-2 border-t border-outline/10 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedCertificate(certificate)}
                className="inline-flex items-center gap-2 text-on-surface font-label-caps text-xs uppercase tracking-wider hover:text-primary transition-colors border-b border-on-surface/40 hover:border-primary pb-0.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                View Certificate
              </button>

              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-wider text-outline hover:text-primary transition-colors"
                >
                  Verify
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Native Accessible Lightbox Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby={
          selectedCertificate ? "certificate-dialog-title" : undefined
        }
        onClose={() => setSelectedCertificate(null)}
        onClick={handleDialogClick}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[calc(100%-1.5rem)] max-w-5xl max-h-[92dvh] overflow-y-auto p-0 bg-surface text-on-surface border border-outline/25 shadow-2xl"
      >
        {selectedCertificate && (
          <div className="flex flex-col">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-surface/95 backdrop-blur-md border-b border-outline/15 px-5 sm:px-7 py-4 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <span className="font-mono-label text-[11px] uppercase tracking-wider bg-primary/10 text-primary px-2.5 py-0.5">
                    {selectedCertificate.category}
                  </span>
                  <span className="font-mono-label text-xs text-outline">
                    {selectedCertificate.year}
                  </span>
                  {selectedCertificate.certificateNumber && (
                    <span className="font-mono-label text-[11px] text-outline">
                      No. {selectedCertificate.certificateNumber}
                    </span>
                  )}
                </div>
                <h3
                  id="certificate-dialog-title"
                  className="font-headline-md text-lg sm:text-xl text-on-surface font-semibold leading-snug"
                >
                  {selectedCertificate.title}
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant mt-0.5">
                  {selectedCertificate.issuer}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close certificate preview"
                className="shrink-0 w-9 h-9 border border-outline/25 bg-surface-container-low hover:bg-on-surface hover:text-surface hover:border-on-surface text-on-surface flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* High-Resolution Uncropped Certificate View */}
            <div className="bg-surface-container-low p-4 sm:p-8 flex items-center justify-center">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                width={selectedCertificate.width}
                height={selectedCertificate.height}
                className="max-w-full max-h-[68dvh] w-auto h-auto object-contain shadow-[0_12px_36px_rgba(26,28,28,0.12)]"
              />
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-7 py-4 border-t border-outline/15 bg-surface flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-label text-xs text-outline">
                Diterbitkan oleh {selectedCertificate.issuer} ({selectedCertificate.year})
              </span>

              <div className="flex items-center gap-3 ml-auto">
                {selectedCertificate.verificationUrl && (
                  <a
                    href={selectedCertificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 font-label-caps text-xs uppercase tracking-wider hover:bg-on-surface transition-colors"
                  >
                    Verify Certificate
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex items-center gap-2 border border-outline/30 text-on-surface px-4 py-2 font-label-caps text-xs uppercase tracking-wider hover:bg-on-surface hover:text-surface hover:border-on-surface transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
