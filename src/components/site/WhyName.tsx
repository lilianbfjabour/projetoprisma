import { PrismRefraction, Reveal } from "./Primitives";
const WhyName = () => (
  <section id="sobre" className="bg-lilac py-20 md:py-28">
    <div className="container grid gap-10 md:grid-cols-12 md:items-center">
      <Reveal className="md:col-span-4">
        <p className="label-caps text-plum">Por que “Prisma”</p>
        <PrismRefraction className="mt-6 w-full max-w-sm" />
      </Reveal>
      <Reveal className="md:col-span-8">
        <p className="font-display text-2xl font-extrabold leading-snug md:text-[2.1rem] md:leading-[1.25]">
          Assim como a luz que atravessa um prisma se abre em cores, a educação digital muda a forma como crianças e adolescentes enxergam o mundo on-line.
        </p>
        <p className="mt-6 text-xl text-muted-foreground">O prisma nasce da luz, e a luz nasce do conhecimento.</p>
      </Reveal>
    </div>
  </section>
);
export default WhyName;
