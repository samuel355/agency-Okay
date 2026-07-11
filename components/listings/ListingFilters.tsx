import { Search } from "lucide-react";
import { Input, Select, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export interface FilterField {
  name: string;
  label: string;
  type: "select";
  options: { value: string; label: string }[];
  defaultValue?: string;
}

export function ListingFilters({
  action,
  q,
  fields,
  minPrice,
  maxPrice
}: {
  action: string;
  q?: string;
  fields: FilterField[];
  minPrice?: string;
  maxPrice?: string;
}) {
  return (
    <form action={action} method="GET" className="rounded-2xl border border-ice-200 bg-white p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Label htmlFor="q">Search</Label>
          <div className="relative">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-muted" />
            <Input id="q" name="q" defaultValue={q} placeholder="Title, address, city..." className="pl-9" />
          </div>
        </div>

        {fields.map((field) => (
          <div key={field.name}>
            <Label htmlFor={field.name}>{field.label}</Label>
            <Select id={field.name} name={field.name} defaultValue={field.defaultValue ?? ""}>
              <option value="">All</option>
              {field.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
        ))}

        <div>
          <Label htmlFor="minPrice">Min Price (GH₵)</Label>
          <Input id="minPrice" name="minPrice" type="number" min={0} defaultValue={minPrice} placeholder="0" />
        </div>
        <div>
          <Label htmlFor="maxPrice">Max Price (GH₵)</Label>
          <Input id="maxPrice" name="maxPrice" type="number" min={0} defaultValue={maxPrice} placeholder="Any" />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button type="submit">Apply Filters</Button>
        <a href={action} className="text-sm font-semibold text-slate-muted hover:text-brand-600">
          Clear all
        </a>
      </div>
    </form>
  );
}
