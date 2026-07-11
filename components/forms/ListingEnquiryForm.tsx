"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitListingEnquiry, type EnquiryFormState } from "@/lib/actions/enquiry";
import { Input, Textarea, Label, FieldError } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initialState: EnquiryFormState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" size={17} /> : <Send size={17} />}
      {pending ? "Sending..." : "Send Enquiry"}
    </Button>
  );
}

export function ListingEnquiryForm({
  propertyId,
  landId,
  agentId,
  defaultSubject
}: {
  propertyId?: string;
  landId?: string;
  agentId?: string | null;
  defaultSubject: string;
}) {
  const action = submitListingEnquiry.bind(null, { propertyId, landId, agentId });
  const [state, formAction] = useActionState(action, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 size={28} className="text-emerald-600" />
        <p className="text-sm font-semibold text-emerald-800">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <div>
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" invalid={Boolean(state.fieldErrors?.name)} required />
        <FieldError>{state.fieldErrors?.name?.[0]}</FieldError>
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" invalid={Boolean(state.fieldErrors?.email)} required />
        <FieldError>{state.fieldErrors?.email?.[0]}</FieldError>
      </div>
      <div>
        <Label htmlFor="phone">Phone (optional)</Label>
        <Input id="phone" name="phone" type="tel" invalid={Boolean(state.fieldErrors?.phone)} />
        <FieldError>{state.fieldErrors?.phone?.[0]}</FieldError>
      </div>
      <input type="hidden" name="subject" value={defaultSubject} />
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" rows={4} defaultValue={defaultSubject} invalid={Boolean(state.fieldErrors?.message)} required />
        <FieldError>{state.fieldErrors?.message?.[0]}</FieldError>
      </div>
      <SubmitButton />
    </form>
  );
}
