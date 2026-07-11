import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { updateEnquiryStatus } from "@/lib/actions/admin/enquiries";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { DataTable, type DataTableColumn } from "@/components/dashboard/DataTable";
import { InlineStatusSelect } from "@/components/dashboard/InlineStatusSelect";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Enquiries | Admin" };

type Row = Awaited<ReturnType<typeof getRows>>[number];

async function getRows() {
  return prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { property: true, land: true, service: true, assignedAgent: { include: { user: true } } }
  });
}

const typeTones: Record<string, "brand" | "success" | "warning" | "neutral"> = {
  GENERAL: "neutral",
  PROPERTY: "brand",
  LAND: "success",
  SERVICE: "warning",
  CAREER: "neutral"
};

export default async function AdminEnquiriesPage() {
  const session = await requireRole("ADMIN");
  const enquiries = await getRows();

  const columns: DataTableColumn<Row>[] = [
    {
      key: "contact",
      header: "Contact",
      render: (row) => (
        <div>
          <p className="font-semibold text-navy-950">{row.name}</p>
          <p className="text-xs text-slate-muted">{row.email}</p>
        </div>
      )
    },
    { key: "type", header: "Type", render: (row) => <Badge tone={typeTones[row.type]}>{row.type}</Badge> },
    {
      key: "subject",
      header: "Subject / Context",
      render: (row) => (
        <div className="max-w-xs">
          <p className="line-clamp-1 font-medium">{row.subject}</p>
          <p className="line-clamp-1 text-xs text-slate-muted">
            {row.property?.title ?? row.land?.title ?? row.service?.title ?? "—"}
          </p>
        </div>
      )
    },
    { key: "agent", header: "Assigned Agent", render: (row) => row.assignedAgent?.user.name ?? "Unassigned" },
    { key: "date", header: "Received", render: (row) => formatDate(row.createdAt) },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <InlineStatusSelect
          value={row.status}
          onChange={updateEnquiryStatus.bind(null, row.id)}
          options={[
            { value: "NEW", label: "New" },
            { value: "IN_PROGRESS", label: "In Progress" },
            { value: "RESOLVED", label: "Resolved" },
            { value: "CLOSED", label: "Closed" }
          ]}
        />
      )
    }
  ];

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/enquiries" user={{ name: session.name, email: session.email, role: session.role }}>
      <h1 className="mb-1 text-2xl font-bold text-navy-950">Enquiries</h1>
      <p className="mb-6 text-sm text-slate-muted">{enquiries.length} total enquiries</p>
      <DataTable columns={columns} rows={enquiries} emptyMessage="No enquiries yet." />
    </DashboardShell>
  );
}
