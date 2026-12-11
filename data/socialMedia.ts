export type SocialMediaScope =
  | "Social Media Content"
  | "Content Planning"
  | "Creative Direction"
  | "Content Strategy"
  | "Copywriting"
  | "Visual Communication";

export interface SocialMediaCapability {
  id: string;
  number: string;
  title: SocialMediaScope;
  description: string;
  focusPoints: string[];
}

export interface SocialMediaSlide {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  slideNote: string;
}

export interface SocialMediaProject {
  id: string;
  title: string;
  status: "Featured Work";
  platform: string;
  handle: string;
  format: string;
  aspectRatioLabel: string;
  instagramUrl: string;
  coverImage: SocialMediaSlide;
  slides: SocialMediaSlide[];
  details: {
    contentObjective: string;
    creativeDirection: string;
    contentStrategy: string;
    visualDesign: string;
    captionOrCopywriting: string;
    captionIsPlaceholder?: boolean;
  };
}

export const SOCIAL_MEDIA_INSTAGRAM_HANDLE = "@alghazalyibhram_";

export const SOCIAL_MEDIA_CAPABILITIES: SocialMediaCapability[] = [
  {
    id: "social-media-content",
    number: "01",
    title: "Social Media Content",
    description:
      "Merancang materi konten visual dan interaktif untuk platform sosial media agar pesan tersampaikan secara ringkas, kuat, dan mudah diingat.",
    focusPoints: ["Instagram Carousel", "Storytelling Slides", "Visual Hook"],
  },
  {
    id: "content-planning",
    number: "02",
    title: "Content Planning",
    description:
      "Menyusun struktur ide, topik publikasi, dan alur rilis konten yang konsisten agar komunikasi brand atau personal branding tetap terarah.",
    focusPoints: ["Content Calendar", "Topic Mapping", "Publishing Rhythm"],
  },
  {
    id: "creative-direction",
    number: "03",
    title: "Creative Direction",
    description:
      "Menentukan konsep visual, mood, komposisi, serta pendekatan penceritaan yang memberi karakter unik pada setiap karya konten.",
    focusPoints: ["Visual Concept", "Art Direction", "Identity Consistency"],
  },
  {
    id: "content-strategy",
    number: "04",
    title: "Content Strategy",
    description:
      "Menghubungkan pesan kreatif dengan kebutuhan audiens sehingga setiap slide maupun postingan memiliki tujuan komunikasi yang jelas.",
    focusPoints: ["Audience Hook", "Retention Flow", "Call-to-Action"],
  },
  {
    id: "copywriting",
    number: "05",
    title: "Copywriting",
    description:
      "Menulis headline, teks antar-slide, dan caption yang komunikatif, relevan dengan konteks audiens, serta mendorong interaksi.",
    focusPoints: ["Slide Headline", "Microcopy", "Interactive CTA"],
  },
  {
    id: "visual-communication",
    number: "06",
    title: "Visual Communication",
    description:
      "Menerjemahkan ide abstrak menjadi komposisi tipografi, warna, dan elemen grafis yang komunikatif pada rasio layar media sosial.",
    focusPoints: ["Typography Hierarchy", "Color Contrast", "4:5 Editorial Framing"],
  },
];

export const FEATURED_SOCIAL_PROJECT: SocialMediaProject = {
  id: "social-media-first-project",
  title: "Social Media Content – First Project",
  status: "Featured Work",
  platform: "Instagram",
  handle: "@alghazalyibhram_",
  format: "Instagram Carousel (3 Slides)",
  aspectRatioLabel: "4:5 Portrait (1080 × 1350 px)",
  instagramUrl:
    "https://www.instagram.com/p/DgzHST8Ebwd/?cnvx=MWlrZmMwdDdjeXU1cw==",
  coverImage: {
    id: "knock-1",
    label: "Slide 01 — Cover / Hook",
    src: "/image/social-media/knock1.png",
    alt: "Slide pertama Zaly Project bertema Knock Knock Who's There dengan pintu putih di atas latar grid merah",
    width: 1080,
    height: 1350,
    slideNote:
      "Opening hook visual dengan pintu tertutup dan tipografi interaktif 'Knock! Knock! WHO'S THERE???????' untuk memancing rasa ingin tahu audiens agar melakukan swipe.",
  },
  slides: [
    {
      id: "knock-1",
      label: "Slide 01 — Cover / Hook",
      src: "/image/social-media/knock1.png",
      alt: "Slide pertama Zaly Project bertema Knock Knock Who's There dengan pintu putih di atas latar grid merah",
      width: 1080,
      height: 1350,
      slideNote:
        "Slide pembuka berfungsi sebagai attention-grabbing banner yang memanfaatkan konsep 'Knock! Knock!' dan warna kontras tinggi.",
    },
    {
      id: "knock-2",
      label: "Slide 02 — Reveal & Perkenalan",
      src: "/image/social-media/knock2.png",
      alt: "Slide kedua memperlihatkan pintu terbuka dengan foto Ibhram serta teks WoW HELLO HI THERE I'M IBHRAM",
      width: 1080,
      height: 1350,
      slideNote:
        "Transisi pintu terbuka yang memperkenalkan sosok kreator secara hangat dan personal ('WoW! HELLO! HI THERE I'M IBHRAM').",
    },
    {
      id: "knock-3",
      label: "Slide 03 — Call to Action",
      src: "/image/social-media/knock3.png",
      alt: "Slide ketiga penutup dengan pesan Let's Build Something Great Together serta info kontak email dan Instagram",
      width: 1080,
      height: 1350,
      slideNote:
        "Slide penutup berisi ajakan kolaborasi ('Let's Build Something Great Together') beserta detail kontak email dan handle Instagram.",
    },
  ],
  details: {
    contentObjective:
      "Memperkenalkan personal brand dan identitas kreatif di balik Zaly Project secara ramah, interaktif, dan mengundang audiens untuk terhubung atau berkolaborasi.",
    creativeDirection:
      "Menggunakan konsep visual storytelling 3-slide berbasis metafora pintu terbuka ('Knock! Knock!' → Reveal → Invitation) dengan perpaduan elemen foto, ilustrasi bintang sketsa, dan label stiker kontras tinggi.",
    contentStrategy:
      "Membangun rasa ingin tahu pada slide pertama untuk menjaga retention hingga slide terakhir, lalu mengarahkan audiens pada ajakan kolaborasi dan kanal kontak yang jelas.",
    visualDesign:
      "Format Instagram Carousel 4:5 (1080 × 1350 px) dengan dominasi warna crimson grid (#7D1416), aksen stiker hijau limau (#A8CE38), bintang biru (#1848A0), dan pill badge Zaly Project di bagian atas.",
    captionOrCopywriting:
      "Slide Copy: \"Knock! Knock! WHO'S THERE???????\" → \"WoW! HELLO! HI THERE I'M IBHRAM\" → \"Let's Build Something Great Together — Contact Me! alghazalyibhrams@gmail.com • @alghazalyibhram_\". [Placeholder: Caption lengkap postingan Instagram dapat ditambahkan di sini saat aset teks final tersedia.]",
    captionIsPlaceholder: true,
  },
};
