import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import prismaLogo from "@/assets/prisma-logo.png";
import { articles } from "@/lib/articles";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#palestras", label: "Palestras" },
  { href: "#capacitacoes", label: "Capacitações" },
  { href: "#quem-conduz", label: "Quem conduz" },
  ...(articles.length > 0 ? [{ href: "/artigos", label: "Artigos" }] : []),
  { href: "#contato", label: "Contato" },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-paper/95 backdrop-blur">
      <nav className="container flex h-16 items-center justify-between gap-4" aria-label="Principal">
        <a href="#topo" className="flex items-center gap-2">
          <img src={prismaLogo} alt="Projeto Prisma" className="h-10 w-auto" />
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="label-caps text-foreground/80 hover:text-primary">{l.label}</a></li>
          ))}
        </ul>
        <Button asChild className="hidden lg:inline-flex"><a href="#contato">Levar o Prisma para minha escola</a></Button>
        <button className="rounded-md p-2 lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-paper lg:hidden">
          <ul className="container flex flex-col py-4">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-3 font-display text-xl font-extrabold">{l.label}</a></li>
            ))}
            <li className="pt-3"><Button asChild size="lg" className="w-full"><a href="#contato" onClick={() => setOpen(false)}>Levar o Prisma para minha escola</a></Button></li>
          </ul>
        </div>
      )}
    </header>
  );
};
export default Navigation;
