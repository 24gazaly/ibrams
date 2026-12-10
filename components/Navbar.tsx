"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface NavbarProps {
  isCaseStudy?: boolean;
  backHref?: string;
  backLabel?: string;
  categoryLabel?: string;
}

type NavSectionId = "home" | "works" | "about" | "certificates" | "contact";

const NAV_ITEMS: { id: NavSectionId; label: string; href: string }[] = [
  { id: "home", label: "Home", href: "#top" },
  { id: "works", label: "Work", href: "#works" },
  { id: "about", label: "About", href: "#about" },
  { id: "certificates", label: "Certificates", href: "#certificates" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar({
  isCaseStudy = false,
  backHref = "/#works",
  backLabel = "Kembali ke Portofolio",
  categoryLabel = "Case Study",
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");

  useEffect(() => {
    if (isCaseStudy) return;

    const sectionIds: NavSectionId[] = ["about", "works", "certificates", "contact"];
    const sectionEls = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const handleScrollBounds = () => {
      if (window.scrollY < 180) {
        setActiveSection("home");
        return;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection("contact");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 180) {
          setActiveSection("home");
          return;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
          setActiveSection("contact");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveSection(id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5] }
    );

    sectionEls.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleScrollBounds, { passive: true });
    handleScrollBounds();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBounds);
    };
  }, [isCaseStudy]);

  if (isCaseStudy) {
    return (
      <nav
        aria-label="Navigasi studi kasus"
        className="sticky top-0 z-50 flex justify-between items-center w-full px-gutter py-4 bg-surface/90 backdrop-blur-md border-b border-outline/10"
      >
        <Link
          className="inline-flex items-center gap-2 text-on-surface font-label-caps text-label-caps uppercase hover:text-primary transition-colors"
          href={backHref}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {backLabel}
        </Link>
        <span className="font-mono-label text-mono-label text-outline uppercase tracking-wider hidden md:inline-block">
          {categoryLabel}
        </span>
      </nav>
    );
  }

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, item: (typeof NAV_ITEMS)[number]) => {
    setActiveSection(item.id);

    if (item.id === "home") {
      event.preventDefault();
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      target.setAttribute("tabindex", "-1");
    }
  };

  return (
    <header className="fixed top-2.5 md:top-5 inset-x-0 z-50 px-3 md:px-gutter pointer-events-none">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center md:justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-1.5 md:gap-4">
        {/* Brand Pill */}
        <Link
          href="/"
          onClick={(e) => {
            setActiveSection("home");
            if (window.location.pathname === "/") {
              e.preventDefault();
              const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
              if (window.location.hash) {
                window.history.replaceState(null, "", window.location.pathname);
              }
            }
          }}
          className="pointer-events-auto lg:justify-self-start w-max max-w-full rounded-full px-3 md:px-4 py-1 md:py-2 bg-[#e6e4e1]/80 backdrop-blur-xl border border-white/75 ring-1 ring-[#1a1c1c]/[0.08] shadow-[0_8px_28px_rgba(26,28,28,0.10)] text-[11px] leading-none md:text-sm md:leading-none font-headline-md font-semibold tracking-tight text-[#1a1c1c] hover:bg-white/90 transition-colors truncate"
        >
          Portofolio Alghazaly Ibhram Santoso
        </Link>

        {/* Center Floating Pill Nav */}
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto lg:justify-self-center w-max max-w-full rounded-full p-1 sm:p-1.5 bg-[#e6e4e1]/80 backdrop-blur-xl border border-white/75 ring-1 ring-[#1a1c1c]/[0.08] shadow-[0_8px_28px_rgba(26,28,28,0.10)] flex items-center gap-0.5 sm:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleNavClick(e, item)}
                className={`rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] leading-none sm:text-sm sm:leading-none font-medium tracking-tight transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-white text-[#1a1c1c] shadow-[0_2px_8px_rgba(26,28,28,0.08)]"
                    : "text-[#41484c] hover:text-[#1a1c1c] hover:bg-white/45"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
