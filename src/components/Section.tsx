import type { ReactNode } from "react";
import { Stagger } from "@/components/Stagger";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <Stagger step={110}>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-2)]">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
      </Stagger>
      <div className="mt-12">{children}</div>
    </section>
  );
}
