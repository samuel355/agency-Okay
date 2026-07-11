"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContactEnquiry, type EnquiryFormState } from "@/lib/actions/enquiry";
import { Input, Textarea, Label, FieldError } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initialState: EnquiryFormState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" size="lg" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
      {pending ? "Sending..." : "Send Message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactEnquiry, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 size={36} className="text-emerald-600" />
        <p className="font-semibold text-emerald-800">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {/* Honeypot field for spam protection — hidden from real users via CSS, not display:none, to defeat basic bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" placeholder="Full name" invalid={Boolean(state.fieldErrors?.name)} required />
          <FieldError>{state.fieldErrors?.name?.[0]}</FieldError>
        </div>
        <div>
          <Label htmlFor="email">Email address</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" invalid={Boolean(state.fieldErrors?.email)} required />
          <FieldError>{state.fieldErrors?.email?.[0]}</FieldError>
        </div>
      </div>

      <div>
        <Label htmlFor="phone">Phone number (optional)</Label>
        <Input id="phone" name="phone" type="tel" placeholder="+233 20 000 0000" invalid={Boolean(state.fieldErrors?.phone)} />
        <FieldError>{state.fieldErrors?.phone?.[0]}</FieldError>
      </div>

      <div>
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" name="subject" placeholder="What can we help you with?" invalid={Boolean(state.fieldErrors?.subject)} required />
        <FieldError>{state.fieldErrors?.subject?.[0]}</FieldError>
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" rows={5} placeholder="Tell us about your goals" invalid={Boolean(state.fieldErrors?.message)} required />
        <FieldError>{state.fieldErrors?.message?.[0]}</FieldError>
      </div>

      {state.status === "error" && !state.fieldErrors ? (
        <p role="alert" className="text-sm font-medium text-red-600">
          Something went wrong. Please try again.
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
