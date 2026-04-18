import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ContentSection from "@/components/ContentSection";
import QuizzesSection from "@/components/QuizzesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ContentSection />
      <QuizzesSection />
      <Footer />
    </main>
  );
};

export default Index;
