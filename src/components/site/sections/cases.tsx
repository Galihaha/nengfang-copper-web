import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CASES } from "@/lib/content";

export function Cases() {
  return (
    <section id="cases" className="border-b border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Application cases
          </h2>
          <p className="mt-3 text-muted-foreground">
            Representative product samples built around real manufacturing
            capabilities. Materials, plating and tolerances follow your drawing.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((item) => (
            <article
              key={item.title}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <Badge variant="secondary" className="shrink-0 text-[11px]">
                    {item.spec}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.titleZh}
                </p>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
