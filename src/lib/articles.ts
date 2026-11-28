import { parseFrontmatter, isPublished, slugFromPath } from "./frontmatter.js";

export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string; // AAAA-MM-DD
  updated?: string;
  body: string;
};

const files = import.meta.glob("/content/artigos/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const articles: Article[] = Object.entries(files)
  .filter(([path]) => !slugFromPath(path).startsWith("_"))
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    return { path, data, body };
  })
  .filter(({ data }) => isPublished(data))
  .map(({ path, data, body }) => ({
    slug: slugFromPath(path),
    title: data.titulo || slugFromPath(path),
    summary: data.resumo || "",
    date: data.data || "",
    updated: data.atualizado || undefined,
    body,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};
