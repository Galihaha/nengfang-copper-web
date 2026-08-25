import { CLIENTS } from "@/lib/content";

export function Clients() {
  return (
    <section className="border-b border-border bg-muted/40" aria-label="Trusted by">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by leading electrical-infrastructure manufacturers
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="flex h-20 flex-col items-center justify-center rounded-lg border border-border bg-background px-3 text-center"
              title={`${client.name} · ${client.note}`}
            >
              <span className="text-sm font-semibold text-foreground">
                {client.name}
              </span>
              <span className="mt-0.5 text-[11px] text-muted-foreground">
                {client.note}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Client logos shown as placeholders — drop transparent SVG/PNG files
          into /public to replace.
        </p>
      </div>
    </section>
  );
}
