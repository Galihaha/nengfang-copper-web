import { Factory, PackageCheck, Globe } from "lucide-react";

import { WHY } from "@/lib/content";

const ICONS = [Factory, PackageCheck, Globe];

export function Why() {
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Why Nengfang
          </h2>
          <p className="mt-3 text-muted-foreground">
            A direct manufacturing partner, not a trading middleman.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {WHY.map((w, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={w.title}
                className="rounded-xl border border-border bg-background p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {w.title}
                </h3>
                <p className="text-xs text-muted-foreground">{w.titleZh}</p>
                <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
