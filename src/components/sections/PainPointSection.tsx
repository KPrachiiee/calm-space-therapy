import officeImage from "@/assets/office-main.jpg";

const PainPointSection = () => {
  return (
    <section className="section-padding bg-warm-white">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-forest leading-tight mb-8">
              Lately it feels like{" "}
              <span className="handwritten-underline">too much.</span>
            </h2>
            
            <div className="prose-therapy space-y-5">
              <p>
                You're holding it all together—at work, at home, in your relationships—but underneath the surface, you're tired, stretched thin, and unsure what you need anymore.
              </p>
              
              <p className="font-medium text-forest">
                You're not alone—and you're in the right place.
              </p>
              
              <p>
                Therapy can help you reconnect with yourself, feel more grounded, and finally make space for your own needs.
              </p>
              
              <p className="text-muted-foreground italic">
                Let's figure it out together.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="curved-image-alt overflow-hidden shadow-large">
                <img
                  src={officeImage}
                  alt="Comfortable therapy office in Santa Monica with natural light"
                  className="w-full h-80 md:h-96 lg:h-[28rem] object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-sage/30 rounded-full blur-lg -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPointSection;
