import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { updateAppointmentStatus } from "@/lib/actions/admin/appointments";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { DataTable, type DataTableColumn } from "@/components/dashboard/DataTable";
import { InlineStatusSelect } from "@/components/dashboard/InlineStatusSelect";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Appointments | Admin" };

type Row = Awaited<ReturnType<typeof getRows>>[number];

async function getRows() {
  return prisma.appointment.findMany({
    orderBy: { scheduledAt: "desc" },
    include: { property: true, land: true, agent: { include: { user: true } } }
  });
}

export default async function AdminAppointmentsPage() {
  const session = await requireRole("ADMIN");
  const appointments = await getRows();

  const columns: DataTableColumn<Row>[] = [
    {
      key: "contact",
      header: "Contact",
      render: (row) => (
        <div>
          <p className="font-semibold text-navy-950">{row.contactName}</p>
          <p className="text-xs text-slate-muted">{row.contactEmail}</p>
        </div>
      )
    },
    { key: "listing", header: "Listing", render: (row) => row.property?.title ?? row.land?.title ?? "—" },
    { key: "agent", header: "Agent", render: (row) => row.agent.user.name },
    { key: "date", header: "Scheduled For", render: (row) => formatDate(row.scheduledAt) },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <InlineStatusSelect
          value={row.status}
          onChange={updateAppointmentStatus.bind(null, row.id)}
          options={[
            { value: "PENDING", label: "Pending" },
            { value: "CONFIRMED", label: "Confirmed" },
            { value: "COMPLETED", label: "Completed" },
            { value: "CANCELLED", label: "Cancelled" }
          ]}
        />
      )
    }
  ];

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/appointments" user={{ name: session.name, email: session.email, role: session.role }}>
      <h1 className="mb-1 text-2xl font-bold text-navy-950">Appointments</h1>
      <p className="mb-6 text-sm text-slate-muted">{appointments.length} total appointments</p>
      <DataTable columns={columns} rows={appointments} emptyMessage="No appointments scheduled yet." />
    </DashboardShell>
  );
}
