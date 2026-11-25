import { Reveal, SpectrumArc } from "./Primitives";
const WhyName = () => (
  <section id="sobre" className="relative overflow-hidden bg-lilac py-20 md:py-28">
    <div className="container grid gap-10 md:grid-cols-12">
      <Reveal className="md:col-span-4">
        <p className="label-caps text-plum">Por que “Prisma”</p>
        <p className="mt-4 font-display text-6xl font-extrabold lowercase tracking-tight text-primary md:text-7xl">luz</p>
      </Reveal>
      <Reveal className="md:col-span-8">
        <p className="font-display text-2xl font-extrabold leading-snug md:text-[2.1rem] md:leading-[1.25]">
          Assim como a luz que atravessa um prisma se abre em cores, a educação digital muda a forma como crianças e adolescentes enxergam o mundo on-line.
        </p>
        <p className="mt-6 text-xl text-muted-foreground">O prisma nasce da luz, e a luz nasce do conhecimento.</p>
      </Reveal>
    </div>
    <SpectrumArc className="pointer-events-none absolute -bottom-16 left-0 w-[520px] opacity-80" />
  </section>
);
export default WhyName;
