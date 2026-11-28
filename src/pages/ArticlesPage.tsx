import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import { SpectrumLine } from "@/components/site/Primitives";
import { articles, formatDate } from "@/lib/articles";
import { useSeo, SITE_URL, LILIAN, ORGANIZATION } from "@/lib/seo";

const ArticlesPage = () => {
  useSeo({
    title: "Artigos | Projeto Prisma",
    description:
      "Artigos de Lilian Jabour sobre infância on-line, ECA Digital, uso de imagem e o papel da escola e das famílias na proteção de crianças e adolescentes na internet.",
    path: "/artigos",
    jsonLd: [
      ORGANIZATION,
      LILIAN,
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/artigos#pagina`,
        name: "Artigos do Projeto Prisma",
        url: `${SITE_URL}/artigos`,
        inLanguage: "pt-BR",
        hasPart: articles.map((a) => ({ "@type": "Article", headline: a.title, url: `${SITE_URL}/artigos/${a.slug}` })),
      },
    ],
  });

  return (
    <PageShell>
      <section className="bg-paper py-16 md:py-24">
        <div className="container">
          <p className="label-caps text-plum">Artigos</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">Infância on-line, escola e lei</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Textos de Lilian Jabour sobre o que acontece do outro lado da tela e sobre o que a lei espera de escolas e famílias.
          </p>
          <SpectrumLine className="mt-8" />

          {articles.length === 0 ? (
            <p className="mt-14 text-lg text-muted-foreground">Os primeiros artigos chegam em breve.</p>
          ) : (
            <ul className="mt-14 divide-y divide-border border-y border-border">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link to={`/artigos/${a.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                    <time dateTime={a.date} className="label-caps text-muted-foreground md:col-span-3 md:pt-1">{formatDate(a.date)}</time>
                    <div className="md:col-span-8">
                      <h2 className="text-2xl font-extrabold leading-snug group-hover:text-primary md:text-3xl">{a.title}</h2>
                      {a.summary && <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{a.summary}</p>}
                    </div>
                    <ArrowRight aria-hidden className="hidden h-6 w-6 self-center text-primary transition-transform group-hover:translate-x-1 md:col-span-1 md:block" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </PageShell>
  );
};

export default ArticlesPage;
