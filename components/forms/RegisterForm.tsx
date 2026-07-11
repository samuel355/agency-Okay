"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { Loader2, UserPlus } from "lucide-react";
import { registerAction, type AuthFormState } from "@/lib/actions/auth";
import { Input, Label, FieldError } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initialState: AuthFormState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} size="lg">
      {pending ? <Loader2 className="animate-spin" size={18} /> : <UserPlus size={18} />}
      {pending ? "Creating account..." : "Create Account"}
    </Button>
  );
}

export function RegisterForm() {
  const [state, formAction] = useActionState(registerAction, initialState);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.error}
        </div>
      ) : null}

      <div>
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" autoComplete="name" placeholder="Kwame Asante" invalid={Boolean(state.fieldErrors?.name)} required />
        <FieldError>{state.fieldErrors?.name?.[0]}</FieldError>
      </div>

      <div>
        <Label htmlFor="email">Email address</Label>
        <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" invalid={Boolean(state.fieldErrors?.email)} required />
        <FieldError>{state.fieldErrors?.email?.[0]}</FieldError>
      </div>

      <div>
        <Label htmlFor="phone">Phone number (optional)</Label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+233 20 000 0000" invalid={Boolean(state.fieldErrors?.phone)} />
        <FieldError>{state.fieldErrors?.phone?.[0]}</FieldError>
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" placeholder="••••••••" invalid={Boolean(state.fieldErrors?.password)} required />
        <FieldError>{state.fieldErrors?.password?.[0]}</FieldError>
        <p className="mt-1.5 text-xs text-slate-muted">At least 8 characters, one uppercase letter, one number.</p>
      </div>

      <div>
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" placeholder="••••••••" invalid={Boolean(state.fieldErrors?.confirmPassword)} required />
        <FieldError>{state.fieldErrors?.confirmPassword?.[0]}</FieldError>
      </div>

      <SubmitButton />

      <p className="text-center text-sm text-slate-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-600 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
