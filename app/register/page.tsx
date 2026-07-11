import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { RegisterForm } from "@/components/forms/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account | LuxeEstate Africa",
  description: "Create a free LuxeEstate Africa account to save favourites, compare listings, and track enquiries."
};

export default function RegisterPage() {
  return (
    <AuthShell title="Create your account" subtitle="Save favourites, compare listings, and track your enquiries in one place.">
      <RegisterForm />
    </AuthShell>
  );
}
