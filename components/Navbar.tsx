"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface NavbarProps {
  isCaseStudy?: boolean;
  backHref?: string;
  backLabel?: string;
  categoryLabel?: string;
}

type NavItemId = "home" | "ui-ux" | "social-media" | "about" | "resource";

const NAV_ITEMS: { id: NavItemId; label: string; href: string }[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "ui-ux", label: "UI/UX Design", href: "/ui-ux" },
  { id: "social-media", label: "Social Media", href: "/social-media" },
  { id: "about", label: "About", href: "/#about" },
  { id: "resource", label: "Resource", href: "/#certificates" },
];

export default function Navbar({
  isCaseStudy = false,
  backHref = "/ui-ux",
  backLabel = "Kembali ke Portofolio UI/UX",
  categoryLabel = "Case Study",
}: NavbarProps) {
  const pathname = usePathname();
  const [homeScrollSection, setHomeScrollSection] = useState<"home" | "about" | "resource">("home");

  useEffect(() => {
    if (isCaseStudy || pathname !== "/") return;

    const trackedSections: { elementId: string; navId: "about" | "resource" }[] = [
      { elementId: "about", navId: "about" },
      { elementId: "certificates", navId: "resource" },
    ];

    const sectionEls = trackedSections
      .map((item) => ({
        el: document.getElementById(item.elementId),
        navId: item.navId,
      }))
      .filter((item): item is { el: HTMLElement; navId: "about" | "resource" } => item.el !== null);

    const handleScrollBounds = () => {
      if (window.scrollY < 220) {
        setHomeScrollSection("home");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 220) {
          setHomeScrollSection("home");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const matched = trackedSections.find(
            (item) => item.elementId === visible[0].target.id
          );
          if (matched) {
            setHomeScrollSection(matched.navId);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5] }
    );

    sectionEls.forEach(({ el }) => observer.observe(el));
    window.addEventListener("scroll", handleScrollBounds, { passive: true });
    handleScrollBounds();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBounds);
    };
  }, [isCaseStudy, pathname]);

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

  const activeNavId: NavItemId =
    pathname === "/ui-ux"
      ? "ui-ux"
      : pathname === "/social-media"
        ? "social-media"
        : homeScrollSection;

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_ITEMS)[number]
  ) => {
    if (pathname !== "/") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (item.id === "home") {
      event.preventDefault();
      setHomeScrollSection("home");
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      return;
    }

    if (item.id === "about" || item.id === "resource") {
      const targetId = item.id === "about" ? "about" : "certificates";
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        setHomeScrollSection(item.id);
        target.setAttribute("tabindex", "-1");
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        window.history.replaceState(null, "", `/#${targetId}`);
      }
    }
  };

  return (
    <header className="fixed top-2.5 md:top-5 inset-x-0 z-50 px-3 md:px-gutter pointer-events-none">
      <div className="max-w-container-max mx-auto flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-1.5 lg:gap-4">
        {/* Brand Pill */}
        <Link
          href="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              setHomeScrollSection("home");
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
          className="pointer-events-auto lg:justify-self-center max-w-full overflow-x-auto rounded-full p-1 sm:p-1.5 bg-[#e6e4e1]/80 backdrop-blur-xl border border-white/75 ring-1 ring-[#1a1c1c]/[0.08] shadow-[0_8px_28px_rgba(26,28,28,0.10)] flex items-center gap-0.5 sm:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => handleNavClick(e, item)}
                className={`rounded-full px-2.5 sm:px-3.5 md:px-4 py-1.5 sm:py-2 text-[11px] leading-none sm:text-xs md:text-sm md:leading-none font-medium tracking-tight transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-white text-[#1a1c1c] shadow-[0_2px_8px_rgba(26,28,28,0.08)]"
                    : "text-[#41484c] hover:text-[#1a1c1c] hover:bg-white/45"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
