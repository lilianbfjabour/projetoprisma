import prismaLogo from "@/assets/prisma-logo.png";
import { INSTAGRAM_URL } from "@/data/contact";
import { SpectrumLine } from "./site/Primitives";
import { Link } from "react-router-dom";
import { articles } from "@/lib/articles";

const links = [["/#sobre", "Sobre"], ["/#palestras", "Palestras"], ["/#capacitacoes", "Capacitações"], ["/#quem-conduz", "Quem conduz"], ...(articles.length > 0 ? [["/artigos", "Artigos"]] : []), ["/#contato", "Contato"]];

const Footer = () => (
  <footer className="bg-ink text-ink-foreground">
    <div className="container grid gap-10 py-16 md:grid-cols-12">
      <div className="md:col-span-5">
        <div className="inline-block rounded-md bg-paper p-2"><img src={prismaLogo} alt="Projeto Prisma" className="h-12 w-auto" /></div>
        <p className="mt-6 font-display text-xl font-extrabold">Projeto Prisma</p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">PRISMA TREINAMENTO EM DESENVOLVIMENTO PESSOAL LTDA</p>
        <p className="mt-2 text-sm text-ink-muted">CNPJ: 63.783.184/0001-23</p>
        <p className="mt-3 font-hand text-3xl">O prisma nasce da luz</p>
        <SpectrumLine className="mt-4" />
      </div>
      <nav aria-label="Rodapé" className="md:col-span-3">
        <ul className="space-y-2">{links.map(([h, l]) => <li key={h}><a href={h} className="text-ink-muted hover:text-ink-foreground">{l}</a></li>)}</ul>
      </nav>
      <div className="space-y-2 md:col-span-4">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="block hover:underline">@prismaeducacaodigital</a>
        <a href="https://www.instagram.com/lilianjabour" target="_blank" rel="noopener noreferrer" className="block hover:underline">@lilianjabour</a>
        <a href="/#contato" className="block text-ink-muted hover:text-ink-foreground">Fale conosco</a>
        <address className="pt-4 text-sm not-italic leading-relaxed text-ink-muted">
          Avenida Paulista, 1636<br />
          Conjunto 4, pavimento 15<br />
          Bela Vista, São Paulo – SP<br />
          CEP 01310-200
        </address>
      </div>
    </div>
    <div className="container flex flex-wrap items-center justify-between gap-3 border-t border-ink-foreground/15 py-6 text-sm text-ink-muted">
      <p>© {new Date().getFullYear()} Projeto Prisma.</p>
      <Link to="/politica-de-privacidade" className="hover:text-ink-foreground hover:underline">Política de privacidade</Link>
    </div>
  </footer>
);
export default Footer;
