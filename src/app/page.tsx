import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Method } from "@/components/method/method";
import { Turmas } from "@/components/turmas/turmas";
import { Modalities } from "@/components/modalities/modalities";
import { Contact } from "@/components/contact/contact";
import { StructuredData } from "@/components/structured-data";

export default function Home() {
  return (
    <main id="main">
      <StructuredData />
      <Hero />
      <About />
      <Method />
      <Turmas />
      <Modalities />
      <Contact />
    </main>
  );
}
