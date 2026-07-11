"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitCareerApplication, type CareerApplicationFormState } from "@/lib/actions/career";
import { Input, Textarea, Label, FieldError } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initialState: CareerApplicationFormState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" size={17} /> : <Send size={17} />}
      {pending ? "Submitting..." : "Submit Application"}
    </Button>
  );
}

export function CareerApplicationForm({ careerId }: { careerId: string }) {
  const action = submitCareerApplication.bind(null, careerId);
  const [state, formAction] = useActionState(action, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 size={32} className="text-emerald-600" />
        <p className="font-semibold text-emerald-800">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <div>
        <Label htmlFor="applicantName">Full name</Label>
        <Input id="applicantName" name="applicantName" invalid={Boolean(state.fieldErrors?.applicantName)} required />
        <FieldError>{state.fieldErrors?.applicantName?.[0]}</FieldError>
      </div>
      <div>
        <Label htmlFor="email">Email address</Label>
        <Input id="email" name="email" type="email" invalid={Boolean(state.fieldErrors?.email)} required />
        <FieldError>{state.fieldErrors?.email?.[0]}</FieldError>
      </div>
      <div>
        <Label htmlFor="phone">Phone (optional)</Label>
        <Input id="phone" name="phone" type="tel" invalid={Boolean(state.fieldErrors?.phone)} />
        <FieldError>{state.fieldErrors?.phone?.[0]}</FieldError>
      </div>
      <div>
        <Label htmlFor="resumeUrl">Link to CV / resume</Label>
        <Input id="resumeUrl" name="resumeUrl" type="url" placeholder="https://..." invalid={Boolean(state.fieldErrors?.resumeUrl)} required />
        <FieldError>{state.fieldErrors?.resumeUrl?.[0]}</FieldError>
      </div>
      <div>
        <Label htmlFor="coverLetter">Cover letter (optional)</Label>
        <Textarea id="coverLetter" name="coverLetter" rows={4} invalid={Boolean(state.fieldErrors?.coverLetter)} />
        <FieldError>{state.fieldErrors?.coverLetter?.[0]}</FieldError>
      </div>
      {state.status === "error" && state.message ? (
        <p role="alert" className="text-sm font-medium text-red-600">{state.message}</p>
      ) : null}
      <SubmitButton />
    </form>
  );
}
