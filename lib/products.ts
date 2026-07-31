// Backwards-compatible re-exports. The canonical catalog now lives in ./catalog.
export type { Product, Badge } from "./types";
import { CATALOG, getFeatured, getProductsByCategory } from "./catalog";

/** Featured products grid used on the home page (2-row carousel). */
export const PRODUCTS = CATALOG.slice(0, 16);

/** "Shop Bicycle Parts" single-row carousel. */
export const PARTS = [
  ...getProductsByCategory("bicycle-parts"),
  ...getProductsByCategory("spare-parts"),
  ...getProductsByCategory("accessories"),
].slice(0, 8);

export { getFeatured };
