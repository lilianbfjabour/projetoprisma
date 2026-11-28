import Privacy from "@/components/site/Privacy";
import PageShell from "@/components/site/PageShell";
import { useSeo } from "@/lib/seo";

const PrivacyPage = () => {
  useSeo({
    title: "Política de privacidade | Projeto Prisma",
    description: "Como o Projeto Prisma trata informações de contato e dados de navegação neste site.",
    path: "/politica-de-privacidade",
  });
  return (
    <PageShell>
      <Privacy />
    </PageShell>
  );
};

export default PrivacyPage;
