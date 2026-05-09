import type { VaseColor, VaseVariant } from "./components";

export type ColorOption = { id: VaseColor; label: string; swatch: string };

export const COLOR_OPTIONS: ColorOption[] = [
  { id: "terracotta", label: "Argile rouge", swatch: "#b5654a" },
  { id: "ink", label: "Fumée noire", swatch: "#2a2520" },
  { id: "sage", label: "Sauge", swatch: "#9eaf8f" },
  { id: "stone", label: "Grès clair", swatch: "#d9cfc2" },
];

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  edition: string;
  price: number;
  short: string;
  description: string[];
  height: string;
  diameter: string;
  weight: string;
  variant: VaseVariant;
  galleryVariants: VaseVariant[];
  defaultColor: VaseColor;
  featured?: boolean;
  editionTotal: number;
  editionRemaining: number;
  image: string;
  imageAlt: string;
  gallery: string[];
};

const UNSPLASH = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=82&auto=format&fit=crop`;

export const PRODUCTS: Product[] = [
  {
    slug: "vase-no-01",
    name: "Le Vase N°01",
    subtitle: "Le grand",
    edition: "Édition 2026 — Série de 80",
    price: 240,
    short:
      "Vase haut tourné à la main, épaule arrondie et col resserré. Pour une grande tige seule.",
    description: [
      "Vase haut tourné à la main, épaule arrondie et col resserré. Tenue parfaite pour une grande tige unique. Chaque pièce est numérotée et signée au revers.",
      "Cuit au four à bois pendant 36 heures, l'émail prend ses nuances de la cendre déposée pendant la cuisson — aucune pièce n'est strictement identique.",
    ],
    height: "32 cm",
    diameter: "14 cm",
    weight: "1,8 kg",
    variant: "urn",
    galleryVariants: ["urn", "carafe", "boule"],
    defaultColor: "terracotta",
    featured: true,
    editionTotal: 80,
    editionRemaining: 12,
    image: UNSPLASH("1604464543433-149fe779b779"),
    imageAlt: "Vase en céramique tourné à la main, épaule arrondie et col resserré",
    gallery: [
      UNSPLASH("1604464543433-149fe779b779"),
      UNSPLASH("1771627278991-8922851b9435"),
      UNSPLASH("1578500494198-246f612d3b3d"),
    ],
  },
  {
    slug: "vase-no-02",
    name: "Le Vase N°02",
    subtitle: "L'élancé",
    edition: "Édition 2026 — Série de 60",
    price: 280,
    short:
      "Pièce verticale et fine, pour des branches souples : eucalyptus, saule, branche de cerisier.",
    description: [
      "Forme verticale et fine, le N°02 prolonge le geste du N°01 — col long, épaule effacée, base resserrée. Pensé pour une grande branche souple : eucalyptus, saule, cerisier en fleur.",
      "Tournage en deux temps. Recuit à basse température pour fixer la cendre. Numéroté à la main au revers.",
    ],
    height: "42 cm",
    diameter: "12 cm",
    weight: "2,1 kg",
    variant: "lance",
    galleryVariants: ["lance", "carafe", "urn"],
    defaultColor: "ink",
    editionTotal: 60,
    editionRemaining: 4,
    image: UNSPLASH("1773867567771-c971dbab370b"),
    imageAlt: "Vase élancé en céramique sombre, branches d'eucalyptus",
    gallery: [
      UNSPLASH("1773867567771-c971dbab370b"),
      UNSPLASH("1634842790379-e6e05dbe7e09"),
      UNSPLASH("1761123393191-3a8733313ff5"),
    ],
  },
  {
    slug: "coupe-no-01",
    name: "La Coupe N°01",
    subtitle: "Le plat creux",
    edition: "Édition 2026 — Série de 120",
    price: 160,
    short:
      "Une coupe basse et large. Pour fruits, oranges, ou simplement la lumière qui s'y pose.",
    description: [
      "La Coupe N°01 sort d'un même geste — terre tournée, bord laissé brut, intérieur lissé à l'éponge. Sa générosité change selon ce qu'on lui confie : fruits, citrons, ou rien du tout.",
      "Émail mat à l'extérieur, brillant à l'intérieur. Va au lave-vaisselle, supporte le contact alimentaire.",
    ],
    height: "9 cm",
    diameter: "26 cm",
    weight: "1,2 kg",
    variant: "coupe",
    galleryVariants: ["coupe", "boule", "urn"],
    defaultColor: "sage",
    editionTotal: 120,
    editionRemaining: 38,
    image: UNSPLASH("1610701596007-11502861dcfa"),
    imageAlt: "Coupe en céramique basse et large, posée sur une table claire",
    gallery: [
      UNSPLASH("1610701596007-11502861dcfa"),
      UNSPLASH("1587560555570-4d3f84dcee05"),
      UNSPLASH("1761062404254-8e19c9e77d6f"),
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

// Image éditoriale "ultra design" pour le hero — pièce sculpturale moderne
export const HERO_IMAGE = {
  src: UNSPLASH("1771287490580-0d75787b278a", 1600),
  alt: "Pièce sculpturale en céramique, édition Saule",
  caption: "Édition Studio · Pièce N°00",
};
