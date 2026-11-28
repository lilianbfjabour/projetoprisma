import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import prismaLogo from "@/assets/prisma-logo.png";

/** Cabeçalho e rodapé das páginas internas (artigos, privacidade). */
const PageShell = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <>
      <header className="border-b border-border bg-paper">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2" aria-label="Projeto Prisma, página inicial">
            <img src={prismaLogo} alt="Projeto Prisma" className="h-10 w-auto" />
          </Link>
          <nav aria-label="Principal" className="flex items-center gap-5 md:gap-7">
            <Link to="/" className="label-caps hidden text-foreground/80 hover:text-primary sm:inline">Início</Link>
            <Link to="/artigos" className="label-caps text-foreground/80 hover:text-primary">Artigos</Link>
            <Button asChild className="hidden md:inline-flex"><a href="/#contato">Levar o Prisma para minha escola</a></Button>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default PageShell;
