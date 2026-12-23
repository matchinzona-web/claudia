import type { ImageAsset } from "@/types";

export interface VideoProject {
  id: string;
  title: string;
  category: string;
  cover: ImageAsset;
  reelUrl: string;
  localVideo?: string;
  demo?: boolean;
}
export interface PhotoProject extends ImageAsset {
  id: string;
  title: string;
  demo?: boolean;
}

/**
 * VIDEO: sostituisci reelUrl con il link pubblico reale (anche quello
 * copiato da Instagram, con parametri di condivisione) e cover.src con
 * una copertina in public/images. Imposta demo: false.
 * I link iniziali sono esclusivamente test del player, non lavori di Claudia.
 */
export const videoProjects: VideoProject[] = [
  {
    id: "food",
    title: "Sapori e dettagli",
    category: "Food & Drink",
    cover: {
      src: "/images/demo-7243881.png",
      alt: "Piatti serviti al ristorante, copertina dimostrativa",
    },
    reelUrl:
      "https://www.instagram.com/reel/DTnX7cmiMhe/?hvrq=eHM5bDZ2cmYzazh5",
    demo: false,
  },
  {
    id: "fashion",
    title: "Storie di stile",
    category: "Fashion & Lifestyle",
    cover: {
      src: "/images/monolite.jpeg",
      alt: "Interno di una boutique, copertina dimostrativa",
    },
    reelUrl:
      "https://www.instagram.com/reel/Dg7OZj4Io8o/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    demo: false,
  },
  {
    id: "business",
    title: "Crescita social",
    category: "Business",
    cover: {
      src: "/images/luca.jpeg",
      alt: "Set video, copertina dimostrativa",
    },
    reelUrl:
      "https://www.instagram.com/reel/DfkBwuROF-N/?hvrq=MWV5MjlmemJhcmdieA==",
    demo: false,
  },
  {
    id: "beauty",
    title: "Rituali di bellezza",
    category: "Beauty",
    cover: {
      src: "/images/demo-5069463.jpg",
      alt: "Trattamento estetico, copertina dimostrativa",
    },
    reelUrl: "https://www.instagram.com/reel/DePlpolSruG/",
    demo: false,
  },
];

/** FOTO: aggiungi i file in public/images e modifica questo elenco. */
export const photoProjects: PhotoProject[] = [
  {
    id: "p1",
    title: "Ritratto creativo",
    src: "/images/demo-10479892.jpg",
    alt: "Fotografa con fotocamera davanti al viso",
    demo: false,
  },
  {
    id: "p2",
    title: "Dettagli di cucina",
    src: "/images/demo-22994309.jpg",
    alt: "Piatti blu e dettagli gastronomici",
    demo: false,
  },
  {
    id: "p3",
    title: "Personal branding",
    src: "/images/demo-15872890.jpg",
    alt: "Ritratto di una professionista con fotocamere",
    demo: false,
  },
  {
    id: "p4",
    title: "Atmosfere",
    src: "/images/demo-36645922.jpg",
    alt: "Fotografa seduta in uno studio luminoso",
    demo: false,
  },
  {
    id: "p5",
    title: "Content creation",
    src: "/images/demo-12432822.jpg",
    alt: "Ripresa di un video beauty da smartphone",
    demo: false,
  },
  {
    id: "p6",
    title: "Behind the scenes",
    src: "/images/demo-8390627.jpg",
    alt: "Videomaker dietro una camera professionale",
    demo: false,
  },
  {
    id: "p7",
    title: "Ritratti",
    src: "/images/demo-39284035.jpg",
    alt: "Donna con una fotocamera analogica",
    demo: false,
  },
  {
    id: "p8",
    title: "Luce e movimento",
    src: "/images/demo-9413650.jpg",
    alt: "Content creator dietro una ring light",
    demo: false,
  },
];
