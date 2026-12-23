/** Impostazioni generali: modifica qui video, recapiti e modalità demo. */
export const site = {
  name: "Claudia Pauzano",
  role: "Social Media Manager & Content Creator",
  tagline: "Ogni brand ha una storia. Io la trasformo in contenuti.",
  // Compila con il dominio effettivo prima di indicizzare il sito.
  url: "",
  demo: false,
  hero: {
    poster: "/images/claudia-cover.jpeg",
    // Quando hai il video, inseriscilo in public/videos e imposta '/videos/hero.mp4'.
    video: "",
    position: "50% 50%",
    mobilePosition: "50% 50%",
  },
  about: { photo: "/images/claudia2.jpeg" },
  contact: {
    whatsappNumber: "393314145993",
    email: "",
    instagram: "https://www.instagram.com/clah.creates/",
    tiktok: "https://www.tiktok.com/@claudia.pauzy",
  },
  legal: {
    privacyUrl: "",
    cookieUrl: "",
  },
};

export const whatsappUrl = site.contact.whatsappNumber
  ? `https://wa.me/${site.contact.whatsappNumber.replace(/\D/g, "")}`
  : "";
export const emailUrl = site.contact.email
  ? `mailto:${site.contact.email}`
  : "";

export const navLinks = [
  { label: "Video", href: "#portfolio" },
  { label: "Foto", href: "#fotografia" },
  { label: "Servizi", href: "#servizi" },
  { label: "Su di me", href: "#su-di-me" },
  { label: "Contatti", href: "#contatti" },
];
