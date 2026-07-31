"use client";

import { createContext, useContext } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Permission, Role } from "@/lib/rbac";

interface AdminUser {
  email: string;
  name: string;
  role: Role;
}

interface AdminAuthValue {
  user: AdminUser | null;
  permissions: Permission[];
  loading: boolean;
  can: (permission: Permission) => boolean;
  logout: () => Promise<void>;
}

const Ctx = createContext<AdminAuthValue | null>(null);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["admin-me"],
    queryFn: async () => {
      const res = await fetch("/api/admin/auth/me");
      if (!res.ok) return { user: null, permissions: [] };
      return res.json() as Promise<{ user: AdminUser; permissions: Permission[] }>;
    },
    staleTime: 5 * 60_000,
  });

  const permissions = data?.permissions ?? [];

  const value: AdminAuthValue = {
    user: data?.user ?? null,
    permissions,
    loading: isLoading,
    can: (permission) => permissions.includes(permission),
    logout: async () => {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      queryClient.clear();
      router.push("/admin/login");
      router.refresh();
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}

/** Render children only if the current admin holds the permission. */
export function Can({
  permission,
  children,
  fallback = null,
}: {
  permission: Permission;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const { can } = useAdminAuth();
  return <>{can(permission) ? children : fallback}</>;
}
