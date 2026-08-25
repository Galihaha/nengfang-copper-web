import { ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { QUALITY } from "@/lib/content";

export function Quality() {
  return (
    <section id="quality" className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-brand">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wide">
                Quality control
              </span>
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
              Certified, and checked 100%
            </h2>
            <p className="mt-3 text-muted-foreground">
              Every part is inspected against its drawing before it ships — no
              sampling exceptions on critical connections.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge variant="outline" className="text-sm">
                {QUALITY.standard}
              </Badge>
              <Badge variant="outline" className="text-sm">
                {QUALITY.inspection}
              </Badge>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {QUALITY.checks.map((check) => (
              <li
                key={check}
                className="rounded-lg border border-border bg-muted/40 p-4 text-sm font-medium text-foreground"
              >
                {check}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
