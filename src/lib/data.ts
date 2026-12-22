import type { Category, Product } from "./types";
import { seededRandom } from "./utils";
import { productGallery } from "./images";

export const categories: Category[] = [
  {
    slug: "men",
    name: "Men",
    emoji: "🧥",
    tagline: "Considered staples for the modern man",
    gradient: ["#2b2e29", "#3f4239"],
    subcategories: [
      { slug: "men-tees", name: "T-Shirts", emoji: "👕" },
      { slug: "men-shirts", name: "Shirts", emoji: "👔" },
      { slug: "men-knitwear", name: "Knitwear", emoji: "🧶" },
      { slug: "men-outerwear", name: "Outerwear", emoji: "🧥" },
      { slug: "men-trousers", name: "Trousers", emoji: "👖" },
      { slug: "men-denim", name: "Denim", emoji: "👖" },
    ],
  },
  {
    slug: "women",
    name: "Women",
    emoji: "👗",
    tagline: "Timeless pieces, effortlessly worn",
    gradient: ["#9a8f7c", "#c4a77d"],
    subcategories: [
      { slug: "women-tops", name: "Tops", emoji: "👚" },
      { slug: "women-dresses", name: "Dresses", emoji: "👗" },
      { slug: "women-knitwear", name: "Knitwear", emoji: "🧶" },
      { slug: "women-outerwear", name: "Outerwear", emoji: "🧥" },
      { slug: "women-trousers", name: "Trousers", emoji: "👖" },
      { slug: "women-denim", name: "Denim", emoji: "👖" },
    ],
  },
  {
    slug: "unisex",
    name: "Unisex",
    emoji: "🧢",
    tagline: "One wardrobe, no rules",
    gradient: ["#5f6657", "#737b69"],
    subcategories: [
      { slug: "uni-tees", name: "Everyday Tees", emoji: "👕" },
      { slug: "uni-hoodies", name: "Hoodies & Sweats", emoji: "🥼" },
      { slug: "uni-overshirts", name: "Overshirts", emoji: "👔" },
      { slug: "uni-accessories", name: "Accessories", emoji: "👜" },
    ],
  },
];

// Earthy ARVÉN palette gradients (sit behind photos / small thumbs).
const PALETTES: [string, string][] = [
  ["#2b2e29", "#3f4239"],
  ["#737b69", "#5f6657"],
  ["#a59b88", "#8a8072"],
  ["#c4a77d", "#a98c5f"],
  ["#3f4239", "#737b69"],
  ["#8a8072", "#c4a77d"],
];

// Garments: [fabric/line tag, name, basePrice]
const CATALOG: Record<string, [string, string, number][]> = {
  "men-tees": [
    ["ESSENTIALS", "Organic Cotton Crew Tee", 42],
    ["ESSENTIALS", "Heavyweight Boxy Tee", 48],
    ["PIMA", "Pima Cotton Pocket Tee", 52],
    ["ESSENTIALS", "Long-Sleeve Henley", 58],
  ],
  "men-shirts": [
    ["LINEN", "Relaxed Linen Shirt", 95],
    ["TAILORED", "Tailored Oxford Shirt", 89],
    ["FLANNEL", "Brushed Flannel Overshirt", 110],
    ["POPLIN", "Cotton Poplin Shirt", 85],
  ],
  "men-knitwear": [
    ["MERINO", "Merino Crew Sweater", 139],
    ["LAMBSWOOL", "Lambswool Half-Zip", 159],
    ["COTTON", "Fisherman Cable Knit", 149],
    ["CASHMERE", "Cashmere-Blend Rollneck", 189],
  ],
  "men-outerwear": [
    ["WOOL", "Unstructured Wool Overcoat", 329],
    ["TECH", "Water-Repellent Field Jacket", 239],
    ["SUEDE", "Suede Trucker Jacket", 299],
    ["QUILTED", "Quilted Liner Jacket", 189],
  ],
  "men-trousers": [
    ["TAILORED", "Pleated Wool Trouser", 145],
    ["COTTON", "Everyday Chino", 98],
    ["TECH", "Tapered Travel Pant", 129],
    ["LINEN", "Drawstring Linen Trouser", 109],
  ],
  "men-denim": [
    ["SELVEDGE", "Selvedge Straight Jean", 149],
    ["STRETCH", "Slim Stretch Jean", 119],
    ["RIGID", "Relaxed Rigid Jean", 135],
    ["WASHED", "Tapered Washed Jean", 125],
  ],
  "women-tops": [
    ["SILK", "Silk-Blend Camisole", 89],
    ["ORGANIC", "Organic Cotton Tank", 45],
    ["POPLIN", "Poplin Blouse", 95],
    ["RIB", "Ribbed Long-Sleeve Top", 58],
  ],
  "women-dresses": [
    ["LINEN", "Belted Linen Midi Dress", 149],
    ["KNIT", "Ribbed Knit Column Dress", 129],
    ["SATIN", "Bias-Cut Satin Slip Dress", 169],
    ["POPLIN", "Tiered Poplin Maxi Dress", 159],
  ],
  "women-knitwear": [
    ["MERINO", "Merino Crewneck Sweater", 135],
    ["CASHMERE", "Cashmere Wrap Cardigan", 195],
    ["COTTON", "Relaxed Cotton Knit", 119],
    ["LAMBSWOOL", "Lambswool Polo Sweater", 145],
  ],
  "women-outerwear": [
    ["WOOL", "Longline Wool Coat", 345],
    ["TRENCH", "Belted Cotton Trench", 259],
    ["QUILTED", "Cropped Quilted Jacket", 179],
    ["SUEDE", "Suede Shirt Jacket", 289],
  ],
  "women-trousers": [
    ["TAILORED", "High-Waist Wool Trouser", 149],
    ["WIDE", "Wide-Leg Linen Trouser", 119],
    ["COTTON", "Tapered Cotton Chino", 95],
    ["PONTE", "Ponte Slim Trouser", 105],
  ],
  "women-denim": [
    ["RIGID", "High-Rise Straight Jean", 139],
    ["WASHED", "Wide-Leg Washed Jean", 145],
    ["STRETCH", "Slim Stretch Jean", 115],
    ["CROP", "Cropped Barrel Jean", 129],
  ],
  "uni-tees": [
    ["ESSENTIALS", "Heavyweight Everyday Tee", 48],
    ["PIMA", "Pima Pocket Tee", 52],
    ["ORGANIC", "Organic Cotton Longline Tee", 55],
  ],
  "uni-hoodies": [
    ["LOOPBACK", "Loopback Cotton Hoodie", 119],
    ["FLEECE", "Brushed Fleece Sweatshirt", 98],
    ["HEAVY", "Heavyweight Zip Hoodie", 135],
  ],
  "uni-overshirts": [
    ["CORD", "Corduroy Overshirt", 139],
    ["WOOL", "Wool-Blend Overshirt", 165],
    ["CANVAS", "Cotton Canvas Overshirt", 129],
  ],
  "uni-accessories": [
    ["LEATHER", "Full-Grain Leather Tote", 189],
    ["CANVAS", "Everyday Canvas Holdall", 129],
    ["WOOL", "Ribbed Wool Beanie", 45],
    ["LEATHER", "Woven Leather Belt", 79],
  ],
};

const DESCRIPTIONS = [
  "Cut from responsibly sourced fabric and finished by hand, this piece is built to be worn, washed and loved for years — not seasons.",
  "An understated staple designed in-house to layer effortlessly. Considered proportions, a clean finish, and a fabric that only gets better with age.",
  "Quiet luxury, everyday comfort. We obsessed over the drape, the weight and the stitch so you can simply put it on and feel good.",
  "A timeless silhouette reworked for modern life. Breathable, durable and endlessly versatile — a true wardrobe anchor.",
  "Refined without trying too hard. Premium materials, a relaxed fit, and the kind of detailing you notice but never shout about.",
];

const FEATURE_POOL = [
  "Responsibly sourced fabric",
  "Designed in-house",
  "OEKO-TEX® certified",
  "Free 30-day returns",
  "Reinforced stitching",
  "Machine washable",
  "Carbon-neutral delivery",
  "Ethically manufactured",
];

// ARVÉN colorways
const COLOR_POOL = ["#F1EDE5", "#222522", "#737B69", "#A59B88", "#C4A77D"];
const APPAREL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function FREE_SHIP_THRESHOLD() {
  return 150;
}

function buildProducts(): Product[] {
  const products: Product[] = [];
  const groupCount: Record<string, number> = {};
  for (const cat of categories) {
    for (const sub of cat.subcategories) {
      const list = CATALOG[sub.slug] ?? [];
      list.forEach(([line, name, basePrice], i) => {
        const id = `${sub.slug}-${i + 1}`;
        const rnd = seededRandom(id);
        const hasDeal = rnd() > 0.72; // premium brand: few, subtle reductions
        const discount = hasDeal ? 0.1 + rnd() * 0.25 : 0;
        const oldPrice = hasDeal ? Math.round(basePrice * (1 + discount)) : undefined;
        const price = basePrice;
        const rating = Math.round((4.0 + rnd() * 1.0) * 10) / 10;
        const reviews = Math.floor(20 + rnd() * 2400);

        let badge: Product["badge"] | undefined;
        if (hasDeal) badge = "Deal";
        else if (reviews > 2050) badge = "Bestseller";
        else if (rnd() > 0.86) badge = "New";
        else if (rnd() > 0.92) badge = "Limited";

        const features = [...FEATURE_POOL].sort(() => rnd() - 0.5).slice(0, 4);

        const colorCount = 2 + Math.floor(rnd() * 3);
        const colors = [...COLOR_POOL].sort(() => rnd() - 0.5).slice(0, colorCount);

        const sizes = sub.slug === "uni-accessories" ? ["One Size"] : APPAREL_SIZES;

        const gIdx = groupCount[cat.slug] ?? 0;
        groupCount[cat.slug] = gIdx + 1;
        const gallery = productGallery(id, cat.slug, gIdx, 4);

        products.push({
          id,
          name,
          slug: slugify(name),
          brand: line,
          category: cat.slug,
          subcategory: sub.slug,
          price,
          oldPrice,
          rating,
          reviews,
          emoji: sub.emoji,
          gradient: PALETTES[(i + sub.slug.length) % PALETTES.length],
          image: gallery[0],
          images: gallery,
          description: DESCRIPTIONS[Math.floor(rnd() * DESCRIPTIONS.length)],
          features,
          colors,
          sizes,
          stock: 4 + Math.floor(rnd() * 40),
          badge,
          prime: rnd() > 0.35,
        });
      });
    }
  }
  return products;
}

export const products: Product[] = buildProducts();

export const productById = new Map(products.map((p) => [p.id, p]));

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function productsByCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function productsBySubcategory(cat: string, sub: string) {
  return products.filter((p) => p.category === cat && p.subcategory === sub);
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.includes(q) ||
      p.subcategory.includes(q),
  );
}

export function relatedProducts(product: Product, limit = 6) {
  return products
    .filter((p) => p.subcategory === product.subcategory && p.id !== product.id)
    .concat(
      products.filter((p) => p.category === product.category && p.subcategory !== product.subcategory),
    )
    .slice(0, limit);
}

export const saleProducts = products
  .filter((p) => p.oldPrice)
  .sort((a, b) => (b.oldPrice! - b.price) / b.oldPrice! - (a.oldPrice! - a.price) / a.oldPrice!)
  .slice(0, 12);

export const bestsellers = products
  .filter((p) => p.reviews > 800)
  .sort((a, b) => b.rating * b.reviews - a.rating * a.reviews)
  .slice(0, 12);

export const newArrivals = products
  .filter((p) => p.badge === "New" || p.stock > 30)
  .slice(0, 12);

// Curated collections for the /collections experience.
export type Collection = {
  slug: string;
  name: string;
  blurb: string;
  gradient: [string, string];
  items: Product[];
};

export const collections: Collection[] = [
  {
    slug: "essentials",
    name: "The Essentials",
    blurb: "The everyday core — tees, knitwear and trousers that go with everything.",
    gradient: ["#2b2e29", "#3f4239"],
    items: products.filter((p) => p.brand === "ESSENTIALS" || /tee|chino|crew/i.test(p.name)).slice(0, 10),
  },
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    blurb: "The latest additions to the ARVÉN wardrobe.",
    gradient: ["#737b69", "#5f6657"],
    items: newArrivals,
  },
  {
    slug: "the-olive-edit",
    name: "The Olive Edit",
    blurb: "Our signature olive, across the collection.",
    gradient: ["#5f6657", "#737b69"],
    items: products.filter((p) => p.colors?.includes("#737B69")).slice(0, 10),
  },
  {
    slug: "tailoring",
    name: "Tailoring",
    blurb: "Sharp shirts, trousers and overcoats for considered dressing.",
    gradient: ["#8a8072", "#c4a77d"],
    items: products
      .filter((p) => /shirts|trousers|outerwear|overshirts/.test(p.subcategory))
      .slice(0, 10),
  },
  {
    slug: "knitwear",
    name: "Knitwear Edit",
    blurb: "Merino, lambswool and cashmere-blend layers.",
    gradient: ["#c4a77d", "#a98c5f"],
    items: products.filter((p) => /knitwear/.test(p.subcategory)).slice(0, 10),
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}
