"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import { CATEGORIES } from "@/lib/catalog";
import { useCreateProduct, useUpdateProduct } from "@/hooks/admin/useProducts";
import type { Product } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  brand: z.string().min(1, "Brand is required"),
  categorySlug: z.string().min(1, "Category is required"),
  price: z.number({ message: "Price is required" }).min(0, "Price must be positive"),
  oldPrice: z.number().optional(),
  stock: z.number({ message: "Stock is required" }).min(0),
  image: z.string().url("Enter a valid image URL"),
  description: z.string().optional(),
  isNew: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});
type FormValues = z.infer<typeof schema>;

const inputCls =
  "w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-ink outline-none focus:border-brand dark:border-white/10 dark:bg-[#0f1418] dark:text-white";

export function ProductFormDrawer({
  open,
  product,
  onClose,
}: {
  open: boolean;
  product: Product | null;
  onClose: () => void;
}) {
  const create = useCreateProduct();
  const update = useUpdateProduct();
  const saving = create.isPending || update.isPending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (open) {
      reset({
        name: product?.name ?? "",
        brand: product?.brand ?? "",
        categorySlug: product?.categorySlug ?? CATEGORIES[0].slug,
        price: product?.price ?? 0,
        oldPrice: product?.oldPrice,
        stock: product?.stock ?? 0,
        image: product?.image ?? "",
        description: product?.description ?? "",
        isNew: product?.isNew ?? false,
        isFeatured: product?.isFeatured ?? false,
      });
    }
  }, [open, product, reset]);

  const onSubmit = async (data: FormValues) => {
    const oldPrice =
      data.oldPrice && !Number.isNaN(data.oldPrice) ? data.oldPrice : undefined;
    const payload: Partial<Product> = { ...data, oldPrice, images: [data.image] };
    if (product) await update.mutateAsync({ id: product.id, data: payload });
    else await create.mutateAsync(payload);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-y-0 right-0 z-[85] flex w-full max-w-md flex-col bg-white dark:bg-[#161c22]"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4 dark:border-white/10">
              <h2 className="font-display text-lg font-bold text-ink dark:text-white">
                {product ? "Edit Product" : "New Product"}
              </h2>
              <button onClick={onClose} aria-label="Close" className="text-muted hover:text-brand">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-1 flex-col overflow-y-auto">
              <div className="flex-1 space-y-4 p-6">
                <Field label="Product Name" error={errors.name?.message}>
                  <input {...register("name")} className={inputCls} />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Brand" error={errors.brand?.message}>
                    <input {...register("brand")} className={inputCls} />
                  </Field>
                  <Field label="Category" error={errors.categorySlug?.message}>
                    <select {...register("categorySlug")} className={inputCls}>
                      {CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>{c.name}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <Field label="Price ($)" error={errors.price?.message}>
                    <input type="number" step="0.01" {...register("price", { valueAsNumber: true })} className={inputCls} />
                  </Field>
                  <Field label="Old Price">
                    <input type="number" step="0.01" {...register("oldPrice", { valueAsNumber: true })} className={inputCls} />
                  </Field>
                  <Field label="Stock" error={errors.stock?.message}>
                    <input type="number" {...register("stock", { valueAsNumber: true })} className={inputCls} />
                  </Field>
                </div>
                <Field label="Image URL" error={errors.image?.message}>
                  <input {...register("image")} className={inputCls} placeholder="https://…" />
                </Field>
                <Field label="Description">
                  <textarea {...register("description")} rows={4} className={`${inputCls} resize-none`} />
                </Field>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 text-sm text-ink dark:text-white/90">
                    <input type="checkbox" {...register("isNew")} className="accent-brand" /> Mark as New
                  </label>
                  <label className="flex items-center gap-2 text-sm text-ink dark:text-white/90">
                    <input type="checkbox" {...register("isFeatured")} className="accent-brand" /> Featured
                  </label>
                </div>
              </div>

              <div className="flex gap-3 border-t border-line p-6 dark:border-white/10">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-md border border-line py-3 text-sm font-medium text-ink hover:bg-surface dark:border-white/10 dark:text-white dark:hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex flex-1 items-center justify-center gap-2 rounded-md bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {product ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink dark:text-white/90">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-brand">{error}</span>}
    </label>
  );
}
