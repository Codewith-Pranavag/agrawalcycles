"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Search, Loader2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { PageTitle, Table, StatusPill } from "@/components/admin/widgets";
import { ProductFormDrawer } from "@/components/admin/ProductFormDrawer";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { Can, useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { useProducts, useDeleteProduct } from "@/hooks/admin/useProducts";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const { can } = useAdminAuth();
  const [search, setSearch] = useState("");
  const { data: products, isLoading } = useProducts(search);
  const del = useDeleteProduct();

  const [editing, setEditing] = useState<Product | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toDelete, setToDelete] = useState<Product | null>(null);

  const openCreate = () => {
    setEditing(null);
    setDrawerOpen(true);
  };
  const openEdit = (p: Product) => {
    setEditing(p);
    setDrawerOpen(true);
  };

  return (
    <div>
      <PageTitle
        title="Products"
        action={
          <Can permission="products:create">
            <Button size="sm" onClick={openCreate}>
              <Plus className="h-4 w-4" /> Add Product
            </Button>
          </Can>
        }
      />

      <div className="mb-4 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          className="h-10 w-full rounded-md border border-line bg-white pl-10 pr-4 text-sm text-ink outline-none focus:border-brand dark:border-white/10 dark:bg-[#161c22] dark:text-white"
        />
      </div>

      {isLoading ? (
        <div className="grid place-items-center py-20 text-muted">
          <Loader2 className="h-8 w-8 animate-spin text-brand" />
        </div>
      ) : (
        <Table head={["Product", "Category", "Price", "Stock", "Status", "Actions"]}>
          {(products ?? []).map((p) => (
            <tr key={p.id} className="hover:bg-surface dark:hover:bg-white/5">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded bg-surface">
                    <Image src={p.image} alt={p.name} fill sizes="44px" className="object-cover p-0.5" />
                  </div>
                  <span className="line-clamp-1 max-w-[220px] font-medium text-ink dark:text-white">
                    {p.name}
                  </span>
                </div>
              </td>
              <td className="px-5 py-3 text-body dark:text-white/70">{p.category}</td>
              <td className="px-5 py-3 font-medium text-ink dark:text-white">{formatPrice(p.price)}</td>
              <td className="px-5 py-3 text-body dark:text-white/70">{p.stock}</td>
              <td className="px-5 py-3">
                <StatusPill status={p.stock > 0 ? "In Stock" : "Out of Stock"} />
              </td>
              <td className="px-5 py-3">
                <div className="flex gap-2">
                  {can("products:edit") && (
                    <button aria-label="Edit" onClick={() => openEdit(p)} className="text-muted hover:text-brand">
                      <Pencil className="h-4 w-4" />
                    </button>
                  )}
                  {can("products:delete") && (
                    <button aria-label="Delete" onClick={() => setToDelete(p)} className="text-muted hover:text-brand">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
          {products && products.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-12 text-center text-muted">
                No products found.
              </td>
            </tr>
          )}
        </Table>
      )}

      <ProductFormDrawer open={drawerOpen} product={editing} onClose={() => setDrawerOpen(false)} />
      <ConfirmDialog
        open={!!toDelete}
        title="Delete product?"
        message={`"${toDelete?.name}" will be permanently removed. This cannot be undone.`}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) del.mutate(toDelete.id);
          setToDelete(null);
        }}
      />
    </div>
  );
}
