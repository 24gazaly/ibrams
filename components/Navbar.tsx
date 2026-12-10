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

type NavSectionId = "home" | "works" | "about" | "contact";

const NAV_ITEMS: { id: NavSectionId; label: string; href: string }[] = [
  { id: "home", label: "Home", href: "#top" },
  { id: "works", label: "Work", href: "#works" },
  { id: "about", label: "About", href: "#about" },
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

    const sectionIds: NavSectionId[] = ["about", "works", "contact"];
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
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Navigasi utama"
        className="pointer-events-auto w-max max-w-full rounded-full p-1 sm:p-1.5 bg-[#e6e4e1]/80 backdrop-blur-xl border border-white/75 ring-1 ring-[#1a1c1c]/[0.08] shadow-[0_8px_28px_rgba(26,28,28,0.10)] flex items-center gap-0.5 sm:gap-1"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              onClick={(e) => handleNavClick(e, item)}
              className={`rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium tracking-tight transition-colors duration-200 whitespace-nowrap ${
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
    </header>
  );
}
