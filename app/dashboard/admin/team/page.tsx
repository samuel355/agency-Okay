import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { deleteTeamMember } from "@/lib/actions/admin/team";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { DataTable, type DataTableColumn } from "@/components/dashboard/DataTable";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Team Members | Admin" };

type Row = Awaited<ReturnType<typeof getRows>>[number];

async function getRows() {
  return prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
}

export default async function AdminTeamPage() {
  const session = await requireRole("ADMIN");
  const members = await getRows();

  const columns: DataTableColumn<Row>[] = [
    {
      key: "name",
      header: "Name",
      render: (row) => (
        <div>
          <Link href={`/dashboard/admin/team/${row.id}`} className="font-semibold text-navy-950 hover:text-brand-600">{row.name}</Link>
          <p className="text-xs text-slate-muted">{row.role}</p>
        </div>
      )
    },
    { key: "department", header: "Department", render: (row) => row.department },
    { key: "leadership", header: "Leadership", render: (row) => (row.isLeadership ? <Badge tone="brand">Leadership</Badge> : <Badge tone="neutral">Specialist</Badge>) },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-3">
          <Link href={`/dashboard/admin/team/${row.id}`} className="text-xs font-semibold text-brand-600 hover:underline">Edit</Link>
          <DeleteButton action={deleteTeamMember.bind(null, row.id)} />
        </div>
      )
    }
  ];

  return (
    <DashboardShell title="Admin Dashboard" navItems={adminNavItems} activeHref="/dashboard/admin/team" user={{ name: session.name, email: session.email, role: session.role }}>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-navy-950">Team Members</h1>
        <ButtonLink href="/dashboard/admin/team/new"><Plus size={16} /> Add Team Member</ButtonLink>
      </div>
      <DataTable columns={columns} rows={members} emptyMessage="No team members yet." />
    </DashboardShell>
  );
}
