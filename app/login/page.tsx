import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | LuxeEstate Africa",
  description: "Sign in to your LuxeEstate Africa customer, agent, or administrator dashboard."
};

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue to your dashboard.">
      <LoginForm callbackUrl={callbackUrl} />
    </AuthShell>
  );
}
