import { ArrowUpRight } from "lucide-react";
import { press } from "@/data/press";
import { Reveal } from "./Primitives";
import retrato from "@/assets/photos/lilian_quem_conduz.jpg.asset.json";

const About = () => (
  <section id="quem-conduz" className="bg-paper py-20 md:py-28">
    <div className="container grid gap-12 md:grid-cols-12 md:items-start">
      <Reveal className="md:col-span-5">
        <img src={retrato.url} alt="Retrato de Lilian Jabour" loading="lazy" className="aspect-[4/5] w-full rounded-lg object-cover" />
      </Reveal>
      <Reveal className="md:col-span-6 md:col-start-7 md:pt-10">
        <p className="label-caps text-plum">Quem conduz</p>
        <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">Lilian Jabour</h2>
        <p className="mt-6 text-lg leading-relaxed">
          Advogada especialista em Direito Digital, cibersegurança e proteção de dados, com atuação dedicada à proteção de crianças e adolescentes no ambiente digital. Pesquisadora do CIIDCMIL-USP, fundou o Projeto Prisma a partir de uma convicção: a melhor forma de proteger a infância on-line é educar antes que o problema aconteça.
        </p>
      </Reveal>
    </div>
    <div className="container mt-20">
      <h3 className="label-caps text-plum">Lilian Jabour na imprensa</h3>
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {press.map((p, i) => (
          <li key={i}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="group grid gap-1 py-5 md:grid-cols-12 md:items-baseline md:gap-6">
              <span className="label-caps text-muted-foreground md:col-span-3">{p.outlet}</span>
              <span className="font-display text-lg font-bold group-hover:text-primary md:col-span-7">{p.title}</span>
              <span className="flex items-center gap-2 text-sm text-muted-foreground md:col-span-2 md:justify-end">
                {p.date} <ArrowUpRight className="h-4 w-4" aria-hidden /><span className="sr-only">(abre em nova aba)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
export default About;
