import type { Metadata } from "next";
import Link from "next/link";
import { Building2, MapPinned, Inbox, CalendarClock, Users, ArrowRight } from "lucide-react";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/db/client";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/constants/admin-nav";
import { Card, CardBody } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Admin Dashboard | LuxeEstate Africa" };

export default async function AdminDashboardPage() {
  const session = await requireRole("ADMIN");

  const [properties, lands, newEnquiries, upcomingAppointments, agents, customers] = await Promise.all([
    prisma.property.count(),
    prisma.land.count(),
    prisma.enquiry.count({ where: { status: "NEW" } }),
    prisma.appointment.count({ where: { status: { in: ["PENDING", "CONFIRMED"] }, scheduledAt: { gte: new Date() } } }),
    prisma.agent.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } })
  ]);

  const stats = [
    { label: "Properties", value: properties, icon: <Building2 size={20} />, href: "/dashboard/admin/properties" },
    { label: "Land Parcels", value: lands, icon: <MapPinned size={20} />, href: "/dashboard/admin/lands" },
    { label: "New Enquiries", value: newEnquiries, icon: <Inbox size={20} />, href: "/dashboard/admin/enquiries" },
    { label: "Upcoming Appointments", value: upcomingAppointments, icon: <CalendarClock size={20} />, href: "/dashboard/admin/appointments" },
    { label: "Active Agents", value: agents, icon: <Users size={20} />, href: "/dashboard/admin/agents" },
    { label: "Registered Customers", value: customers, icon: <Users size={20} />, href: "/dashboard/admin/customers" }
  ];

  return (
    <DashboardShell
      title="Admin Dashboard"
      navItems={adminNavItems}
      activeHref="/dashboard/admin"
      user={{ name: session.name, email: session.email, role: session.role }}
    >
      <h1 className="text-2xl font-bold text-navy-950">Welcome back, {session.name.split(" ")[0]}</h1>
      <p className="mt-1 text-slate-muted">Here&apos;s what&apos;s happening across the platform today.</p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="transition-shadow hover:shadow-[0_18px_52px_rgba(15,76,129,0.14)]">
              <CardBody className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ice-100 text-brand-600">{stat.icon}</div>
                  <div>
                    <p className="text-2xl font-bold text-navy-950">{stat.value}</p>
                    <p className="text-sm text-slate-muted">{stat.label}</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-slate-muted" />
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </DashboardShell>
  );
}
