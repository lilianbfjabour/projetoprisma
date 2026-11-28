const items = [
  ["Escolas atendidas no Brasil todo", "on-line; presencial em SP e em outros estados sob consulta"],
  ["Milhares de alunos", "alcançados"],
  ["Conduzido por especialista em Direito Digital", "e em proteção de crianças e adolescentes on-line"],
];
const Credibility = () => (
  <section aria-label="Credibilidade" className="border-b border-border bg-paper">
    <ul className="container grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
      {items.map(([a, b]) => (
        <li key={a} className="py-8 md:px-8 md:py-12 first:md:pl-0">
          <p className="font-display text-xl font-extrabold leading-snug">{a}</p>
          <p className="text-muted-foreground">{b}</p>
        </li>
      ))}
    </ul>
  </section>
);
export default Credibility;
