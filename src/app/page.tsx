import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Method } from "@/components/method/method";
import { Turmas } from "@/components/turmas/turmas";
import { Modalities } from "@/components/modalities/modalities";
import { StructuredData } from "@/components/structured-data";

/* Temporary placeholders so the header's anchors/active state can be tested.
   Each one is replaced by its real section, one at a time. */
const PLACEHOLDERS = ["horarios", "professores", "contato"];

export default function Home() {
  return (
    <main id="main">
      <StructuredData />
      <Hero />
      <About />
      <Method />
      <Turmas />
      <Modalities />
      {PLACEHOLDERS.map((id) => (
        <section
          key={id}
          id={id}
          className="flex min-h-[70vh] items-center justify-center border-t border-white/10 text-sm uppercase tracking-[0.3em] text-white/30"
        >
          {id} — em breve
        </section>
      ))}
    </main>
  );
}
