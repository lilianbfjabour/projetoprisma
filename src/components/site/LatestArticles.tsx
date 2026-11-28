import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { articles, formatDate } from "@/lib/articles";
import { Reveal } from "./Primitives";

/** Aparece na página inicial só quando houver artigos publicados. */
const LatestArticles = () => {
  if (articles.length === 0) return null;
  const latest = articles.slice(0, 3);
  return (
    <section id="artigos" aria-labelledby="artigos-titulo" className="scroll-mt-20 border-t border-border bg-paper py-20 md:py-28">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label-caps text-plum">Artigos</p>
            <h2 id="artigos-titulo" className="mt-4 text-4xl font-extrabold md:text-5xl">Para ler e levar para a escola</h2>
          </div>
          <Link to="/artigos" className="label-caps flex items-center gap-2 text-primary hover:underline">
            Todos os artigos <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {latest.map((a) => (
            <Reveal as="li" key={a.slug}>
              <Link to={`/artigos/${a.slug}`} className="group flex h-full flex-col rounded-lg border border-border bg-background p-7 transition-colors hover:border-primary">
                <time dateTime={a.date} className="label-caps text-muted-foreground">{formatDate(a.date)}</time>
                <h3 className="mt-4 text-2xl font-extrabold leading-snug group-hover:text-primary">{a.title}</h3>
                {a.summary && <p className="mt-3 leading-relaxed text-muted-foreground">{a.summary}</p>}
                <span className="label-caps mt-auto flex items-center gap-2 pt-6 text-primary">Ler <ArrowRight aria-hidden className="h-4 w-4" /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};
export default LatestArticles;
