import { useEffect } from "react";

export const SITE_URL = "https://www.projetoprisma.com.br";
export const SITE_NAME = "Projeto Prisma";
export const DEFAULT_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/Ccssm4QMmNML5zotEtK4g7L0f5J2/social-images/social-1760061739719-logoprisma.png";

export const LILIAN = {
  "@type": "Person",
  "@id": `${SITE_URL}/#lilian-jabour`,
  name: "Lilian Jabour",
  jobTitle: "Advogada especialista em Direito Digital",
  description:
    "Advogada especialista em Direito Digital, cibersegurança e proteção de dados, com atuação dedicada à proteção de crianças e adolescentes no ambiente digital.",
  url: `${SITE_URL}/#quem-conduz`,
  sameAs: ["https://www.instagram.com/lilianjabour"],
};

export const ORGANIZATION = {
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#organizacao`,
  name: SITE_NAME,
  legalName: "PRISMA TREINAMENTO EM DESENVOLVIMENTO PESSOAL LTDA",
  taxID: "63.783.184/0001-23",
  url: SITE_URL,
  logo: DEFAULT_IMAGE,
  description:
    "Educação digital nas escolas: palestras para alunos e famílias e capacitações para gestores e professores sobre ECA Digital, uso de imagem e protocolos de proteção.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenida Paulista, 1636, conjunto 4, pavimento 15",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "01310-200",
    addressCountry: "BR",
  },
  founder: { "@id": LILIAN["@id"] },
  sameAs: ["https://www.instagram.com/prismaeducacaodigital"],
};

type Seo = {
  title: string;
  description: string;
  path: string; // começa com "/"
  type?: "website" | "article";
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
};

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/** Define título, descrição, link canônico, prévia em redes sociais e dados estruturados da página. */
export const useSeo = ({ title, description, path, type = "website", image = DEFAULT_IMAGE, noindex, jsonLd }: Seo) => {
  const ld = JSON.stringify(jsonLd ?? []);
  useEffect(() => {
    const url = SITE_URL + (path === "/" ? "/" : path.replace(/\/$/, ""));
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
    setMeta("property", "og:type", type);
    setMeta("property", "og:url", url);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", image);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:locale", "pt_BR");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    document.head.querySelectorAll("script[data-seo]").forEach((s) => s.remove());
    const items = JSON.parse(ld) as Record<string, unknown>[];
    if (items.length) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seo = "true";
      script.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": items });
      document.head.appendChild(script);
    }
  }, [title, description, path, type, image, noindex, ld]);
};
