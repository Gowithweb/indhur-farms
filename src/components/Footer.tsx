import { Instagram, Globe, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 text-accent-foreground">
          {/* Brand */}
          <div>
            <img src="/logo-new.png" alt="INDHUR FARMS" className="h-20 w-auto mb-4 bg-white/10 p-2 rounded-xl backdrop-blur-sm" />
            <p className="text-accent-foreground/70 text-sm leading-relaxed">
              Pure Turmeric. Pure Health.
              <br />
              Golden Goodness from Indian Farms.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-accent-foreground/70">
              <a href="#hero" className="hover:text-primary transition-colors">Home</a>
              <a href="#founder" className="hover:text-primary transition-colors">Our Story</a>
              <a href="#products" className="hover:text-primary transition-colors">Products</a>
              <a href="#benefits" className="hover:text-primary transition-colors">Health Benefits</a>
              <a href="#process" className="hover:text-primary transition-colors">Farm to Home</a>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-semibold mb-3">Our Location</h4>
            <div className="flex items-start gap-2 text-sm text-accent-foreground/70">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
              <p>Nizamabad, Telangana, India</p>
            </div>
            <p className="text-sm text-accent-foreground/70 mt-2">📦 Worldwide Delivery Available</p>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold mb-3">Connect With Us</h4>
            <div className="flex gap-4 mb-4">
              <a
                href="https://www.instagram.com/indhur.farms"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-foreground/10 text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/919030854213"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-foreground/10 text-accent-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Globe className="h-5 w-5" />
              </a>
            </div>
            <a
              href="https://www.instagram.com/indhur.farms"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent-foreground/70 hover:text-primary transition-colors"
            >
              @indhur.farms
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-accent-foreground/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-accent-foreground/50">
          <p>© {new Date().getFullYear()} INDHUR FARMS. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href="https://sivwebai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              SivwebAI
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
