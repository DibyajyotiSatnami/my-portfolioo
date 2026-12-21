/**
 * Single source of truth for everything written on the site.
 * Edit this file to change copy, projects, services and contact details.
 */

export const site = {
  name: "Dibyajyoti",
  initials: "DS",
  role: "Web Developer & Digital Marketer",
  tagline: "I build digital experiences.",
  description:
    "Dibyajyoti designs and builds fast, cinematic websites and grows them with Google Maps SEO, Meta Ads and performance marketing.",
  /** Public URL of the deployed site — used for canonical + Open Graph tags. */
  url: "https://dibyajyotisatnami.github.io/my-portfolioo/",
  /**
   * WhatsApp number in international format, digits only (e.g. "919876543210").
   * While this is empty the CTA opens WhatsApp without a pre-selected chat.
   */
  whatsappNumber: "",
  whatsappMessage: "Hi Dibyajyoti, I'd like to talk about a project.",
  /** Optional: { label: "Instagram", href: "https://…" } */
  socials: [] as { label: string; href: string }[],
  copyrightYear: "2026",
};

export const whatsappHref = () => {
  const text = encodeURIComponent(site.whatsappMessage);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const roles = [
  "Website Development",
  "Google Maps SEO",
  "Digital Marketing",
  "Meta Ads",
  "Performance Marketing",
] as const;

export type Project = {
  title: string;
  kind: string;
  services: string[];
  year: string;
  /** Live website — opened in a new tab when the project is clicked. */
  url: string;
  /**
   * Optional screenshot in /public (e.g. "/work/project.jpg"). A tall,
   * full-page capture works best: it pans on hover. Without one, a
   * generated preview in `palette` colours is shown instead.
   */
  image?: string;
  palette: [string, string, string];
};

/**
 * Live client websites, newest first. Each one is published on GitHub Pages
 * from its repository on github.com/DibyajyotiSatnami.
 */
export const projects: Project[] = [
  {
    title: "Sharva Sadi",
    kind: "Traditional saree & mekhela store",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Sharva-Sadi/",
    palette: ["#e0457b", "#ffc46b", "#1d0a12"],
  },
  {
    title: "Tatxaj by Anamika",
    kind: "Handwoven Assamese silk label",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Tatxaj/",
    palette: ["#d4a24c", "#8a1c2b", "#170b07"],
  },
  {
    title: "Reiki Technique",
    kind: "Reiki workshops & healing, Jorhat",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/reiki/",
    palette: ["#9b7bff", "#5fe3c0", "#0d0a1f"],
  },
  {
    title: "Hastakala Shatikaa",
    kind: "Handcrafted occasion wear",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/hastakala-shatikaa/",
    palette: ["#ff7a45", "#ffd36b", "#1a0c06"],
  },
  {
    title: "Assam Silk House",
    kind: "Pure handloom silk store",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Assam-Silk-House/",
    palette: ["#e8b04a", "#b8323f", "#160a06"],
  },
  {
    title: "The Traveller's Club",
    kind: "Luxury homestay, Guwahati",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/The-Travellers-club/",
    palette: ["#3fb6a8", "#f3c77b", "#071614"],
  },
  {
    title: "AADOR by Nirmali Das",
    kind: "Mekhela sador & handloom sarees",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/AADORI/",
    palette: ["#c2417a", "#f2b6c9", "#1a0711"],
  },
  {
    title: "Rangkine",
    kind: "Northeast homemade pickles brand",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Rangkine/",
    palette: ["#ff4d1f", "#ffae1a", "#1a0b06"],
  },
  {
    title: "Ghoror Saul",
    kind: "Indigenous Assamese rice brand",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Ghororsaul/",
    palette: ["#c8ff3d", "#e7c873", "#0d1406"],
  },
  {
    title: "A.R Products",
    kind: "Pure Assam tea from local gardens",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/AR-Products/",
    palette: ["#2fbf71", "#d9a441", "#06140d"],
  },
  {
    title: "Chatori Pickle",
    kind: "Homemade achar, Guwahati",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/chatori/",
    palette: ["#ff3d3d", "#ffb02e", "#1a0606"],
  },
  {
    title: "Axom Heritage Tea",
    kind: "Premium Assam tea brand",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Assam-Heritage-Tea/",
    palette: ["#19c37d", "#c9a35a", "#05140c"],
  },
  {
    title: "BD Eventours",
    kind: "Travel & event management, Guwahati",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/bdeventours/",
    palette: ["#22d3ee", "#6d4bff", "#060c1f"],
  },
  {
    title: "Tejas Civil Associates",
    kind: "Real estate & construction, Nagaon",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Tejascivilassociates/",
    palette: ["#f5b82e", "#8a9bb0", "#0b0d12"],
  },
  {
    title: "32 Dental Care",
    kind: "Dental clinic, Guwahati",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Dental-Care/",
    palette: ["#3aa0ff", "#7ff0d8", "#06111f"],
  },
  {
    title: "ND Attire",
    kind: "Hand-painted mekhela sador & bridal dupattas",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/ND-Attire-Demo-Website/",
    palette: ["#ff5fa2", "#ffb86b", "#1c0812"],
  },
  {
    title: "Khao Moo",
    kind: "Ethnic food hub restaurant",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Khao-Moo/",
    palette: ["#ff6a2b", "#ffd23f", "#1a0905"],
  },
  {
    title: "Smartkid Abacus",
    kind: "Abacus centre, Boragaon",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Smartkid-Abacus/",
    palette: ["#ffcf33", "#3aa0ff", "#0b0f1f"],
  },
  {
    title: "SIP Abacus Khanamukh",
    kind: "Abacus & mental maths classes",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/SIP-Abacus-khanamukh/",
    palette: ["#ff4f8b", "#4fc3ff", "#140a1c"],
  },
  {
    title: "SIP Abacus Lakhra",
    kind: "Abacus & mental maths classes",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/SIP-Abacus/",
    palette: ["#7c5cff", "#ffcf33", "#0c0920"],
  },
  {
    title: "The Cotswold Cottage Company",
    kind: "Luxury holiday cottages, UK",
    services: ["Website Development", "Digital Marketing"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/The-Cotswold-Cottage/",
    palette: ["#a3c46c", "#e8d9b0", "#0d1208"],
  },
  {
    title: "Shangri-La Ville",
    kind: "Boutique homestay, Kahilipara",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Shangri_La_Ville/",
    palette: ["#5fd0a0", "#f0a35e", "#07130e"],
  },
  {
    title: "Saavi Stay",
    kind: "Premium homestay",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/Saavi-Stay/",
    palette: ["#e3b55b", "#6d4bff", "#100c1a"],
  },
  {
    title: "Brilliant Homestay",
    kind: "Boutique homestay, Guwahati",
    services: ["Website Development", "Google Maps SEO"],
    year: "2026",
    url: "https://dibyajyotisatnami.github.io/website/",
    palette: ["#4bd4ff", "#ffd36b", "#06121a"],
  },
];

export type ServiceId = "web" | "maps" | "marketing" | "meta" | "performance";

export const services: {
  id: ServiceId;
  title: string;
  summary: string;
  points: string[];
}[] = [
  {
    id: "web",
    title: "Website Development",
    summary:
      "Fast, cinematic websites engineered to convert — designed, built and launched end to end.",
    points: ["Business websites", "Landing pages", "E-commerce", "Speed & Core Web Vitals"],
  },
  {
    id: "maps",
    title: "Google Maps SEO",
    summary:
      "Put your business on the map — literally. Profile optimisation that earns a place in the local pack.",
    points: ["Business Profile setup", "Local keywords", "Review strategy", "Citations"],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    summary:
      "One connected strategy across search, social and content, so every channel pushes in the same direction.",
    points: ["Strategy", "Content", "Social media", "Email"],
  },
  {
    id: "meta",
    title: "Meta Ads",
    summary:
      "Facebook and Instagram campaigns with sharp creative and precise audience targeting.",
    points: ["Campaign setup", "Audience targeting", "Creative testing", "Retargeting"],
  },
  {
    id: "performance",
    title: "Performance Marketing",
    summary:
      "Every click tracked. Data-driven campaigns optimised for leads, sales and return on ad spend.",
    points: ["Conversion tracking", "Funnel optimisation", "A/B testing", "Reporting"],
  },
];
