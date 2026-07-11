import type { Metadata } from "next";
import { LayoutDashboard, Building2, MapPinned, Inbox, CalendarClock } from "lucide-react";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { DashboardShell, type DashboardNavItem } from "@/components/dashboard/DashboardShell";
import { Card, CardBody } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = { title: "Agent Dashboard | LuxeEstate Africa" };

const navItems: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard/agent", icon: <LayoutDashboard size={18} /> }
];

export default async function AgentDashboardPage() {
  const session = await requireRole("ADMIN", "AGENT");
  const agent = await prisma.agent.findUnique({ where: { userId: session.sub } });

  if (!agent) {
    return (
      <DashboardShell
        title="Agent Dashboard"
        navItems={navItems}
        activeHref="/dashboard/agent"
        user={{ name: session.name, email: session.email, role: session.role }}
      >
        <EmptyState
          title="No agent profile linked to this account"
          description="This account has agent-level access but no agent profile has been created yet. Contact an administrator."
        />
      </DashboardShell>
    );
  }

  const [properties, lands, leads, appointments] = await Promise.all([
    prisma.property.count({ where: { agentId: agent.id } }),
    prisma.land.count({ where: { agentId: agent.id } }),
    prisma.enquiry.count({ where: { assignedAgentId: agent.id, status: { in: ["NEW", "IN_PROGRESS"] } } }),
    prisma.appointment.count({ where: { agentId: agent.id, scheduledAt: { gte: new Date() } } })
  ]);

  const stats = [
    { label: "Assigned Properties", value: properties, icon: <Building2 size={20} /> },
    { label: "Assigned Land Parcels", value: lands, icon: <MapPinned size={20} /> },
    { label: "Open Leads", value: leads, icon: <Inbox size={20} /> },
    { label: "Upcoming Appointments", value: appointments, icon: <CalendarClock size={20} /> }
  ];

  return (
    <DashboardShell
      title="Agent Dashboard"
      navItems={navItems}
      activeHref="/dashboard/agent"
      user={{ name: session.name, email: session.email, role: session.role }}
    >
      <h1 className="text-2xl font-bold text-navy-950">Welcome back, {session.name.split(" ")[0]}</h1>
      <p className="mt-1 text-slate-muted">{agent.title} — here&apos;s your book of business today.</p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardBody className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ice-100 text-brand-600">{stat.icon}</div>
              <div>
                <p className="text-2xl font-bold text-navy-950">{stat.value}</p>
                <p className="text-sm text-slate-muted">{stat.label}</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <CardBody>
          <p className="text-sm text-slate-muted">
            Listing management, lead detail views, and appointment scheduling tools are coming to this dashboard in
            the next build stage.
          </p>
        </CardBody>
      </Card>
    </DashboardShell>
  );
}
