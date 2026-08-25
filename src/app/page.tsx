import { Hero } from "@/components/site/sections/hero";
import { Stats } from "@/components/site/sections/stats";
import { Clients } from "@/components/site/sections/clients";
import { Products } from "@/components/site/sections/products";
import { Cases } from "@/components/site/sections/cases";
import { Capabilities } from "@/components/site/sections/capabilities";
import { Manufacturing } from "@/components/site/sections/manufacturing";
import { Quality } from "@/components/site/sections/quality";
import { Why } from "@/components/site/sections/why";
import { Contact } from "@/components/site/sections/contact";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Stats />
      <Clients />
      <Products />
      <Cases />
      <Capabilities />
      <Manufacturing />
      <Quality />
      <Why />
      <Contact />
    </main>
  );
}
