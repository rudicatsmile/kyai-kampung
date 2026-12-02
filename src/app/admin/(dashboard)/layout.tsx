import * as React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { getVerifiedAdminSession } from "@/lib/auth-guard";
import { getPublicSiteBranding } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Area Pengelola",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [admin, branding] = await Promise.all([
    getVerifiedAdminSession(),
    getPublicSiteBranding(),
  ]);
  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <AdminShell adminName={admin.name} branding={branding}>
      {children}
    </AdminShell>
  );
}
