// BreakFit product catalog
// Images served from /public/product_image/ (local, no external URLs)
// FSSAI Licence No. 21526001001336

export interface ProductVariant {
  label:    string
  price:    number
  qty:      number
  sku:      string
  inStock:  boolean
  savings?: string
}

export interface NutritionRow {
  nutrient: string
  per100g:  string
}

export interface BreakFitProduct {
  id:               string
  slug:             string
  name:             string
  tagline:          string
  category:         "muesli" | "protein-beans" | "honey"
  price:            number          // single pack price
  originalPrice:    number
  bundlePrice:      number | null   // 6-pack bundle price
  bundleQty:        number | null
  badge:            string
  images:           string[]        // main gallery images (local /public/ paths)
  adImages:         string[]        // ad banner images
  videoPath:        string | null   // ad video path
  variants:         ProductVariant[]
  benefits:         string[]
  benefitIcons:     (string | null)[]
  freeGift?: {
    label: string
    desc:  string
    image: string
  }
  labReport?: {
    product:     string
    labId:       string
    ulrNo:       string
    testDate?:   string
    testBy?:     string
    reportDate?: string
    labName?:    string
    pdfPath?:    string
    refNo?:      string
  }
  shortDescription: string
  longDescription:  string
  nutritionFacts:   NutritionRow[]
  weight:           number
  weightUnit:       string
  fssaiNo:          string
  origin:           string
  inStock:          boolean
  featured:         boolean
}

export const PRODUCTS: BreakFitProduct[] = [
  // ── 1. Breakfast Muesli ──────────────────────────────────────
  {
    id:            "bf-001",
    slug:          "breakfast-muesli",
    name:          "Breakfast Muesli",
    tagline:       "Handcrafted oats. No added sugar.",
    category:      "muesli",
    price:         70,
    originalPrice: 90,
    bundlePrice:   400,
    bundleQty:     6,
    badge:         "Bestseller",
    images: [
      "/product_image/museli/museli-front.png",   // no background — primary
      "/product_image/museli/museli-back.png",    // no background — hover (back view)
      "/product_image/museli/museli-3.jpeg",
      "/product_image/museli/museli-4.jpeg",
      "/product_image/museli/museli-5.jpeg",
      "/product_image/museli/museli-combo-2.jpeg",
      "/product_image/museli/museli-combo4.jpeg",
      "/product_image/museli/muslei-2.jpeg",
    ],
    adImages: [
      "/product_image/ad-museli.png",
      "/product_image/ad-museli-2.png",
    ],
    videoPath: "/product_image/ad vide0.mp4",
    variants: [
      { label: "1 pack",   price: 70,  qty: 1,  sku: "BF-MSL-1",  inStock: true  },
      { label: "6-pack",   price: 400, qty: 6,  sku: "BF-MSL-6",  inStock: true, savings: "Save ₹20" },
      { label: "12-pack",  price: 780, qty: 12, sku: "BF-MSL-12", inStock: true, savings: "Save ₹60" },
    ],
    benefits: [
      "0g added sugar",
      "Whole rolled oats",
      "Almonds, walnuts & seeds",
      "High in dietary fibre",
      "FREE 8g pure honey sachet in every order",
      "Ready in 3 minutes",
    ],
    freeGift: {
      label: "FREE Honey Sachet",
      desc: "Every Muesli order includes a free 8g pure honey sachet",
      image: "/product_image/museli/honey.jpeg",
    },
    shortDescription: "50g handcrafted muesli. Whole oats, seeds, nuts & dried fruit. Zero added sugar. FREE honey sachet included.",
    longDescription:  "Hand-blended in small batches from rolled oats, sunflower seeds, pumpkin seeds, flaxseeds, almonds, walnuts, and naturally dried fruits. No added sugar, no artificial flavours. 50g per pack. Best eaten with milk, curd, or warm water. FSSAI Lic. 21526001001336.",
    nutritionFacts: [
      { nutrient: "Energy",             per100g: "462.5 kcal" },
      { nutrient: "Protein (N×6.25)",   per100g: "15.51 g"    },
      { nutrient: "Fat",                per100g: "17.52 g"    },
      { nutrient: "Saturated Fat",      per100g: "6.78 g"     },
      { nutrient: "Trans Fat",          per100g: "ND (<0.05g)"},
      { nutrient: "Carbohydrates",      per100g: "60.69 g"    },
      { nutrient: "Total Sugar",        per100g: "17.16 g"    },
      { nutrient: "Added Sugar",        per100g: "0 g"        },
      { nutrient: "Dietary Fibre",      per100g: "8.73 g"     },
      { nutrient: "Sodium",             per100g: "130.4 mg"   },
      { nutrient: "Cholesterol",        per100g: "ND (<2.0mg)"},
    ],
    benefitIcons: [null, null, null, null, null],
    labReport: {
      product:    "Makhana (Mix Muesli)",
      labId:      "VAL/2607/270003",
      ulrNo:      "TC1193926000029231",
      reportDate: "07-08-2026",
      labName:    "Varni Analytical LLP",
      pdfPath:    "/certs/quality-1.pdf",
      refNo:      "VAL/TC/2607270003",
    },
    weight:    50,
    weightUnit: "g",
    fssaiNo:   "21526001001336",
    origin:    "Mumbai, India",
    inStock:   true,
    featured:  true,
  },

  // ── 2. Protein Beans ─────────────────────────────────────────
  {
    id:            "bf-002",
    slug:          "protein-beans",
    name:          "Protein Beans",
    tagline:       "12.66g protein. Zero trans-fat.",
    category:      "protein-beans",
    price:         50,
    originalPrice: 70,
    bundlePrice:   280,
    bundleQty:     6,
    badge:         "High Protein",
    images: [
      "/product_image/protein-beans/proetin-beans-front.png",  // no background — primary
      "/product_image/protein-beans/protein-beans-back.png",   // no background — back/hover
      "/product_image/protein-beans/protein-beans-raw.jpeg",
      "/product_image/protein-beans/protein-beans-raw-1.jpeg",
      "/product_image/protein-beans/protein-beans-combo.jpeg",
      "/product_image/protein-beans/protein-beans-combo2.jpeg",
      "/product_image/protein-beans/protein-beans-stand.jpeg",
    ],
    adImages: [
      "/product_image/ad-protein-beans.png",
      "/product_image/ad-protein-beans-2.png",
      "/product_image/ad-protein-beans-3.png",
    ],
    videoPath: null,
    variants: [
      { label: "1 pack",  price: 50,  qty: 1,  sku: "BF-PBN-1",  inStock: true  },
      { label: "6-pack",  price: 280, qty: 6,  sku: "BF-PBN-6",  inStock: true, savings: "Save ₹20" },
      { label: "12-pack", price: 540, qty: 12, sku: "BF-PBN-12", inStock: true, savings: "Save ₹60" },
    ],
    benefits: [
      "12.66g protein per 30g pack",
      "Black, cream & green beans",
      "Zero trans-fat",
      "High in dietary fibre",
      "No artificial preservatives",
    ],
    shortDescription: "30g pack with 12.66g natural plant protein. Black, cream & green bean blend. Zero trans-fat.",
    longDescription:  "A high-protein blend of black beans, cream beans, and green soybeans. 12.66g of natural protein in every 30g pack. High fibre, zero trans-fat, no artificial preservatives. The clean snack for active people. FSSAI Lic. 21526001001336.",
    nutritionFacts: [
      { nutrient: "Energy",             per100g: "434.6 kcal" },
      { nutrient: "Protein (N×6.25)",   per100g: "42.21 g"    },
      { nutrient: "Fat",                per100g: "14.03 g"    },
      { nutrient: "Saturated Fat",      per100g: "2.85 g"     },
      { nutrient: "Trans Fat",          per100g: "ND (<0.05g)"},
      { nutrient: "Carbohydrates",      per100g: "34.87 g"    },
      { nutrient: "Total Sugar",        per100g: "4.87 g"     },
      { nutrient: "Sugar as Sucrose",   per100g: "ND (<0.5g)" },
      { nutrient: "Dietary Fibre",      per100g: "14.23 g"    },
      { nutrient: "Sodium",             per100g: "310.2 mg"   },
      { nutrient: "Cholesterol",        per100g: "ND (<2.0mg)"},
    ],
    benefitIcons: [null, null, null, null, null],
    labReport: {
      product:    "Edamame (Protein Beans)",
      labId:      "VAL/2607/270004",
      ulrNo:      "TC1193926000029230",
      reportDate: "07-08-2026",
      labName:    "Varni Analytical LLP",
      pdfPath:    "/certs/quality-2.pdf",
      refNo:      "VAL/TC/2607270004",
    },
    weight:    30,
    weightUnit: "g",
    fssaiNo:   "21526001001336",
    origin:    "Mumbai, India",
    inStock:   true,
    featured:  true,
  },

]

export function getProductBySlug(slug: string): BreakFitProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getProductById(id: string): BreakFitProduct | undefined {
  return PRODUCTS.find((p) => p.id === id)
}
