import type { Metadata } from "next";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { getAdminSession, isAdminConfigured } from "@/lib/admin-auth";
import { readPortfolioBundle } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Admin Dashboard | Syahtri Diva",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const session = await getAdminSession();
  const initialBundle = session ? await readPortfolioBundle() : null;

  return (
    <AdminDashboard
      initialConfigured={configured}
      initialUsername={session?.u ?? null}
      initialBundle={initialBundle}
    />
  );
}
