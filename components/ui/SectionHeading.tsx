import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "mb-3 inline-flex w-fit items-center rounded-full bg-ice-100 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-sky-700",
        className
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="font-serif text-3xl font-semibold leading-[1.05] tracking-tight text-navy-950 md:text-4xl lg:text-[42px]">
          {title}
        </h2>
        {description ? <p className="mt-4 text-base leading-relaxed text-slate-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
