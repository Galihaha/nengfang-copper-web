import { CAPABILITIES } from "@/lib/content";

export function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Engineering capabilities
          </h2>
          <p className="mt-3 text-muted-foreground">
            The numbers behind every connection we ship.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap) => (
            <div key={cap.title} className="bg-background p-6">
              <span className="text-3xl font-bold text-brand">{cap.value}</span>
              <h3 className="mt-2 text-base font-semibold text-foreground">
                {cap.title}
              </h3>
              <p className="text-xs text-muted-foreground">{cap.titleZh}</p>
              <p className="mt-3 text-sm text-muted-foreground">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
