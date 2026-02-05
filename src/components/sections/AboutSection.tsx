import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import drMayaImage from "@/assets/dr-maya-reynolds.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-sage-light">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-72 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[28rem] rounded-2xl overflow-hidden shadow-large">
                <img
                  src={drMayaImage}
                  alt="Dr. Maya Reynolds, PsyD - Clinical Psychologist"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -top-3 -right-3 w-20 h-20 border-2 border-terracotta rounded-2xl" />
              <div className="absolute -bottom-3 -left-3 w-24 h-24 bg-forest/10 rounded-2xl -z-10" />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-forest leading-tight mb-6">
              Hi, I'm Dr. Maya Reynolds, a licensed therapist in{" "}
              <span className="handwritten-underline">Santa Monica.</span>
            </h2>
            
            <div className="prose-therapy space-y-5 mb-8">
              <p>
                I help adults navigate the complex, in-between seasons of life. Whether you're feeling overwhelmed by the mental load of parenting, stuck in your relationships, or stretched thin by career demands and caregiving, you're in the right place.
              </p>
              
              <p>
                Therapy gives you space to slow down, speak honestly, and reconnect with the version of yourself that's been buried under "being strong."
              </p>
              
              <p>
                I integrate evidence-based methods such as cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques to help clients understand both the emotional and physiological sides of what they're experiencing.
              </p>
            </div>

            <Button variant="therapyOutline" size="lg" asChild>
              <a href="#services" className="group">
                Explore How I Can Help
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
