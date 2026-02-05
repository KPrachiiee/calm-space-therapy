import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import serviceAnxietyImage from "@/assets/service-anxiety.jpg";
import serviceTraumaImage from "@/assets/service-trauma.jpg";
import serviceBurnoutImage from "@/assets/service-burnout.jpg";

const services = [
  {
    title: "Anxiety & Panic Therapy",
    description:
      "You're constantly spinning—mentally replaying everything, bracing for what's next. The worry feels relentless. Therapy can help you slow down, quiet the noise, and find your ground again.",
    image: serviceAnxietyImage,
    imageAlt: "Calming sage green abstract representing anxiety relief",
  },
  {
    title: "Trauma & EMDR",
    description:
      "Past experiences don't have to define your present. Whether you've lived through a single event or years of chronic stress, I use trauma-focused approaches including EMDR to help you process, heal, and reclaim your sense of safety.",
    image: serviceTraumaImage,
    imageAlt: "Warm light abstract representing trauma healing",
  },
  {
    title: "Burnout Recovery",
    description:
      "You've checked all the boxes—career, family, responsibilities—but you feel depleted and disconnected from yourself. Therapy offers a space to slow down, reconnect, and build a life that actually feels sustainable.",
    image: serviceBurnoutImage,
    imageAlt: "Warm terracotta abstract representing burnout recovery",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-cream-dark">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-forest leading-tight mb-4">
            Therapy Services in{" "}
            <span className="handwritten-underline">Santa Monica</span> & Online
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Evidence-based care tailored to your unique needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
            <article
              key={service.title}
              className="group bg-warm-white rounded-2xl overflow-hidden shadow-soft transition-all duration-300 ease-out hover:shadow-medium hover:-translate-y-1"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="font-heading text-xl md:text-2xl font-semibold text-forest mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <Button variant="therapyOutline" size="default" asChild>
                  <a href="#contact" className="group/btn">
                    Learn More
                    <ArrowRight
                      size={16}
                      className="ml-2 group-hover/btn:translate-x-1 transition-transform"
                    />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
