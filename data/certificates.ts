export type CertificateCategory =
  | "Competition"
  | "Achievement"
  | "Certification"
  | "Training";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: CertificateCategory;
  image: string;
  width: number;
  height: number;
  certificateNumber?: string;
  verificationUrl?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "mage-12-uiux-finalis",
    title: "Finalis UI/UX Competition — MAGE 12",
    issuer: "HIMATEKKOM FTEIC ITS",
    year: "2026",
    category: "Achievement",
    image: "/image/certificates/sertifikat-mage.png",
    width: 1895,
    height: 1339,
    certificateNumber: "536/MAGE12/HIMATEKKOM/XI/2026",
  },
  {
    id: "astec-best-screenplay",
    title: "Best Screenplay — Lomba Short Movie (ASTEC)",
    issuer: "SMA Al Hikmah Surabaya",
    year: "2026",
    category: "Achievement",
    image: "/image/certificates/sertifikat-astec.jpg",
    width: 914,
    height: 1280,
    certificateNumber: "013/S/ASTEC/SMAH/V/2026",
  },
  {
    id: "jcc-2025-peserta",
    title: "Peserta Jatim Cybersecurity Competition 2025",
    issuer: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
    year: "2025",
    category: "Competition",
    image: "/image/certificates/sertifikat-jcc-2025.png",
    width: 842,
    height: 595,
    certificateNumber: "000.6.4.1/1126.261/114.5/2025",
  },
  {
    id: "elevaite-ai-900",
    title: "Preparation Course for Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft & KOMDIGI (elevAIte)",
    year: "2025",
    category: "Certification",
    image: "/image/certificates/sertifikat-elevate.png",
    width: 792,
    height: 612,
    certificateNumber: "451883a1",
  },
  {
    id: "komdigi-mindset-digital-1",
    title: "Pengantar Mindset Digital 1 — Micro Skill DTS",
    issuer: "Pusat Pengembangan Literasi Digital (KOMDIGI)",
    year: "2026",
    category: "Training",
    image: "/image/certificates/sertifikat-mindset-digital.png",
    width: 842,
    height: 595,
    certificateNumber: "2299815850-27024/MS/BLSDM.Komdigi/2026",
  },
];
