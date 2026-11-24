import { Button } from "@/components/ui/button";
import { Reveal, SpectrumLine } from "./Primitives";

const items = [
  { title: "Direitos, limites e a relação com as famílias",
    text: "Quem ensina tem jornada, imagem, dados e dignidade protegidos por lei. Esta capacitação esclarece os direitos do professor, os limites no contato com alunos e famílias e como a escola pode organizar uma comunicação que proteja seus profissionais.",
    topics: ["direito de imagem e proteção de dados do professor", "limites de jornada e disponibilidade", "WhatsApp pessoal e canais oficiais de comunicação", "exposição de professores nas redes", "postura do educador no ambiente digital"] },
  { title: "Uso de imagem de alunos: o que pode, o que não pode e quais as consequências",
    text: "Fotos nas redes da escola, eventos, materiais de divulgação e grupos de pais fazem parte da rotina escolar. Com base na LGPD, no ECA Digital e no Direito Civil, esta capacitação mostra como usar a imagem dos alunos com segurança, quais autorizações são necessárias e quais responsabilidades surgem quando falta cuidado.",
    topics: ["autorizações e termos de consentimento", "publicação em redes sociais e materiais institucionais", "perfis pessoais de funcionários", "fornecedores e fotografia escolar", "revogação de autorização pelas famílias"] },
  { title: "Do conflito ao protocolo: como proteger a escola e seus profissionais",
    text: "Casos de bullying, cyberbullying, exposição on-line e conflitos com famílias exigem uma resposta organizada. Esta capacitação ajuda a escola a construir protocolos claros de atuação, registro e comunicação, para agir com segurança e proteger quem está na linha de frente.",
    topics: ["regimento escolar e código de conduta", "canal de denúncias", "registro e documentação dos casos", "comunicação com as famílias", "articulação com a rede de proteção"] },
];

const Trainings = () => (
  <section id="capacitacoes" className="bg-ink py-20 text-ink-foreground grid-paper-dark md:py-28">
    <div className="container">
      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label-caps text-ink-muted">Capacitações para gestores e professores</p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">Formação para quem responde pela escola.</h2>
        </div>
        <p className="text-lg text-ink-muted md:col-span-4 md:col-start-9 md:self-end">
          Capacitações para gestores, coordenadores e professores, com base jurídica e aplicação prática no dia a dia escolar.
        </p>
      </div>
      <ol className="mt-16 divide-y divide-ink-foreground/15 border-y border-ink-foreground/15">
        {items.map((it, i) => (
          <Reveal as="li" key={it.title} className="grid gap-6 py-10 md:grid-cols-12">
            <span className="font-display text-5xl font-extrabold text-ink-foreground/25 md:col-span-1">{i + 1}</span>
            <div className="md:col-span-5">
              <h3 className="text-2xl font-extrabold leading-tight">{it.title}</h3>
            </div>
            <div className="md:col-span-6">
              <p className="leading-relaxed text-ink-muted">{it.text}</p>
              <ul className="mt-5 space-y-1.5 text-sm">
                {it.topics.map((t) => <li key={t} className="before:mr-2 before:text-ink-foreground/40 before:content-['—']">{t}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
      <Reveal className="mt-16 grid gap-6 rounded-lg bg-paper p-8 text-foreground md:grid-cols-12 md:items-center md:p-12">
        <div className="md:col-span-8">
          <SpectrumLine className="mb-5" />
          <p className="font-display text-2xl font-extrabold md:text-3xl">Sua escola está preparada para o ECA Digital?</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <Button asChild size="lg" className="h-12"><a href="#contato">Quero capacitar minha equipe</a></Button>
        </div>
      </Reveal>
      <p className="mt-8 max-w-2xl text-ink-muted">
        Com patrocínio, as capacitações presenciais podem chegar a escolas públicas. Empresas interessadas em apoiar podem <a href="#contato" className="text-ink-foreground underline underline-offset-4">entrar em contato</a>.
      </p>
    </div>
  </section>
);
export default Trainings;
