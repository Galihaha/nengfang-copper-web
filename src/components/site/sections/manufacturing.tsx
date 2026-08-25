import { Cog, Layers, Scaling, ScanLine } from "lucide-react";

import { MANUFACTURING } from "@/lib/content";

const ICONS = [Cog, Layers, Scaling, ScanLine];

export function Manufacturing() {
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Manufacturing muscle
          </h2>
          <p className="mt-3 text-muted-foreground">
            In-house process control from welding to surface treatment.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MANUFACTURING.map((m, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={m.title}
                className="flex flex-col items-start gap-3 rounded-xl border border-border bg-background p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {m.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{m.titleZh}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
