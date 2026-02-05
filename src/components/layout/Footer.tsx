import { Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-primary-foreground">
      {/* Main Footer */}
      <div className="container-wide section-padding-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-heading text-2xl font-semibold mb-4">
              Dr. Maya Reynolds
            </h3>
            <p className="text-primary-foreground/80 font-body text-sm leading-relaxed mb-6">
              Licensed Clinical Psychologist providing compassionate therapy for anxiety, trauma, and burnout in Santa Monica, California.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Office Hours</h4>
            <div className="space-y-2 text-primary-foreground/80 font-body text-sm">
              <p>Monday – Friday</p>
              <p className="font-medium text-primary-foreground">9:00 AM – 6:00 PM</p>
              <p className="mt-4">Saturday – Sunday</p>
              <p className="font-medium text-primary-foreground">By Appointment</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-4 font-body text-sm">
              <a
                href="mailto:hello@drmayareynolds.com"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Mail size={16} />
                hello@drmayareynolds.com
              </a>
              <a
                href="tel:+13105551234"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Phone size={16} />
                (310) 555-1234
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/80">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>
                  123th Street 45 W<br />
                  Santa Monica, CA 90401
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2 font-body text-sm">
              <a href="#about" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                About Dr. Reynolds
              </a>
              <a href="#services" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Services
              </a>
              <a href="#office" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Our Office
              </a>
              <a href="#faq" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                FAQ
              </a>
              <a href="#contact" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Book Consultation
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-wide py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-primary-foreground/60 font-body text-xs">
            <p>© {currentYear} Dr. Maya Reynolds, PsyD. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-foreground transition-colors">
                Good Faith Estimate
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
