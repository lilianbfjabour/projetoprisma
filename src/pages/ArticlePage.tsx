import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { marked } from "marked";
import { Button } from "@/components/ui/button";
import PageShell from "@/components/site/PageShell";
import { SpectrumLine } from "@/components/site/Primitives";
import { getArticle, formatDate } from "@/lib/articles";
import { useSeo, SITE_URL, LILIAN, ORGANIZATION } from "@/lib/seo";
import NotFound from "./NotFound";

const ArticlePage = () => {
  const { slug = "" } = useParams();
  const article = getArticle(slug);
  const html = useMemo(() => (article ? (marked.parse(article.body, { async: false }) as string) : ""), [article]);

  useSeo({
    title: article ? `${article.title} | Projeto Prisma` : "Artigo não encontrado | Projeto Prisma",
    description: article?.summary || "Artigo do Projeto Prisma.",
    path: `/artigos/${slug}`,
    type: "article",
    noindex: !article,
    jsonLd: article
      ? [
          ORGANIZATION,
          LILIAN,
          {
            "@type": "Article",
            "@id": `${SITE_URL}/artigos/${article.slug}#artigo`,
            headline: article.title,
            description: article.summary,
            datePublished: article.date,
            dateModified: article.updated || article.date,
            inLanguage: "pt-BR",
            mainEntityOfPage: `${SITE_URL}/artigos/${article.slug}`,
            author: { "@id": LILIAN["@id"] },
            publisher: { "@id": ORGANIZATION["@id"] },
          },
        ]
      : [],
  });

  if (!article) return <NotFound />;

  return (
    <PageShell>
      <article className="bg-paper py-14 md:py-20">
        <div className="container max-w-3xl">
          <Button asChild variant="ghost" className="-ml-4">
            <Link to="/artigos"><ArrowLeft className="mr-2 h-4 w-4" />Todos os artigos</Link>
          </Button>
          <header className="mt-8">
            <p className="label-caps text-plum">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span aria-hidden> · </span>Lilian Jabour
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">{article.title}</h1>
            {article.summary && <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{article.summary}</p>}
            <SpectrumLine className="mt-8" />
          </header>

          <div className="artigo-corpo mt-10" dangerouslySetInnerHTML={{ __html: html }} />

          <footer className="mt-16 border-t border-border pt-10">
            <p className="font-display text-lg font-extrabold">Lilian Jabour</p>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
              Advogada especialista em Direito Digital, cibersegurança e proteção de dados, fundadora do Projeto Prisma.
            </p>
            <div className="mt-10 rounded-lg bg-ink p-8 text-ink-foreground md:p-10">
              <p className="font-display text-2xl font-extrabold leading-snug">Quer levar essa conversa para a sua escola?</p>
              <p className="mt-3 max-w-xl text-ink-muted">Palestras para alunos e famílias e capacitações para gestores e professores, presenciais ou on-line.</p>
              <Button asChild size="lg" className="mt-6"><a href="/#contato">Falar com o Projeto Prisma</a></Button>
            </div>
          </footer>
        </div>
      </article>
    </PageShell>
  );
};

export default ArticlePage;
