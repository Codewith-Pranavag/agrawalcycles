// Role-based access control matrix. Shared by API routes and admin UI.

export const ROLES = [
  "super_admin",
  "owner",
  "administrator",
  "manager",
  "sales_manager",
  "inventory_manager",
  "warehouse_manager",
  "finance_manager",
  "marketing_manager",
  "support_executive",
  "customer_support",
  "content_editor",
  "product_manager",
  "delivery_manager",
  "accountant",
  "moderator",
  "viewer",
] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Admin",
  owner: "Owner",
  administrator: "Administrator",
  manager: "Manager",
  sales_manager: "Sales Manager",
  inventory_manager: "Inventory Manager",
  warehouse_manager: "Warehouse Manager",
  finance_manager: "Finance Manager",
  marketing_manager: "Marketing Manager",
  support_executive: "Support Executive",
  customer_support: "Customer Support",
  content_editor: "Content Editor",
  product_manager: "Product Manager",
  delivery_manager: "Delivery Manager",
  accountant: "Accountant",
  moderator: "Moderator",
  viewer: "Viewer",
};

// Fine-grained permissions, namespaced by resource.
export const PERMISSIONS = [
  "dashboard:view",
  "products:view",
  "products:create",
  "products:edit",
  "products:delete",
  "orders:view",
  "orders:edit",
  "orders:refund",
  "customers:view",
  "customers:edit",
  "inventory:view",
  "inventory:edit",
  "coupons:view",
  "coupons:manage",
  "reviews:view",
  "reviews:moderate",
  "analytics:view",
  "content:manage",
  "marketing:manage",
  "reports:view",
  "reports:export",
  "settings:manage",
  "users:manage",
  "system:manage",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

const ALL: Permission[] = [...PERMISSIONS];

// Which permissions each role holds.
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: ALL,
  owner: ALL,
  administrator: ALL.filter((p) => p !== "system:manage"),
  manager: [
    "dashboard:view", "products:view", "products:create", "products:edit",
    "orders:view", "orders:edit", "customers:view", "inventory:view",
    "coupons:view", "coupons:manage", "reviews:view", "reviews:moderate",
    "analytics:view", "reports:view", "reports:export",
  ],
  sales_manager: [
    "dashboard:view", "orders:view", "orders:edit", "orders:refund",
    "customers:view", "coupons:view", "coupons:manage", "analytics:view",
    "reports:view", "reports:export",
  ],
  inventory_manager: [
    "dashboard:view", "products:view", "products:edit", "inventory:view",
    "inventory:edit", "reports:view",
  ],
  warehouse_manager: [
    "dashboard:view", "orders:view", "inventory:view", "inventory:edit",
  ],
  finance_manager: [
    "dashboard:view", "orders:view", "orders:refund", "analytics:view",
    "reports:view", "reports:export",
  ],
  marketing_manager: [
    "dashboard:view", "coupons:view", "coupons:manage", "marketing:manage",
    "content:manage", "analytics:view",
  ],
  support_executive: [
    "dashboard:view", "orders:view", "customers:view", "reviews:view",
  ],
  customer_support: [
    "dashboard:view", "orders:view", "customers:view",
  ],
  content_editor: ["dashboard:view", "content:manage", "reviews:view"],
  product_manager: [
    "dashboard:view", "products:view", "products:create", "products:edit",
    "products:delete", "inventory:view", "reviews:view",
  ],
  delivery_manager: ["dashboard:view", "orders:view", "orders:edit"],
  accountant: ["dashboard:view", "orders:view", "reports:view", "reports:export", "analytics:view"],
  moderator: ["dashboard:view", "reviews:view", "reviews:moderate", "customers:view"],
  viewer: ALL.filter((p) => p.endsWith(":view")),
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function permissionsFor(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}
