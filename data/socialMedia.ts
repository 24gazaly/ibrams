/**
 * Scaffold data structure prepared for a future Social Media Specialist section or dedicated page.
 * Intentionally unrendered until real campaigns, deliverables, and performance metrics are provided.
 */

export type SocialMediaScope =
  | "Social Media Strategy"
  | "Content Planning"
  | "Content Creation"
  | "Social Media Management"
  | "Content Performance Analysis";

export interface SocialMediaCapability {
  id: string;
  title: SocialMediaScope;
  description: string;
  deliverables: string[];
}

export interface SocialMediaCaseStudy {
  id: string;
  title: string;
  brandOrContext: string;
  role: "Social Media Specialist";
  scopes: SocialMediaScope[];
  period: string;
  summary: string;
  metrics?: {
    label: string;
    value: string;
  }[];
  previewImage?: string;
}

export const SOCIAL_MEDIA_CAPABILITIES: SocialMediaCapability[] = [
  {
    id: "social-media-strategy",
    title: "Social Media Strategy",
    description:
      "Menyusun arah komunikasi digital, target audiens, pilar konten, dan tone of voice yang selaras dengan tujuan brand.",
    deliverables: ["Content Pillars", "Audience Persona", "Channel Positioning"],
  },
  {
    id: "content-planning",
    title: "Content Planning",
    description:
      "Merancang editorial calendar terstruktur untuk menjaga konsistensi publikasi, momentum kampanye, dan variasi format konten.",
    deliverables: ["Monthly Editorial Calendar", "Campaign Timeline", "Content Brief"],
  },
  {
    id: "content-creation",
    title: "Content Creation",
    description:
      "Mengembangkan ide visual, copywriting, dan aset kreatif untuk format carousel, short-form video, dan publikasi harian.",
    deliverables: ["Visual Concept", "Copywriting & Caption", "Creative Assets"],
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    description:
      "Mengelola jadwal publikasi, konsistensi tampilan feed, serta interaksi aktif bersama audiens dan komunitas.",
    deliverables: ["Publishing Workflow", "Community Engagement", "Feed Curation"],
  },
  {
    id: "content-performance-analysis",
    title: "Content Performance Analysis",
    description:
      "Mengevaluasi performa konten berdasarkan insight dan metrik keterlibatan untuk mengoptimalkan strategi berikutnya.",
    deliverables: ["Engagement Review", "Content Audit", "Monthly Insight Report"],
  },
];

export const SOCIAL_MEDIA_CASE_STUDIES: SocialMediaCaseStudy[] = [];
