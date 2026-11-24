// Substitua por fotos reais (sem rosto de alunos). Deixe src vazio para mostrar o espaço reservado.
export type GalleryItem = { src?: string; alt: string; span: string };

export const gallery: GalleryItem[] = [
  { alt: "Palestra para famílias em auditório escolar", span: "md:col-span-2 md:row-span-2" },
  { alt: "Materiais da Missão Prisma sobre a mesa", span: "" },
  { alt: "Capacitação com professores", span: "md:row-span-2" },
  { alt: "Dinâmica com alunos do Fundamental 1, vista de costas", span: "" },
  { alt: "Lilian Jabour conduzindo palestra", span: "md:col-span-2" },
  { alt: "Quadro com combinados criados pelos alunos", span: "" },
];
