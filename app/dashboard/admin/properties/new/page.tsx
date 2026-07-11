import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { createProperty } from "@/lib/actions/admin/properties";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { PropertyForm } from "@/components/dashboard/forms/PropertyForm";

export const metadata: Metadata = { title: "Add Property | Admin" };

export default async function NewPropertyPage() {
  const session = await requireRole("ADMIN");
  const [locations, agents, amenities] = await Promise.all([
    prisma.location.findMany({ orderBy: { name: "asc" } }),
    prisma.agent.findMany({ include: { user: true }, orderBy: { createdAt: "asc" } }),
    prisma.amenity.findMany({ orderBy: { category: "asc" } })
  ]);

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/properties" user={{ name: session.name, email: session.email, role: session.role }}>
      <h1 className="mb-6 text-2xl font-bold text-navy-950">Add Property</h1>
      <PropertyForm action={createProperty} locations={locations} agents={agents} amenities={amenities} />
    </DashboardShell>
  );
}
