import type { Metadata } from "next";
import { LayoutDashboard, Heart, Scale, Inbox, CalendarClock } from "lucide-react";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { DashboardShell, type DashboardNavItem } from "@/components/dashboard/DashboardShell";
import { Card, CardBody } from "@/components/ui/Card";

export const metadata: Metadata = { title: "My Dashboard | LuxeEstate Africa" };

const navItems: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard/customer", icon: <LayoutDashboard size={18} /> }
];

export default async function CustomerDashboardPage() {
  const session = await requireRole("ADMIN", "CUSTOMER");

  const [favorites, comparisons, enquiries, appointments] = await Promise.all([
    prisma.favorite.count({ where: { userId: session.sub } }),
    prisma.comparisonItem.count({ where: { userId: session.sub } }),
    prisma.enquiry.count({ where: { userId: session.sub } }),
    prisma.appointment.count({ where: { userId: session.sub, scheduledAt: { gte: new Date() } } })
  ]);

  const stats = [
    { label: "Saved Favourites", value: favorites, icon: <Heart size={20} /> },
    { label: "In Comparison", value: comparisons, icon: <Scale size={20} /> },
    { label: "Enquiries Sent", value: enquiries, icon: <Inbox size={20} /> },
    { label: "Upcoming Appointments", value: appointments, icon: <CalendarClock size={20} /> }
  ];

  return (
    <DashboardShell
      title="My Dashboard"
      navItems={navItems}
      activeHref="/dashboard/customer"
      user={{ name: session.name, email: session.email, role: session.role }}
    >
      <h1 className="text-2xl font-bold text-navy-950">Welcome back, {session.name.split(" ")[0]}</h1>
      <p className="mt-1 text-slate-muted">Track your saved properties, enquiries, and appointments in one place.</p>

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
            Detailed favourites, comparison, enquiry, and appointment management views are coming to this dashboard
            in the next build stage.
          </p>
        </CardBody>
      </Card>
    </DashboardShell>
  );
}
