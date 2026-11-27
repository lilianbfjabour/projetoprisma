import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Credibility from "@/components/site/Credibility";
import WhyName from "@/components/site/WhyName";
import Talks from "@/components/site/Talks";
import Trainings from "@/components/site/Trainings";
import About from "@/components/site/About";
import Gallery from "@/components/site/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Privacy from "@/components/site/Privacy";

const Index = () => (
  <>
    <Navigation />
    <main>
      <Hero /><Credibility /><WhyName /><Talks /><Trainings /><About /><Gallery /><Contact /><Privacy />
    </main>
    <Footer />
  </>
);
export default Index;
