import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import PainPointSection from "@/components/sections/PainPointSection";
import AboutSection from "@/components/sections/AboutSection";
import SupportSection from "@/components/sections/SupportSection";
import ServicesSection from "@/components/sections/ServicesSection";
import OfficeSection from "@/components/sections/OfficeSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import ScrollReveal from "@/components/animations/ScrollReveal";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        
        <ScrollReveal>
          <PainPointSection />
        </ScrollReveal>
        
        <ScrollReveal delay={0.1}>
          <AboutSection />
        </ScrollReveal>
        
        <ScrollReveal>
          <SupportSection />
        </ScrollReveal>
        
        <ScrollReveal delay={0.1}>
          <ServicesSection />
        </ScrollReveal>
        
        <ScrollReveal>
          <OfficeSection />
        </ScrollReveal>
        
        <ScrollReveal delay={0.1}>
          <FAQSection />
        </ScrollReveal>
        
        <ScrollReveal>
          <CTASection />
        </ScrollReveal>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
