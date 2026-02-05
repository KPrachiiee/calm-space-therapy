import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import drMayaImage from "@/assets/dr-maya-reynolds.jpg";

const HeroSection = () => {
  return (
    <section className="hero-section min-h-screen flex items-center pt-20 lg:pt-0">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image with curved frame - Lilac signature style */}
          <div className="order-1 lg:order-1 flex justify-center lg:justify-start">
            <div className="relative">
              {/* Decorative blob behind image */}
              <div className="absolute -top-6 -left-6 w-full h-full bg-sage/40 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] blur-sm" />
              
              {/* Main image container */}
              <div className="curved-image w-72 h-96 md:w-80 md:h-[28rem] lg:w-96 lg:h-[32rem] relative z-10 shadow-large">
                <img
                  src={drMayaImage}
                  alt="Dr. Maya Reynolds, Licensed Clinical Psychologist in Santa Monica"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              
              {/* Small decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-terracotta/20 rounded-full blur-lg" />
            </div>
          </div>

          {/* Content */}
          <div className="order-2 lg:order-2 text-center lg:text-left">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-forest leading-tight mb-6">
              Therapy for Adults Who Carry{" "}
              <span className="handwritten-underline">a Lot.</span>
            </h1>
            
            <p className="font-body text-lg md:text-xl text-muted-foreground mb-4">
              Anxiety, Trauma & Burnout Therapy in Santa Monica, California
            </p>
            
            <p className="font-body text-base text-muted-foreground/80 mb-8">
              In-Person & Online Sessions Available
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="therapy" size="xl" asChild>
                <a href="#contact" className="group">
                  Book a Free Consultation
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="therapyOutline" size="xl" asChild>
                <a href="#about">
                  Learn More
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
