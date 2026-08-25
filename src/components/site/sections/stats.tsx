import { STATS } from "@/lib/content";

export function Stats() {
  return (
    <section className="border-b border-border bg-background" aria-label="Key specifications">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border sm:grid-cols-3 lg:grid-cols-5">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center px-4 py-8 text-center"
          >
            <span className="text-2xl font-bold text-brand sm:text-3xl">
              {stat.value}
            </span>
            <span className="mt-1 text-sm font-medium text-foreground">
              {stat.label}
            </span>
            <span className="text-xs text-muted-foreground">{stat.sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
