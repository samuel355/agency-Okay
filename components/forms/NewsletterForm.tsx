"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Mail, CheckCircle2 } from "lucide-react";
import { subscribeToNewsletter, type NewsletterState } from "@/lib/actions/newsletter";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initialState: NewsletterState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="shrink-0">
      {pending ? <Loader2 className="animate-spin" size={16} /> : <Mail size={16} />}
      Subscribe
    </Button>
  );
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribeToNewsletter, initialState);

  if (state.status === "success") {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-3 text-sm font-medium text-emerald-50">
        <CheckCircle2 size={18} /> {state.message}
      </div>
    );
  }

  return (
    <div>
      <form action={formAction} className="flex flex-col gap-3 sm:flex-row" noValidate>
        <Input
          type="email"
          name="email"
          required
          placeholder="Enter your email address"
          aria-label="Email address"
          className="border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:bg-white/15"
        />
        <SubmitButton />
      </form>
      {state.status === "error" ? (
        <p role="alert" className="mt-2 text-sm font-medium text-red-300">
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
