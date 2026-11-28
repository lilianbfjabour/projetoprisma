import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageShell from "@/components/site/PageShell";
import { useSeo } from "@/lib/seo";

const NotFound = () => {
  useSeo({
    title: "Página não encontrada | Projeto Prisma",
    description: "A página procurada não existe ou mudou de endereço.",
    path: "/404",
    noindex: true,
  });
  return (
    <PageShell>
      <section className="bg-paper py-24 md:py-32">
        <div className="container max-w-2xl">
          <p className="label-caps text-plum">Erro 404</p>
          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">Esta página não existe ou mudou de endereço.</h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/">Ir para o início</Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/artigos">Ver os artigos</Link></Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default NotFound;
