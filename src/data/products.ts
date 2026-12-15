// Temporary development prices for UI testing; replace with verified prices before production.
// =====================================
// ASCEND BIOLOGIC PRODUCT DATA
// =====================================

// Helper to generate product variants
export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAt?: number;
  inStock?: boolean;
  stock?: number | null;
  image?: string;
  images?: string[];
  strength?: string;
  size?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category?: string;
  description?: string;
  image?: string;
  badge?: string | null;
  variants: ProductVariant[];
  defaultVariant?: number;
  price?: number;
  compareAt?: number;
  active?: boolean;
  gallery?: string[];
  coa?: string;
  certificates?: ProductCertificate[];
  specifications?: Record<string, string>;
  storage?: string;
  batch?: string;
  lot?: string;
  laboratory?: string;
  method?: string;
}

export interface ProductCertificate {
  id?: string | number;
  lot?: string;
  date?: string;
  purity?: string | number;
  laboratory?: string;
  url?: string;
  href?: string;
}

type VariantInput = [
  dosage: string,
  filename: string,
  price: number,
  compareAt: number,
  alternateImages?: string[],
];

const createVariants = (
  slug: string,
  variants: VariantInput[]
): ProductVariant[] =>
  variants.map(
    ([dosage, filename, price, compareAt, alternateImages = []]) => ({
      id: `${slug}-${dosage.toLowerCase().replace(/\s+/g, "")}`,
      label: dosage,
      price,
      compareAt,
      inStock: true,
      image: `/products/${filename}`,

      ...(alternateImages.length
        ? {
            images: [filename, ...alternateImages].map(
              (name) => `/products/${name}`
            ),
          }
        : {}),
    })
  );

const productData: Product[] = [
  {
    id: "1",
    slug: "acetic-acid",
    name: "Acetic Acid",
    category: "Research Reagents",
    image: "/products/Acetic-Acid-3ml.webp",
    badge: null,
    variants: createVariants("acetic-acid", [
      ["3ml", "Acetic-Acid-3ml.webp", 15, 15],
      ["10ml", "Acetic-Acid-10ml.webp", 25, 25],
    ]),
    defaultVariant: 0,
  },
  {
    id: "2",
    slug: "bpc-157",
    name: "BPC-157",
    category: "Research Peptides",
    image: "/products/BPC-157-10mg.webp",
    badge: null,
    variants: createVariants("bpc-157", [
      ["10mg", "BPC-157-10mg.webp", 45, 45],
    ]),
    defaultVariant: 0,
  },
  {
    id: "3",
    slug: "cjc-1295-no-dac-ipamorelin",
    name: "CJC-1295 (No DAC) + Ipamorelin",
    category: "Peptide Blends",
    image: "/products/CJC-1295-(no-DAC)-+-Ipamorelin-10mg.webp",
    badge: null,
    variants: createVariants("cjc-1295-no-dac-ipamorelin", [
      ["10mg", "CJC-1295-(no-DAC)-+-Ipamorelin-10mg.webp", 65, 65],
    ]),
    defaultVariant: 0,
  },
  {
    id: "4",
    slug: "dsip",
    name: "DSIP",
    category: "Research Peptides",
    image: "/products/DSIP-10mg.webp",
    badge: null,
    variants: createVariants("dsip", [["10mg", "DSIP-10mg.webp", 38, 38]]),
    defaultVariant: 0,
  },
  {
    id: "5",
    slug: "epitalon",
    name: "Epitalon",
    category: "Research Peptides",
    image: "/products/Epitalon-10mg.webp",
    badge: null,
    variants: createVariants("epitalon", [
      ["10mg", "Epitalon-10mg.webp", 42, 42],
    ]),
    defaultVariant: 0,
  },
  {
    id: "6",
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Research Peptides",
    image: "/products/GHK-Cu-50mg.webp",
    badge: null,
    variants: createVariants("ghk-cu", [
      ["50mg", "GHK-Cu-50mg.webp", 55, 55],
      ["100mg", "GHK-Cu-100mg.webp", 95, 95],
    ]),
    defaultVariant: 0,
  },
  {
    id: "7",
    slug: "glow-blend",
    name: "GLOW Blend",
    category: "Peptide Blends",
    image: "/products/GLOW-Blend-70mg.webp",
    badge: null,
    variants: createVariants("glow-blend", [
      ["70mg", "GLOW-Blend-70mg.webp", 85, 85],
    ]),
    defaultVariant: 0,
  },
  {
    id: "8",
    slug: "hcg",
    name: "HCG",
    category: "Research Compounds",
    image: "/products/HCG-10,000-IU.webp",
    badge: null,
    variants: createVariants("hcg", [
      ["10000 IU", "HCG-10,000-IU.webp", 60, 60],
    ]),
    defaultVariant: 0,
  },
  {
    id: "9",
    slug: "klow-blend",
    name: "KLOW Blend",
    category: "Peptide Blends",
    image: "/products/KLOW-Blend-80mg.webp",
    badge: null,
    variants: createVariants("klow-blend", [
      ["80mg", "KLOW-Blend-80mg.webp", 95, 95],
    ]),
    defaultVariant: 0,
  },
  {
    id: "10",
    slug: "kpv",
    name: "KPV",
    category: "Research Peptides",
    image: "/products/KPV-10mg.webp",
    badge: null,
    variants: createVariants("kpv", [["10mg", "KPV-10mg.webp", 38, 38]]),
    defaultVariant: 0,
  },
  {
    id: "11",
    slug: "5-amino-1-mq",
    name: "5-Amino-1-MQ",
    category: "Research Compounds",
    image: "/products/5-Amino-1-MQ-50mg.webp",
    badge: null,
    variants: createVariants("5-amino-1-mq", [
      [
        "50mg",
        "5-Amino-1-MQ-50mg.webp",
        75,
        75,
        ["5-Amino-1-MQ-50mg (2).webp"],
      ],
    ]),
    defaultVariant: 0,
  },
  {
    id: "12",
    slug: "cagrilintide",
    name: "Cagrilintide",
    category: "Research Peptides",
    image: "/products/Cagrilintide-10mg.webp",
    badge: null,
    variants: createVariants("cagrilintide", [
      ["10mg", "Cagrilintide-10mg.webp", 85, 85],
    ]),
    defaultVariant: 0,
  },
  {
    id: "13",
    slug: "ear-3-rt",
    name: "EAR-3-RT",
    category: "Research Peptides",
    image: "/products/EAR-3-RT-10mg.webp",
    badge: null,
    variants: createVariants("ear-3-rt", [
      ["10mg", "EAR-3-RT-10mg.webp", 65, 65],
    ]),
    defaultVariant: 0,
  },
  {
    id: "14",
    slug: "eloralintide",
    name: "Eloralintide",
    category: "Research Peptides",
    image: "/products/Eloralintide-10mg.webp",
    badge: null,
    variants: createVariants("eloralintide", [
      ["10mg", "Eloralintide-10mg.webp", 90, 90],
    ]),
    defaultVariant: 0,
  },
  {
    id: "15",
    slug: "glp-1-sm",
    name: "GLP-1-SM",
    category: "Research Peptides",
    image: "/products/GLP-1-SM-20mg.webp",
    badge: null,
    variants: createVariants("glp-1-sm", [
      ["20mg", "GLP-1-SM-20mg.webp", 100, 100],
    ]),
    defaultVariant: 0,
  },
  {
    id: "16",
    slug: "glp-3-rt",
    name: "GLP-3-RT",
    category: "Research Peptides",
    image: "/products/GLP-3-RT-10mg.webp",
    badge: null,
    variants: createVariants("glp-3-rt", [
      ["10mg", "GLP-3-RT-10mg.webp", 75, 75],
      ["20mg", "GLP-3-RT-20mg.webp", 120, 120],
      ["30mg", "GLP-3-RT-30mg.webp", 160, 160],
    ]),
    defaultVariant: 0,
  },
  {
    id: "17",
    slug: "glutathione",
    name: "Glutathione",
    category: "Research Compounds",
    image: "/products/Glutathione-1500mg.webp",
    badge: null,
    variants: createVariants("glutathione", [
      ["1500mg", "Glutathione-1500mg.webp", 70, 70],
    ]),
    defaultVariant: 0,
  },
  {
    id: "18",
    slug: "igf-1-lr3",
    name: "IGF-1 LR3",
    category: "Research Peptides",
    image: "/products/IGF-1-LR3-1mg.webp",
    badge: null,
    variants: createVariants("igf-1-lr3", [
      ["1mg", "IGF-1-LR3-1mg.webp", 90, 90],
    ]),
    defaultVariant: 0,
  },
  {
    id: "19",
    slug: "kisspeptin-10",
    name: "Kisspeptin-10",
    category: "Research Peptides",
    image: "/products/Kisspeptin-10-10mg.webp",
    badge: null,
    variants: createVariants("kisspeptin-10", [
      ["10mg", "Kisspeptin-10-10mg.webp", 55, 55],
    ]),
    defaultVariant: 0,
  },
  {
    id: "20",
    slug: "ll-37",
    name: "LL-37",
    category: "Research Peptides",
    image: "/products/LL-37-5mg.webp",
    badge: null,
    variants: createVariants("ll-37", [["5mg", "LL-37-5mg.webp", 65, 65]]),
    defaultVariant: 0,
  },
  {
    id: "21",
    slug: "melanotan-i",
    name: "Melanotan I",
    category: "Research Peptides",
    image: "/products/Melanotan-I-10mg.webp",
    badge: null,
    variants: createVariants("melanotan-i", [
      ["10mg", "Melanotan-I-10mg.webp", 55, 55],
    ]),
    defaultVariant: 0,
  },
  {
    id: "22",
    slug: "melanotan-ii",
    name: "Melanotan II",
    category: "Research Peptides",
    image: "/products/Melanotan-II-10mg.webp",
    badge: null,
    variants: createVariants("melanotan-ii", [
      ["10mg", "Melanotan-II-10mg.webp", 55, 55],
    ]),
    defaultVariant: 0,
  },
  {
    id: "23",
    slug: "mots-c",
    name: "MOTS-C",
    category: "Research Peptides",
    image: "/products/MOTS-C-10mg.webp",
    badge: null,
    variants: createVariants("mots-c", [
      ["10mg", "MOTS-C-10mg.webp", 60, 60],
      ["40mg", "MOTS-C-40mg.webp", 140, 140],
    ]),
    defaultVariant: 0,
  },
  {
    id: "24",
    slug: "nad-plus",
    name: "NAD+",
    category: "Research Compounds",
    image: "/products/NAD+-500mg.webp",
    badge: null,
    variants: createVariants("nad-plus", [
      ["500mg", "NAD+-500mg.webp", 75, 75],
      ["1000mg", "NAD+-1000mg.webp", 120, 120],
    ]),
    defaultVariant: 0,
  },
  {
    id: "25",
    slug: "oxytocin-acetate",
    name: "Oxytocin Acetate",
    category: "Research Peptides",
    image: "/products/Oxytocin-Acetate-5mg.webp",
    badge: null,
    variants: createVariants("oxytocin-acetate", [
      ["5mg", "Oxytocin-Acetate-5mg.webp", 55, 55],
    ]),
    defaultVariant: 0,
  },
  {
    id: "26",
    slug: "pt-141",
    name: "PT-141",
    category: "Research Peptides",
    image: "/products/PT-141-10mg.webp",
    badge: null,
    variants: createVariants("pt-141", [["10mg", "PT-141-10mg.webp", 55, 55]]),
    defaultVariant: 0,
  },
  {
    id: "27",
    slug: "reconstitution-solution",
    name: "Reconstitution Solution",
    category: "Research Reagents",
    image: "/products/Reconstitution-Solution-10ml.webp",
    badge: null,
    variants: createVariants("reconstitution-solution", [
      ["10ml", "Reconstitution-Solution-10ml.webp", 18, 18],
      ["30ml", "Reconstitution-Solution-30ml.webp", 30, 30],
    ]),
    defaultVariant: 0,
  },
  {
    id: "28",
    slug: "selank",
    name: "Selank",
    category: "Research Peptides",
    image: "/products/Selank-10mg.webp",
    badge: null,
    variants: createVariants("selank", [["10mg", "Selank-10mg.webp", 45, 45]]),
    defaultVariant: 0,
  },
  {
    id: "29",
    slug: "semax",
    name: "Semax",
    category: "Research Peptides",
    image: "/products/Semax-10mg.webp",
    badge: null,
    variants: createVariants("semax", [["10mg", "Semax-10mg.webp", 45, 45]]),
    defaultVariant: 0,
  },
  {
    id: "30",
    slug: "sermorelin",
    name: "Sermorelin",
    category: "Research Peptides",
    image: "/products/Sermorelin-10mg.webp",
    badge: null,
    variants: createVariants("sermorelin", [
      ["10mg", "Sermorelin-10mg.webp", 60, 60],
    ]),
    defaultVariant: 0,
  },
  {
    id: "31",
    slug: "ss-31",
    name: "SS-31",
    category: "Research Peptides",
    image: "/products/SS-31-10mg.webp",
    badge: null,
    variants: createVariants("ss-31", [["10mg", "SS-31-10mg.webp", 70, 70]]),
    defaultVariant: 0,
  },
  {
    id: "32",
    slug: "tb-500",
    name: "TB-500",
    category: "Research Peptides",
    image: "/products/TB-500-5mg.webp",
    badge: null,
    variants: createVariants("tb-500", [
      ["5mg", "TB-500-5mg.webp", 45, 45],
      ["10mg", "TB-500-10mg.webp", 70, 70],
    ]),
    defaultVariant: 0,
  },
  {
    id: "33",
    slug: "tesamorelin",
    name: "Tesamorelin",
    category: "Research Peptides",
    image: "/products/Tesamorelin-10mg.webp",
    badge: null,
    variants: createVariants("tesamorelin", [
      ["10mg", "Tesamorelin-10mg.webp", 75, 75],
    ]),
    defaultVariant: 0,
  },
  {
    id: "34",
    slug: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    category: "Research Peptides",
    image: "/products/Thymosin-Alpha-1-5mg.webp",
    badge: null,
    variants: createVariants("thymosin-alpha-1", [
      ["5mg", "Thymosin-Alpha-1-5mg.webp", 60, 60],
    ]),
    defaultVariant: 0,
  },
  {
    id: "35",
    slug: "tirzepatide",
    name: "Tirzepatide",
    category: "Research Peptides",
    image: "/products/Tirzepatide-20mg.webp",
    badge: null,
    variants: createVariants("tirzepatide", [
      ["20mg", "Tirzepatide-20mg.webp", 110, 110],
      ["40mg", "Tirzepatide-40mg.webp", 180, 180],
    ]),
    defaultVariant: 0,
  },
  {
    id: "36",
    slug: "wolverine",
    name: "Wolverine",
    category: "Peptide Blends",
    image: "/products/Wolverine-20mg.webp",
    badge: null,
    variants: createVariants("wolverine", [
      ["20mg", "Wolverine-20mg.webp", 95, 95],
    ]),
    defaultVariant: 0,
  },
];

const productOrder = [
  "bpc-157",
  "ghk-cu",
  "klow-blend",
  "glow-blend",
  "epitalon",
  "kpv",
  "dsip",
  "hcg",
  "acetic-acid",
  "cjc-1295-no-dac-ipamorelin",
];

export const products: Product[] = [...productData].sort((a, b) => {
  const aIndex = productOrder.indexOf(a.slug);
  const bIndex = productOrder.indexOf(b.slug);

  return (
    (aIndex === -1 ? Infinity : aIndex) - (bIndex === -1 ? Infinity : bIndex)
  );
});

// =====================================
// PRODUCT HELPERS
// =====================================

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);

export const getFeaturedProducts = () =>
  products.filter((product) => product.badge === "Featured");
