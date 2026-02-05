import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section id="contact" className="section-padding bg-sage">
      <div className="container-narrow text-center">
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-forest leading-tight mb-6">
          Ready to feel more like{" "}
          <span className="handwritten-underline">yourself</span> again?
        </h2>
        
        <p className="font-body text-lg text-forest/80 mb-4 max-w-xl mx-auto">
          Let's talk about what's been weighing on you and see if we're a good fit.
        </p>
        
        <p className="font-body text-base text-forest/70 mb-10">
          Schedule a free 15-minute consultation.
        </p>

        <Button variant="therapy" size="xl" asChild>
          <a href="mailto:hello@drmayareynolds.com" className="group">
            Book a Free Consultation
            <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>

        <p className="font-body text-sm text-forest/60 mt-8">
          Or call (310) 555-1234 to leave a confidential message.
        </p>
      </div>
    </section>
  );
};

export default CTASection;
