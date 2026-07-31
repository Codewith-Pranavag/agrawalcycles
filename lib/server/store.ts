// In-memory data store seeded from the catalog, with best-effort disk
// persistence. Structured as a service layer so it can later be swapped for
// Prisma/PostgreSQL without changing the API route handlers.
import fs from "fs";
import path from "path";
import { CATALOG, CATEGORIES } from "@/lib/catalog";
import { COUPONS } from "@/lib/pricing";
import type { Product, Category } from "@/lib/types";

export interface AdminOrder {
  id: string;
  customer: string;
  email: string;
  date: string;
  items: number;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled" | "Refunded";
  payment: string;
}

export interface AdminCustomer {
  id: number;
  name: string;
  email: string;
  orders: number;
  spent: number;
  status: "Active" | "Inactive" | "Blocked";
  joined: string;
}

export interface ActivityEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  at: string;
}

interface DB {
  products: Product[];
  categories: Category[];
  orders: AdminOrder[];
  customers: AdminCustomer[];
  coupons: typeof COUPONS;
  activity: ActivityEntry[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "admin-db.json");

function seed(): DB {
  const names = [
    "Leslie Alexander", "Michael Foster", "Dianne Russell", "Guy Hawkins",
    "Elizabeth Bailey", "Cameron Williamson", "Brooklyn Simmons", "Jane Cooper",
  ];
  const statuses: AdminOrder["status"][] = ["Processing", "Shipped", "Delivered", "Cancelled"];
  const orders: AdminOrder[] = Array.from({ length: 24 }, (_, i) => ({
    id: `PW${100500 - i}`,
    customer: names[i % names.length],
    email: names[i % names.length].toLowerCase().replace(/\s/g, ".") + "@example.com",
    date: `2025-08-${String(24 - (i % 24)).padStart(2, "0")}`,
    items: 1 + (i % 4),
    total: 195 + ((i * 137) % 2300),
    status: statuses[i % statuses.length],
    payment: ["Card", "UPI", "COD", "Wallet"][i % 4],
  }));
  const customers: AdminCustomer[] = names.map((name, i) => ({
    id: i + 1,
    name,
    email: name.toLowerCase().replace(/\s/g, ".") + "@example.com",
    orders: 2 + ((i * 3) % 15),
    spent: 340 + ((i * 517) % 6000),
    status: i % 5 === 0 ? "Inactive" : "Active",
    joined: `2024-0${(i % 9) + 1}-15`,
  }));
  return {
    products: CATALOG.map((p) => ({ ...p })),
    categories: CATEGORIES.map((c) => ({ ...c })),
    orders,
    customers,
    coupons: [...COUPONS],
    activity: [
      { id: "a1", actor: "System", action: "seeded", target: "database", at: new Date(0).toISOString() },
    ],
  };
}

function load(): DB {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8")) as DB;
    }
  } catch {
    /* fall through to seed */
  }
  return seed();
}

// Persist across dev HMR reloads via globalThis.
const g = globalThis as unknown as { __pathwayDB?: DB };
if (!g.__pathwayDB) g.__pathwayDB = load();
const db = g.__pathwayDB;

function persist() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
  } catch {
    /* best-effort only */
  }
}

function log(actor: string, action: string, target: string) {
  db.activity.unshift({
    id: Math.random().toString(36).slice(2),
    actor,
    action,
    target,
    at: new Date().toISOString(),
  });
  db.activity = db.activity.slice(0, 100);
}

// ---- Products ----
export const productsRepo = {
  list(query?: { search?: string; category?: string }) {
    let list = db.products;
    if (query?.search) {
      const q = query.search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    if (query?.category) list = list.filter((p) => p.categorySlug === query.category);
    return list;
  },
  get(id: number) {
    return db.products.find((p) => p.id === id) ?? null;
  },
  create(data: Partial<Product>, actor = "Admin"): Product {
    const id = Math.max(0, ...db.products.map((p) => p.id)) + 1;
    const product: Product = {
      id,
      slug: (data.name ?? "product").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      name: data.name ?? "Untitled Product",
      brand: data.brand ?? "Agrawal Cycles",
      categorySlug: data.categorySlug ?? "accessories",
      category: db.categories.find((c) => c.slug === (data.categorySlug ?? "accessories"))?.name ?? "Accessories",
      price: data.price ?? 0,
      oldPrice: data.oldPrice,
      rating: data.rating ?? 0,
      reviewCount: 0,
      image: data.image ?? db.products[0]?.image ?? "",
      images: data.images ?? [data.image ?? db.products[0]?.image ?? ""],
      description: data.description ?? "",
      features: data.features ?? [],
      specs: data.specs ?? [],
      sizes: data.sizes,
      colors: data.colors,
      stock: data.stock ?? 0,
      sku: data.sku ?? `PW-${1000 + id}`,
      tags: data.tags ?? [],
      isNew: data.isNew,
      isFeatured: data.isFeatured,
      onSale: !!data.oldPrice,
    };
    db.products.unshift(product);
    log(actor, "created product", product.name);
    persist();
    return product;
  },
  update(id: number, data: Partial<Product>, actor = "Admin"): Product | null {
    const p = db.products.find((x) => x.id === id);
    if (!p) return null;
    Object.assign(p, data);
    if (data.categorySlug) {
      p.category = db.categories.find((c) => c.slug === data.categorySlug)?.name ?? p.category;
    }
    p.onSale = !!p.oldPrice && p.oldPrice > p.price;
    log(actor, "updated product", p.name);
    persist();
    return p;
  },
  remove(id: number, actor = "Admin"): boolean {
    const idx = db.products.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    const [removed] = db.products.splice(idx, 1);
    log(actor, "deleted product", removed.name);
    persist();
    return true;
  },
};

// ---- Orders / Customers / Coupons / Activity ----
export const ordersRepo = {
  list: () => db.orders,
  get: (id: string) => db.orders.find((o) => o.id === id) ?? null,
  update(id: string, status: AdminOrder["status"], actor = "Admin") {
    const o = db.orders.find((x) => x.id === id);
    if (!o) return null;
    o.status = status;
    log(actor, `set order ${status.toLowerCase()}`, o.id);
    persist();
    return o;
  },
};

export const customersRepo = { list: () => db.customers };
export const couponsRepo = { list: () => db.coupons };
export const activityRepo = { list: () => db.activity };

// ---- Aggregate stats for the dashboard ----
export function getStats() {
  const revenue = db.orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((n, o) => n + o.total, 0);
  return {
    revenue,
    orders: db.orders.length,
    customers: db.customers.length,
    products: db.products.length,
    pending: db.orders.filter((o) => o.status === "Processing").length,
    cancelled: db.orders.filter((o) => o.status === "Cancelled").length,
    lowStock: db.products.filter((p) => p.stock > 0 && p.stock < 8).length,
    outOfStock: db.products.filter((p) => p.stock === 0).length,
    recentOrders: db.orders.slice(0, 6),
  };
}
