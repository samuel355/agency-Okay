import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { deleteProperty } from "@/lib/actions/admin/properties";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { DataTable, type DataTableColumn } from "@/components/dashboard/DataTable";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { formatGHS } from "@/lib/utils";
import { STATUS_LABELS, STATUS_TONES, PROPERTY_TYPE_LABELS } from "@/constants/listings";

export const metadata: Metadata = { title: "Manage Properties | Admin" };

type Row = Awaited<ReturnType<typeof getRows>>[number];

async function getRows() {
  return prisma.property.findMany({
    orderBy: { createdAt: "desc" },
    include: { location: true, agent: { include: { user: true } } }
  });
}

export default async function AdminPropertiesPage() {
  const session = await requireRole("ADMIN");
  const properties = await getRows();

  const columns: DataTableColumn<Row>[] = [
    {
      key: "title",
      header: "Property",
      render: (row) => (
        <div>
          <Link href={`/dashboard/admin/properties/${row.id}`} className="font-semibold text-navy-950 hover:text-brand-600">
            {row.title}
          </Link>
          <p className="text-xs text-slate-muted">{row.location.name}, {row.location.city}</p>
        </div>
      )
    },
    { key: "type", header: "Type", render: (row) => PROPERTY_TYPE_LABELS[row.propertyType] },
    { key: "price", header: "Price", render: (row) => formatGHS(Number(row.price)) },
    { key: "status", header: "Status", render: (row) => <Badge tone={STATUS_TONES[row.status]}>{STATUS_LABELS[row.status]}</Badge> },
    { key: "agent", header: "Agent", render: (row) => row.agent?.user.name ?? "Unassigned" },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-3">
          <Link href={`/dashboard/admin/properties/${row.id}`} className="text-xs font-semibold text-brand-600 hover:underline">
            Edit
          </Link>
          <DeleteButton action={deleteProperty.bind(null, row.id)} />
        </div>
      )
    }
  ];

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/properties" user={{ name: session.name, email: session.email, role: session.role }}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-950">Properties</h1>
          <p className="mt-1 text-sm text-slate-muted">{properties.length} total listings</p>
        </div>
        <ButtonLink href="/dashboard/admin/properties/new">
          <Plus size={16} /> Add Property
        </ButtonLink>
      </div>
      <DataTable columns={columns} rows={properties} emptyMessage="No properties yet. Add your first listing." />
    </DashboardShell>
  );
}
