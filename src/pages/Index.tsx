import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Credibility from "@/components/site/Credibility";
import WhyName from "@/components/site/WhyName";
import Talks from "@/components/site/Talks";
import Trainings from "@/components/site/Trainings";
import About from "@/components/site/About";
import Gallery from "@/components/site/Gallery";
import LatestArticles from "@/components/site/LatestArticles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useSeo, SITE_URL, LILIAN, ORGANIZATION } from "@/lib/seo";

const Index = () => {
  useSeo({
    title: "Projeto Prisma | Educação digital para escolas",
    description:
      "Palestras e vivências para alunos e famílias e capacitações para gestores e professores sobre ECA Digital, uso de imagem e protocolos de proteção de crianças e adolescentes on-line.",
    path: "/",
    jsonLd: [
      ORGANIZATION,
      LILIAN,
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: "Projeto Prisma", inLanguage: "pt-BR", publisher: { "@id": ORGANIZATION["@id"] } },
    ],
  });
  return (
    <>
      <Navigation />
      <main>
        <Hero /><Credibility /><WhyName /><Talks /><Trainings /><About /><Gallery /><LatestArticles /><Contact />
      </main>
      <Footer />
    </>
  );
};
export default Index;
