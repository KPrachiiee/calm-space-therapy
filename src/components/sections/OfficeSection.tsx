import { MapPin, Clock, Shield, Wifi } from "lucide-react";
import officeMainImage from "@/assets/office-main.jpg";
import officeWaitingImage from "@/assets/office-waiting.jpg";
import santaMonicaImage from "@/assets/santa-monica-location.jpg";

const features = [
  {
    icon: MapPin,
    title: "Santa Monica Location",
    description: "123th Street 45 W, Santa Monica, CA 90401",
  },
  {
    icon: Shield,
    title: "Private & Confidential",
    description: "A quiet, secure space designed for your comfort and privacy",
  },
  {
    icon: Wifi,
    title: "Telehealth Available",
    description: "Secure video sessions for clients anywhere in California",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Monday–Friday, with select evening appointments available",
  },
];

const OfficeSection = () => {
  return (
    <section id="office" className="section-padding bg-cream-dark">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-forest leading-tight mb-4">
            A Space Designed for{" "}
            <span className="handwritten-underline">Healing</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            My office is a quiet, private sanctuary in the heart of Santa Monica—designed to help you feel calm, safe, and at ease from the moment you arrive.
          </p>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-medium h-72 md:h-80">
            <img
              src={officeMainImage}
              alt="Main therapy room with comfortable seating and natural light"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-medium h-72 md:h-80">
            <img
              src={officeWaitingImage}
              alt="Cozy waiting area with plants and comfortable seating"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-2 lg:col-span-3 rounded-2xl overflow-hidden shadow-medium h-64">
            <img
              src={santaMonicaImage}
              alt="Palm tree-lined street in Santa Monica near the office"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Description */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="prose-therapy text-center">
            <p>
              Natural light streams through sheer curtains. Comfortable seating invites you to settle in. The space is uncluttered and calming—no clinical sterility, just warmth and intention. Clients often share that the office itself helps them feel more at ease before we even begin.
            </p>
            <p className="mt-4">
              I offer both in-person sessions from this Santa Monica location and secure telehealth for clients throughout California. Whether you prefer the grounded experience of being in a physical space or the convenience of meeting from home, I'm here to meet you where you are.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-warm-white rounded-xl p-6 text-center shadow-soft transition-all duration-300 ease-out hover:shadow-medium hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-full bg-sage-light flex items-center justify-center mx-auto mb-4">
                <feature.icon size={22} className="text-forest" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-forest mb-2">
                {feature.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfficeSection;
