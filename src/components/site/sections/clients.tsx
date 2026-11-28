import Image from "next/image";

import { CLIENTS } from "@/lib/content";

export function Clients() {
  return (
    <section className="border-b border-border bg-muted/40" aria-label="Trusted by">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by leading electrical-infrastructure manufacturers
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="flex flex-col items-center gap-3 rounded-lg border border-border bg-background p-4 transition-colors hover:border-foreground/30"
              title={`${client.name} · ${client.note}`}
            >
              {/* 白底图版：保证品牌原色在深色模式下同样清晰 */}
              <div className="flex h-16 w-full items-center justify-center rounded-md bg-white px-3">
                <div className="relative h-12 w-full">
                  <Image
                    src={client.logo}
                    alt={`${client.name} ${client.note}`}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="text-center leading-tight">
                <p className="text-sm font-semibold text-foreground">
                  {client.name}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {client.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
