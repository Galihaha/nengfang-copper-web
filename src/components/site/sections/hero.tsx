import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-brand-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-background px-3 py-1 text-xs font-medium text-brand">
            {SITE.yearsInBusiness}+ years · OEM / ODM · Export
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {SITE.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Powering the world&apos;s leading electrical infrastructure — copper
            foil flexible busbars, diffusion-welded shunts and braided
            connections engineered with our customers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" render={<Link href="#contact" />}>
              Request a quote
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" render={<Link href="#products" />}>
              <Download className="h-4 w-4" />
              View products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
