import { Button } from "@/components/ui/button";
import { Marked, PhotoPlaceholder, SpectrumArc } from "./site/Primitives";

const Hero = () => (
  <section id="topo" className="relative overflow-hidden bg-ink pt-16 text-ink-foreground grid-paper-dark">
    <SpectrumArc className="pointer-events-none absolute -right-24 top-10 w-[720px] max-w-none opacity-60" />
    <div className="container relative grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className="label-caps mb-6 text-ink-muted">Projeto Prisma · Educação digital nas escolas</p>
        <h1 className="text-[2.1rem] font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
          A infância também acontece on-line, e a escola precisa estar <Marked>preparada</Marked> para isso.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-muted">
          O Projeto Prisma leva educação digital para dentro das escolas com palestras e vivências para alunos e famílias e capacitações para gestores e professores, unindo pedagogia e conhecimento jurídico sobre a proteção de crianças e adolescentes no ambiente digital.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-6 text-base"><a href="#contato">Levar o Prisma para minha escola</a></Button>
          <Button asChild size="lg" variant="outline" className="h-12 border-ink-foreground/40 bg-transparent px-6 text-base text-ink-foreground hover:bg-ink-foreground hover:text-ink">
            <a href="#palestras">Conhecer as palestras</a>
          </Button>
        </div>
      </div>
      <div className="lg:col-span-5 lg:translate-y-10">
        <PhotoPlaceholder label="Lilian Jabour em palestra" className="aspect-[4/5] w-full text-ink-foreground" />
      </div>
    </div>
  </section>
);
export default Hero;
