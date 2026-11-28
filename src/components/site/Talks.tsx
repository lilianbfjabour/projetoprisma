import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Marked, Reveal } from "./Primitives";

type Talk = { audience: string; title: string; subtitle?: string; text: string; topics: string[]; cta: string; tone: "paper" | "lilac" | "white"; mission?: boolean };

const talks: Talk[] = [
  {
    audience: "Para a escola",
    title: "ECA Digital na Prática Escolar",
    text: "A Lei 15.211/2025 mudou o papel da escola diante da vida digital de seus alunos. Esta palestra traduz a lei para o cotidiano escolar: o que muda na rotina, nos documentos, na comunicação com as famílias e na postura de cada profissional.",
    topics: ["o que a lei pede da escola", "rotina e documentos institucionais", "comunicação com as famílias", "postura de cada profissional"],
    cta: "Quero esta palestra na minha escola", tone: "paper",
  },
  {
    audience: "Para pais e famílias",
    title: "Seu filho na internet: o que os pais precisam saber para protegê-los on-line",
    text: "Uma conversa franca com as famílias sobre o que acontece do outro lado da tela, com orientações práticas para acompanhar os filhos sem afastá-los e construir combinados que funcionem em casa.",
    topics: ["supervisão como dever de cuidado", "redes sociais e idade adequada", "jogos e contato com desconhecidos", "inteligência artificial no dia a dia das crianças", "exposição da imagem dos filhos", "sinais de alerta"],
    cta: "Quero esta palestra na minha escola", tone: "lilac",
  },
  {
    audience: "Para adolescentes · Fundamental 2 e Ensino Médio",
    title: "Direitos, deveres e responsabilidade on-line: o que todo adolescente precisa saber sobre uso ético, seguro e consciente da internet",
    text: "Para quem já vive boa parte da vida on-line: o que a lei diz sobre o que se publica, compartilha e comenta, como a reputação digital se constrói e por que respeito e responsabilidade também valem na internet.",
    topics: ["cyberbullying", "exposição de imagem", "inteligência artificial e deepfakes", "discurso de ódio", "desinformação", "privacidade e dados pessoais"],
    cta: "Quero esta palestra na minha escola", tone: "white",
  },
  {
    audience: "Para crianças · Fundamental 1",
    title: "Missão Prisma: Operação Internet Segura",
    subtitle: "Uma vivência educativa sobre escolhas seguras e respeito nas redes.",
    text: "As crianças viram agentes de uma missão e, por meio de desafios, dinâmicas e brincadeiras, aprendem a reconhecer situações de risco, a cuidar da própria imagem e das informações pessoais e a tratar os outros com respeito também no mundo on-line. Elas saem da vivência sabendo fazer escolhas mais seguras e a quem recorrer quando algo parecer estranho.",
    topics: ["privacidade e dados pessoais", "contato com desconhecidos em jogos e chats", "a própria imagem na internet", "respeito e gentileza on-line", "quando e como pedir ajuda a um adulto de confiança"],
    cta: "Quero a Missão Prisma na minha escola", tone: "paper", mission: true,
  },
];

const bg = { paper: "bg-paper", lilac: "bg-lilac", white: "bg-card" };

const Talks = () => (
  <section id="palestras" className="bg-paper">
    <div className="container pb-10 pt-20 md:pt-28">
      <p className="label-caps text-plum">Palestras</p>
      <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
        Cada público vive a internet de um jeito, e cada palestra foi pensada para quem está na <Marked>plateia</Marked>.
      </h2>
    </div>
    {talks.map((t, i) => (
      <div key={t.title} className={cn(bg[t.tone], t.mission && "grid-paper")}>
        <Reveal className={cn("container grid gap-8 py-14 md:grid-cols-12 md:py-20", i % 2 === 1 && "md:[&>*:first-child]:order-2")}>
          <div className={cn("md:col-span-5", i % 2 === 1 && "md:col-start-8")}>
            <p className="label-caps text-primary">{String(i + 1).padStart(2, "0")} · {t.audience}</p>
            <h3 className="mt-4 text-2xl font-extrabold leading-tight md:text-[2rem]">{t.title}</h3>
            {t.subtitle && <p className="mt-3 text-lg font-semibold text-plum">{t.subtitle}</p>}
            {t.mission && (
              <span className="mt-6 inline-block -rotate-3 rounded-md border-2 border-plum px-3 py-1 font-hand text-2xl text-plum">missão aceita?</span>
            )}
          </div>
          <div className={cn("md:col-span-6", i % 2 === 0 ? "md:col-start-7" : "md:col-start-1")}>
            <p className="text-lg leading-relaxed">{t.text}</p>
            <p className="label-caps mt-8 text-muted-foreground">Temas</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {t.topics.map((x) => <li key={x} className="border-b border-primary/30">{x}</li>)}
            </ul>
            <Button asChild size="lg" className="mt-8 h-12"><a href="#contato">{t.cta}</a></Button>
          </div>
        </Reveal>
      </div>
    ))}
    <p className="container label-caps border-t border-border py-8 text-center text-muted-foreground">
      Presencial ou on-line · Formato adaptado à rotina da escola
    </p>
  </section>
);
export default Talks;
