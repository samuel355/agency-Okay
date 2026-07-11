"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Save } from "lucide-react";
import type { AdminFormState } from "@/lib/actions/admin/properties";
import { Input, Textarea, Select, Label, FieldError } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { slugify } from "@/lib/utils";

interface TeamMemberFormProps {
  action: (prevState: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  agents: { id: string; user: { name: string } }[];
  defaultValues?: {
    name: string;
    slug: string;
    role: string;
    department: string;
    bio: string;
    qualifications: string[];
    specializations: string[];
    yearsExperience?: number | null;
    email?: string | null;
    phone?: string | null;
    photoUrl: string;
    linkedinUrl?: string | null;
    twitterUrl?: string | null;
    isLeadership: boolean;
    agentId?: string | null;
  };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" size={17} /> : <Save size={17} />}
      {pending ? "Saving..." : "Save Team Member"}
    </Button>
  );
}

export function TeamMemberForm({ action, agents, defaultValues }: TeamMemberFormProps) {
  const [state, formAction] = useActionState(action, {} as AdminFormState);
  const [slug, setSlug] = useState(defaultValues?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(defaultValues?.slug));

  return (
    <form action={formAction} className="space-y-6 rounded-2xl border border-ice-200 bg-white p-6" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" name="name" defaultValue={defaultValues?.name} onChange={(e) => { if (!slugTouched) setSlug(slugify(e.target.value)); }} invalid={Boolean(state.fieldErrors?.name)} required />
          <FieldError>{state.fieldErrors?.name?.[0]}</FieldError>
        </div>
        <div>
          <Label htmlFor="slug">URL Slug</Label>
          <Input id="slug" name="slug" value={slug} onChange={(e) => { setSlug(e.target.value); setSlugTouched(true); }} invalid={Boolean(state.fieldErrors?.slug)} required />
          <FieldError>{state.fieldErrors?.slug?.[0]}</FieldError>
        </div>
        <div>
          <Label htmlFor="role">Role / Title</Label>
          <Input id="role" name="role" defaultValue={defaultValues?.role} invalid={Boolean(state.fieldErrors?.role)} required />
          <FieldError>{state.fieldErrors?.role?.[0]}</FieldError>
        </div>
        <div>
          <Label htmlFor="department">Department</Label>
          <Input id="department" name="department" defaultValue={defaultValues?.department} invalid={Boolean(state.fieldErrors?.department)} required />
          <FieldError>{state.fieldErrors?.department?.[0]}</FieldError>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="bio">Biography</Label>
          <Textarea id="bio" name="bio" rows={4} defaultValue={defaultValues?.bio} invalid={Boolean(state.fieldErrors?.bio)} required />
          <FieldError>{state.fieldErrors?.bio?.[0]}</FieldError>
        </div>
        <div>
          <Label htmlFor="qualifications">Qualifications (comma-separated)</Label>
          <Input id="qualifications" name="qualifications" defaultValue={defaultValues?.qualifications.join(", ")} />
        </div>
        <div>
          <Label htmlFor="specializations">Specialisations (comma-separated)</Label>
          <Input id="specializations" name="specializations" defaultValue={defaultValues?.specializations.join(", ")} />
        </div>
        <div>
          <Label htmlFor="yearsExperience">Years of Experience</Label>
          <Input id="yearsExperience" name="yearsExperience" type="number" min={0} defaultValue={defaultValues?.yearsExperience ?? ""} />
        </div>
        <div>
          <Label htmlFor="photoUrl">Photo URL</Label>
          <Input id="photoUrl" name="photoUrl" defaultValue={defaultValues?.photoUrl} invalid={Boolean(state.fieldErrors?.photoUrl)} required />
          <FieldError>{state.fieldErrors?.photoUrl?.[0]}</FieldError>
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={defaultValues?.email ?? ""} />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" defaultValue={defaultValues?.phone ?? ""} />
        </div>
        <div>
          <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
          <Input id="linkedinUrl" name="linkedinUrl" defaultValue={defaultValues?.linkedinUrl ?? ""} />
        </div>
        <div>
          <Label htmlFor="twitterUrl">Twitter URL</Label>
          <Input id="twitterUrl" name="twitterUrl" defaultValue={defaultValues?.twitterUrl ?? ""} />
        </div>
        <div>
          <Label htmlFor="agentId">Linked Agent Account</Label>
          <Select id="agentId" name="agentId" defaultValue={defaultValues?.agentId ?? ""}>
            <option value="">None</option>
            {agents.map((agent) => (<option key={agent.id} value={agent.id}>{agent.user.name}</option>))}
          </Select>
        </div>
        <div className="flex items-center gap-2 pt-6">
          <input type="checkbox" id="isLeadership" name="isLeadership" defaultChecked={defaultValues?.isLeadership} className="h-4 w-4 rounded border-ice-200" />
          <Label htmlFor="isLeadership" className="mb-0">Show in Leadership section</Label>
        </div>
      </div>
      <SubmitButton />
    </form>
  );
}
