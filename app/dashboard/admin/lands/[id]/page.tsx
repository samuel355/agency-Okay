import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { updateLand } from "@/lib/actions/admin/lands";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { LandForm } from "@/components/dashboard/forms/LandForm";

export const metadata: Metadata = { title: "Edit Land Parcel | Admin" };

export default async function EditLandPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireRole("ADMIN");
  const { id } = await params;

  const [land, locations, agents, amenities] = await Promise.all([
    prisma.land.findUnique({ where: { id }, include: { amenities: true, polygonPoints: { orderBy: { sequence: "asc" } } } }),
    prisma.location.findMany({ orderBy: { name: "asc" } }),
    prisma.agent.findMany({ include: { user: true }, orderBy: { createdAt: "asc" } }),
    prisma.amenity.findMany({ orderBy: { category: "asc" } })
  ]);

  if (!land) notFound();

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/lands" user={{ name: session.name, email: session.email, role: session.role }}>
      <h1 className="mb-6 text-2xl font-bold text-navy-950">Edit Land Parcel</h1>
      <LandForm
        action={updateLand.bind(null, land.id)}
        locations={locations}
        agents={agents}
        amenities={amenities}
        defaultValues={{
          title: land.title,
          slug: land.slug,
          description: land.description,
          zoningType: land.zoningType,
          status: land.status,
          documentationStatus: land.documentationStatus,
          price: Number(land.price),
          sizeAcres: land.sizeAcres,
          sizeSqm: land.sizeSqm,
          plotDimensions: land.plotDimensions,
          address: land.address,
          lat: land.lat,
          lng: land.lng,
          nearbyLandmarks: land.nearbyLandmarks,
          isFeatured: land.isFeatured,
          locationId: land.locationId,
          agentId: land.agentId,
          amenityIds: land.amenities.map((a) => a.id),
          polygonPoints: land.polygonPoints.map((p) => `${p.lat}, ${p.lng}`).join("\n")
        }}
      />
    </DashboardShell>
  );
}
