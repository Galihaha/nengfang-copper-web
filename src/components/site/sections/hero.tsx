import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HeroShowcase } from "@/components/site/sections/hero-showcase";
import { SITE } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-brand-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="min-w-0 max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-background px-3 py-1 text-xs font-medium text-brand">
              {SITE.yearsInBusiness}+ years · OEM / ODM · Export
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-5xl xl:text-6xl">
              {SITE.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Powering the world&apos;s leading electrical infrastructure —
              copper foil flexible busbars, diffusion-welded shunts and braided
              connections engineered with our customers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="#contact" />}
              >
                Request a quote
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="#products" />}
              >
                <Download className="h-4 w-4" />
                View products
              </Button>
            </div>
          </div>

          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
