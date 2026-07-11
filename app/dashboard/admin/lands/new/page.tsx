import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { createLand } from "@/lib/actions/admin/lands";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { LandForm } from "@/components/dashboard/forms/LandForm";

export const metadata: Metadata = { title: "Add Land Parcel | Admin" };

export default async function NewLandPage() {
  const session = await requireRole("ADMIN");
  const [locations, agents, amenities] = await Promise.all([
    prisma.location.findMany({ orderBy: { name: "asc" } }),
    prisma.agent.findMany({ include: { user: true }, orderBy: { createdAt: "asc" } }),
    prisma.amenity.findMany({ orderBy: { category: "asc" } })
  ]);

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/lands" user={{ name: session.name, email: session.email, role: session.role }}>
      <h1 className="mb-6 text-2xl font-bold text-navy-950">Add Land Parcel</h1>
      <LandForm action={createLand} locations={locations} agents={agents} amenities={amenities} />
    </DashboardShell>
  );
}
