import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { deleteLand } from "@/lib/actions/admin/lands";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { DataTable, type DataTableColumn } from "@/components/dashboard/DataTable";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { formatGHS } from "@/lib/utils";
import { STATUS_LABELS, STATUS_TONES, ZONING_LABELS } from "@/constants/listings";

export const metadata: Metadata = { title: "Manage Land Parcels | Admin" };

type Row = Awaited<ReturnType<typeof getRows>>[number];

async function getRows() {
  return prisma.land.findMany({
    orderBy: { createdAt: "desc" },
    include: { location: true, agent: { include: { user: true } }, _count: { select: { polygonPoints: true } } }
  });
}

export default async function AdminLandsPage() {
  const session = await requireRole("ADMIN");
  const lands = await getRows();

  const columns: DataTableColumn<Row>[] = [
    {
      key: "title",
      header: "Land Parcel",
      render: (row) => (
        <div>
          <Link href={`/dashboard/admin/lands/${row.id}`} className="font-semibold text-navy-950 hover:text-brand-600">{row.title}</Link>
          <p className="text-xs text-slate-muted">{row.location.name}, {row.location.city}</p>
        </div>
      )
    },
    { key: "zoning", header: "Zoning", render: (row) => ZONING_LABELS[row.zoningType] },
    { key: "price", header: "Price", render: (row) => formatGHS(Number(row.price)) },
    { key: "status", header: "Status", render: (row) => <Badge tone={STATUS_TONES[row.status]}>{STATUS_LABELS[row.status]}</Badge> },
    { key: "boundary", header: "Boundary", render: (row) => (row._count.polygonPoints >= 3 ? <Badge tone="success">{row._count.polygonPoints} points</Badge> : <Badge tone="warning">Not digitised</Badge>) },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-3">
          <Link href={`/dashboard/admin/lands/${row.id}`} className="text-xs font-semibold text-brand-600 hover:underline">Edit</Link>
          <DeleteButton action={deleteLand.bind(null, row.id)} />
        </div>
      )
    }
  ];

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/lands" user={{ name: session.name, email: session.email, role: session.role }}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-950">Land Parcels</h1>
          <p className="mt-1 text-sm text-slate-muted">{lands.length} total parcels</p>
        </div>
        <ButtonLink href="/dashboard/admin/lands/new">
          <Plus size={16} /> Add Land Parcel
        </ButtonLink>
      </div>
      <DataTable columns={columns} rows={lands} emptyMessage="No land parcels yet. Add your first listing." />
    </DashboardShell>
  );
}
