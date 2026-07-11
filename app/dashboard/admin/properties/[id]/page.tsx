import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { updateProperty } from "@/lib/actions/admin/properties";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { PropertyForm } from "@/components/dashboard/forms/PropertyForm";

export const metadata: Metadata = { title: "Edit Property | Admin" };

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireRole("ADMIN");
  const { id } = await params;

  const [property, locations, agents, amenities] = await Promise.all([
    prisma.property.findUnique({ where: { id }, include: { amenities: true } }),
    prisma.location.findMany({ orderBy: { name: "asc" } }),
    prisma.agent.findMany({ include: { user: true }, orderBy: { createdAt: "asc" } }),
    prisma.amenity.findMany({ orderBy: { category: "asc" } })
  ]);

  if (!property) notFound();

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/properties" user={{ name: session.name, email: session.email, role: session.role }}>
      <h1 className="mb-6 text-2xl font-bold text-navy-950">Edit Property</h1>
      <PropertyForm
        action={updateProperty.bind(null, property.id)}
        locations={locations}
        agents={agents}
        amenities={amenities}
        defaultValues={{
          title: property.title,
          slug: property.slug,
          description: property.description,
          listingType: property.listingType,
          propertyType: property.propertyType,
          status: property.status,
          price: Number(property.price),
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          parkingSpaces: property.parkingSpaces,
          floorAreaSqm: property.floorAreaSqm,
          landSizeSqm: property.landSizeSqm,
          yearBuilt: property.yearBuilt,
          furnishingStatus: property.furnishingStatus,
          floorPlanUrl: property.floorPlanUrl,
          videoUrl: property.videoUrl,
          virtualTourUrl: property.virtualTourUrl,
          address: property.address,
          lat: property.lat,
          lng: property.lng,
          nearbyLandmarks: property.nearbyLandmarks,
          isFeatured: property.isFeatured,
          locationId: property.locationId,
          agentId: property.agentId,
          amenityIds: property.amenities.map((a) => a.id)
        }}
      />
    </DashboardShell>
  );
}
