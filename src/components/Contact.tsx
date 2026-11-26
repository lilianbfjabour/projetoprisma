import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { CONTACT_EMAIL, waLink } from "@/data/contact";
import { Marked } from "./site/Primitives";
import lilian from "@/assets/photos/lilian_contato.jpg.asset.json";

const interests = [
  "ECA Digital na Prática Escolar",
  "Palestra para pais",
  "Palestra para adolescentes",
  "Missão Prisma para o Fundamental 1",
  "Capacitações para gestores e professores",
  "Patrocínio",
];

const fields = [
  { id: "name", label: "Nome", required: true },
  { id: "role", label: "Cargo" },
  { id: "school", label: "Escola" },
  { id: "city", label: "Cidade/estado" },
  { id: "students", label: "Número aproximado de alunos" },
] as const;

type Form = Record<(typeof fields)[number]["id"] | "message", string>;
const empty: Form = { name: "", role: "", school: "", city: "", students: "", message: "" };

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState<Form>(empty);
  const [picked, setPicked] = useState<string[]>([]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast({ title: "Informe seu nome", variant: "destructive" });
      return;
    }
    const body = [
      `Nome: ${form.name}`, `Cargo: ${form.role}`, `Escola: ${form.school}`, `Cidade/estado: ${form.city}`,
      `Número aproximado de alunos: ${form.students}`, `Interesse: ${picked.join(", ") || "-"}`, "", form.message,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Contato pelo site – Projeto Prisma")}&body=${encodeURIComponent(body)}`;
    toast({ title: "Abrindo seu e-mail", description: "A mensagem já vai preenchida. É só enviar." });
    setForm(empty); setPicked([]);
  };

  return (
    <section id="contato" className="bg-paper py-20 grid-paper md:py-28">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label-caps text-plum">Contato</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Leve o Prisma para sua <Marked>escola</Marked>.</h2>
          <img src={lilian.url} alt="Lilian Jabour" loading="lazy" className="mt-10 hidden aspect-[4/5] w-56 rounded-lg object-cover lg:block" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="outline" className="h-12 border-2 border-primary text-primary">
              <a href={waLink("Olá! Quero levar o Projeto Prisma para minha escola.")} target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp</a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="h-12">
              <a href={`mailto:${CONTACT_EMAIL}`}>Enviar e-mail</a>
            </Button>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-5 rounded-lg border border-border bg-card p-6 md:p-10 lg:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.id} className={f.id === "students" ? "sm:col-span-2" : ""}>
                <Label htmlFor={f.id}>{f.label}{"required" in f && " *"}</Label>
                <Input id={f.id} className="mt-1.5 h-11" maxLength={150} required={"required" in f}
                  value={form[f.id]} onChange={(e) => setForm({ ...form, [f.id]: e.target.value })} />
              </div>
            ))}
          </div>
          <fieldset>
            <legend className="text-sm font-medium">Interesse</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {interests.map((it) => (
                <label key={it} className="flex cursor-pointer items-start gap-3 text-sm">
                  <Checkbox checked={picked.includes(it)} className="mt-0.5"
                    onCheckedChange={(c) => setPicked(c ? [...picked, it] : picked.filter((x) => x !== it))} />
                  {it}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <Label htmlFor="message">Mensagem</Label>
            <Textarea id="message" rows={5} maxLength={1500} className="mt-1.5"
              value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <Button type="submit" size="lg" className="h-12 w-full">Enviar</Button>
        </form>
      </div>
    </section>
  );
};
export default Contact;
