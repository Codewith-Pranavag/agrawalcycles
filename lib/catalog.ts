import type { Product, Category, Badge } from "./types";

const u = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const CATEGORIES: Category[] = [
  {
    slug: "mountain-bikes",
    name: "Mountain Bikes",
    description:
      "Conquer any trail with rugged, high-performance mountain bikes built for control and durability.",
    image: u("1576435728678-68d0fbf94e91"),
    count: 42,
    featured: true,
  },
  {
    slug: "road-bikes",
    name: "Road Bikes",
    description:
      "Lightweight, aerodynamic road bikes engineered for speed on the open road.",
    image: u("1485965120184-e220f721d03e"),
    count: 38,
    featured: true,
  },
  {
    slug: "electric-bikes",
    name: "Electric Bikes",
    description:
      "Ride further with less effort on our premium range of e-bikes and city cruisers.",
    image: u("1571333250630-f0230c320b6d"),
    count: 27,
    featured: true,
  },
  {
    slug: "bicycle-parts",
    name: "Bicycle Parts",
    description:
      "Frames, forks, drivetrains and everything you need to build or upgrade your ride.",
    image: u("1559348349-86f1f65817fe"),
    count: 120,
    featured: true,
  },
  {
    slug: "accessories",
    name: "Accessories",
    description:
      "Lights, locks, bells and gear to complete your cycling setup.",
    image: u("1615486511484-92e172cc4fe0"),
    count: 86,
    featured: true,
  },
  {
    slug: "helmets",
    name: "Helmets",
    description: "Protect every ride with certified, comfortable helmets.",
    image: u("1502744688674-c619d1586c9e"),
    count: 34,
    featured: true,
  },
  {
    slug: "apparel",
    name: "Rider Apparel",
    description: "Jerseys, shorts and gloves designed for performance and comfort.",
    image: u("1517649763962-0c623066013b"),
    count: 58,
  },
  {
    slug: "spare-parts",
    name: "Spare Parts",
    description: "Genuine spare parts to keep your bike running like new.",
    image: u("1622185135505-2d795003994a"),
    count: 95,
  },
];

const IMG_POOL = [
  "1576435728678-68d0fbf94e91",
  "1485965120184-e220f721d03e",
  "1571333250630-f0230c320b6d",
  "1559348349-86f1f65817fe",
  "1615486511484-92e172cc4fe0",
  "1502744688674-c619d1586c9e",
  "1517649763962-0c623066013b",
  "1622185135505-2d795003994a",
  "1532298229144-0ec0c57515c7",
  "1511994298241-608e28f14fde",
  "1471506480208-91b3a4cc78be",
  "1558981285-6f0c94958bb6",
  "1571068316344-75bc76f77890",
  "1541625602330-2277a4c46182",
];

const BRANDS = [
  "Cube",
  "Trek",
  "Giant",
  "Cannondale",
  "Specialized",
  "Shimano",
  "Bell",
  "Merida",
];

const SIZES = ["S", "M", "L", "XL"];
const COLORS = [
  { name: "Matte Black", hex: "#1c1c1c" },
  { name: "Racing Red", hex: "#E22637" },
  { name: "Ocean Blue", hex: "#2563EB" },
  { name: "Forest Green", hex: "#15803D" },
];

type Seed = {
  name: string;
  categorySlug: string;
  price: number;
  oldPrice?: number;
  rating: number;
  badge?: Badge;
  dealDays?: number;
  hasVariants?: boolean;
  onSale?: boolean;
  isNew?: boolean;
};

const SEEDS: Seed[] = [
  { name: "Cube Stereo Hybrid 120 E-Bike", categorySlug: "electric-bikes", price: 2450, rating: 5, hasVariants: true, badge: { type: "new" } },
  { name: "Mondraker Chaser RX Trail Bike", categorySlug: "mountain-bikes", price: 1890, oldPrice: 2100, rating: 4.5, badge: { type: "discount", value: 10 }, hasVariants: true, onSale: true },
  { name: "Trek Domane SL Road Bicycle", categorySlug: "road-bikes", price: 1620, rating: 5, hasVariants: true },
  { name: "Giant Escape 3 Lightweight City Bike", categorySlug: "road-bikes", price: 430, rating: 4.5, hasVariants: true, badge: { type: "pack" } },
  { name: "Cannondale Trail Neo Electric Mountain Bike", categorySlug: "electric-bikes", price: 1020, oldPrice: 1200, rating: 5, badge: { type: "discount", value: 15 }, hasVariants: true, onSale: true },
  { name: "Specialized Rockhopper Comp 29 Hardtail", categorySlug: "mountain-bikes", price: 890, rating: 4, hasVariants: true },
  { name: "New Toronto H20 Hybrid Cycle With Carbon Frame", categorySlug: "road-bikes", price: 520, rating: 5, badge: { type: "new" }, hasVariants: true, isNew: true },
  { name: "Trending Fuji Silhouette 17 Disc Bicycle", categorySlug: "mountain-bikes", price: 610, rating: 4.5, hasVariants: true },
  { name: "BLACK + DECKER Safety Helmet For Outdoor Activities", categorySlug: "helmets", price: 250, rating: 5 },
  { name: "BELL Avenue Led Adult Road Bike Helmet - Matte Pink", categorySlug: "helmets", price: 280, rating: 4.5, badge: { type: "new" }, isNew: true },
  { name: "CALANDIS Bike Short Stem Aluminum Alloy Road", categorySlug: "bicycle-parts", price: 270, rating: 5 },
  { name: "FCC Racing CNC Rear Thru Axle For Mountain Bike", categorySlug: "bicycle-parts", price: 240, rating: 5, badge: { type: "oos" } },
  { name: "SLDMJFSZ Alloy Bicycle Front Fork Air Suspension Fork", categorySlug: "bicycle-parts", price: 321, rating: 5 },
  { name: "Shimano RR Mech RX812 GRX 11 Speed Shadow+ Single 42T", categorySlug: "spare-parts", price: 320, rating: 4 },
  { name: "DJC Bike GXP Chainring Adapter Spider To 104BCD Converter", categorySlug: "spare-parts", price: 352.5, oldPrice: 375, rating: 4.5, badge: { type: "discount", value: 6 }, dealDays: 820, onSale: true },
  { name: "110mm Adjustable Stem Cycling Mountain Bike", categorySlug: "bicycle-parts", price: 195, rating: 5 },
  { name: "Bullseye MonsterWheels 26 Inch Aluminum Bike Wheels", categorySlug: "spare-parts", price: 304, oldPrice: 320, rating: 5, badge: { type: "discount", value: 5 }, dealDays: 870, onSale: true },
  { name: "Narwheel Thru Axle Bicycle Wheel Holder For Vans, Trucks", categorySlug: "accessories", price: 246, rating: 4.5 },
  { name: "MTB Mountain Bike Mech Derailleur In Black Long", categorySlug: "spare-parts", price: 280, rating: 5 },
  { name: "Pro Cycling Jersey Breathable Short Sleeve", categorySlug: "apparel", price: 89, rating: 4.5, hasVariants: true },
  { name: "Padded Cycling Shorts With Gel Insert", categorySlug: "apparel", price: 65, oldPrice: 80, rating: 4, badge: { type: "discount", value: 18 }, hasVariants: true, onSale: true },
  { name: "Waterproof LED Bike Light Set USB Rechargeable", categorySlug: "accessories", price: 42, rating: 5, badge: { type: "new" }, isNew: true },
  { name: "Heavy Duty Anti-Theft Bicycle U-Lock", categorySlug: "accessories", price: 55, rating: 4.5 },
  { name: "Cube Aim Pro Hardtail Mountain Bike", categorySlug: "mountain-bikes", price: 760, rating: 5, hasVariants: true, badge: { type: "new" }, isNew: true },
];

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildProduct(seed: Seed, i: number): Product {
  const cat = CATEGORIES.find((c) => c.slug === seed.categorySlug)!;
  const brand = BRANDS[i % BRANDS.length];
  const images = [
    u(IMG_POOL[i % IMG_POOL.length]),
    u(IMG_POOL[(i + 3) % IMG_POOL.length]),
    u(IMG_POOL[(i + 6) % IMG_POOL.length]),
    u(IMG_POOL[(i + 9) % IMG_POOL.length]),
  ];
  const isBike = ["mountain-bikes", "road-bikes", "electric-bikes"].includes(
    seed.categorySlug
  );
  return {
    id: i + 1,
    slug: slugify(seed.name),
    name: seed.name,
    brand,
    categorySlug: seed.categorySlug,
    category: cat.name,
    price: seed.price,
    oldPrice: seed.oldPrice,
    rating: seed.rating,
    reviewCount: 5 + ((i * 7) % 120),
    image: images[0],
    images,
    badge: seed.badge,
    dealDays: seed.dealDays,
    description:
      "Engineered for performance and built to last, this model blends premium materials with precision components. Whether you are commuting, training or exploring, it delivers a smooth, confident and responsive ride every time.",
    features: [
      "Lightweight yet durable frame construction",
      "Precision-tuned components for a smooth ride",
      "Reliable braking and confident handling",
      "Designed for comfort on long journeys",
    ],
    specs: [
      { label: "Brand", value: brand },
      { label: "Frame Material", value: isBike ? "Aluminium Alloy" : "Alloy" },
      { label: "Wheel Size", value: isBike ? "29 inch" : "—" },
      { label: "Weight", value: isBike ? "11.4 kg" : "420 g" },
      { label: "Warranty", value: "2 Years" },
      { label: "SKU", value: `PW-${1000 + i}` },
    ],
    sizes: seed.hasVariants ? SIZES : undefined,
    colors: seed.hasVariants ? COLORS.slice(0, 3) : undefined,
    wheelSize: isBike ? "29 inch" : undefined,
    stock: seed.badge?.type === "oos" ? 0 : 4 + ((i * 3) % 40),
    sku: `PW-${1000 + i}`,
    tags: [cat.name, brand, isBike ? "Bike" : "Component"],
    isNew: seed.isNew,
    isFeatured: i < 8,
    isBestSeller: seed.rating >= 4.5 && i % 2 === 0,
    onSale: seed.onSale,
  };
}

export const CATALOG: Product[] = SEEDS.map(buildProduct);

// ---- selectors ----
export const getAllProducts = () => CATALOG;
export const getProductBySlug = (slug: string) =>
  CATALOG.find((p) => p.slug === slug);
export const getProductsByCategory = (slug: string) =>
  CATALOG.filter((p) => p.categorySlug === slug);
export const getCategoryBySlug = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);
export const getFeatured = () => CATALOG.filter((p) => p.isFeatured);
export const getNewArrivals = () => CATALOG.filter((p) => p.isNew);
export const getBestSellers = () => CATALOG.filter((p) => p.isBestSeller);
export const getOnSale = () => CATALOG.filter((p) => p.onSale);
export const getRelated = (product: Product, limit = 4) =>
  CATALOG.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, limit);

export const ALL_BRANDS = BRANDS;
