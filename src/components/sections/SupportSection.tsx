import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const specialties = [
  "Anxiety & Overwhelm",
  "Trauma & PTSD",
  "Professional Burnout",
  "Perfectionism & High Internal Pressure",
  "Relationship Patterns",
  "Difficulty Sleeping",
];

const SupportSection = () => {
  return (
    <section className="section-padding bg-warm-white">
      <div className="container-narrow text-center">
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-forest leading-tight mb-6">
          Support that meets you{" "}
          <span className="handwritten-underline">where you are.</span>
        </h2>
        
        <p className="font-body text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Many of the people I work with are high-achieving, thoughtful, and self-aware—but internally feel exhausted, stuck in overthinking, or emotionally on edge.
        </p>

        <p className="font-body text-base font-medium text-forest mb-8">
          I specialize in:
        </p>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-12">
          {specialties.map((specialty) => (
            <div
              key={specialty}
              className="flex items-center gap-3 text-left p-3 rounded-lg bg-sage-light hover:bg-sage/30 transition-colors"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-forest flex items-center justify-center">
                <Check size={14} className="text-primary-foreground" />
              </div>
              <span className="font-body text-foreground">{specialty}</span>
            </div>
          ))}
        </div>

        <Button variant="therapy" size="xl" asChild>
          <a href="#contact">
            Book a Free Consultation
          </a>
        </Button>
      </div>
    </section>
  );
};

export default SupportSection;
