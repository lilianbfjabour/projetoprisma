import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Privacy from "@/components/site/Privacy";
import Footer from "@/components/Footer";

const PrivacyPage = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Política de privacidade | Projeto Prisma";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <>
      <header className="border-b border-border bg-paper">
        <div className="container py-4">
          <Button asChild variant="ghost">
            <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" />Voltar ao Projeto Prisma</Link>
          </Button>
        </div>
      </header>
      <main><Privacy /></main>
      <Footer />
    </>
  );
};

export default PrivacyPage;