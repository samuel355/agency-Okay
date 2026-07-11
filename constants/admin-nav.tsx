import {
  LayoutDashboard,
  Building2,
  MapPinned,
  Inbox,
  CalendarClock,
  Users,
  UserCog,
  Briefcase,
  Star,
  Handshake,
  Newspaper,
  HelpCircle,
  GraduationCap,
  Settings
} from "lucide-react";
import type { DashboardNavItem } from "@/components/dashboard/DashboardShell";

export const adminNavItems: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard/admin", icon: <LayoutDashboard size={18} /> },
  { label: "Properties", href: "/dashboard/admin/properties", icon: <Building2 size={18} /> },
  { label: "Land Parcels", href: "/dashboard/admin/lands", icon: <MapPinned size={18} /> },
  { label: "Enquiries", href: "/dashboard/admin/enquiries", icon: <Inbox size={18} /> },
  { label: "Appointments", href: "/dashboard/admin/appointments", icon: <CalendarClock size={18} /> },
  { label: "Agents", href: "/dashboard/admin/agents", icon: <UserCog size={18} /> },
  { label: "Customers", href: "/dashboard/admin/customers", icon: <Users size={18} /> },
  { label: "Team Members", href: "/dashboard/admin/team", icon: <Briefcase size={18} /> },
  { label: "Services", href: "/dashboard/admin/services", icon: <Briefcase size={18} /> },
  { label: "Testimonials", href: "/dashboard/admin/testimonials", icon: <Star size={18} /> },
  { label: "Partners", href: "/dashboard/admin/partners", icon: <Handshake size={18} /> },
  { label: "Articles", href: "/dashboard/admin/articles", icon: <Newspaper size={18} /> },
  { label: "FAQs", href: "/dashboard/admin/faqs", icon: <HelpCircle size={18} /> },
  { label: "Careers", href: "/dashboard/admin/careers", icon: <GraduationCap size={18} /> },
  { label: "Site Settings", href: "/dashboard/admin/settings", icon: <Settings size={18} /> }
];
