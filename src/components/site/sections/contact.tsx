import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/content";

const WA_LINK = `https://wa.me/8613279366683`;

export function Contact() {
  return (
    <section
      id="contact"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Request a quote
            </h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              Send us your drawing or spec — we&apos;ll respond with lead time
              and a factory-direct quote.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-brand"
              >
                <Mail className="h-5 w-5 text-brand" />
                {SITE.email}
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-brand"
              >
                <Phone className="h-5 w-5 text-brand" />
                {SITE.phoneDisplay}
              </a>
              <p className="flex items-start gap-3 text-sm text-foreground">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                {SITE.address}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-muted/40 p-8">
            <Button
              size="lg"
              nativeButton={false}
              render={
                <Link
                  href={`mailto:${SITE.email}?subject=Quote%20request%20-%20${encodeURIComponent(
                    SITE.shortName
                  )}`}
                />
              }
            >
              <Mail className="h-4 w-4" />
              Email us to request a quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={
                <Link href={WA_LINK} target="_blank" rel="noopener noreferrer" />
              }
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </Button>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              We typically reply within one business day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
