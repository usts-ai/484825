import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import ModulesSection from "../components/ModulesSection";
import DashboardPreview from "../components/DashboardPreview";
import Process from "../components/Process";
import Stats from "../components/Stats";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#FAF3E0] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Services />
        <ModulesSection />
        <DashboardPreview />
        <Process />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
