import { Link } from "react-router-dom";
import { Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <img src={logo} alt="Sustainabylt" className="h-10 mb-4" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Based in Albury/Wodonga, a family-owned company since 2006. Construction is in our DNA — third generation builders & plumbers.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg uppercase tracking-wider text-primary mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Home</Link>
              <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sm">About</Link>
              <Link to="/projects" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Projects</Link>
              <Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Contact</Link>
            </nav>
          </div>

          {/* Head Office */}
          <div>
            <h4 className="font-heading text-lg uppercase tracking-wider text-primary mb-4">Head Office</h4>
            <p className="text-muted-foreground text-sm">By Appointment Only</p>
            <p className="text-muted-foreground text-sm">1/330 Kiewa St,</p>
            <p className="text-muted-foreground text-sm">Albury, NSW 2640</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg uppercase tracking-wider text-primary mb-4">Contact</h4>
            <p className="text-muted-foreground text-sm">Alex: 0438 122 185</p>
            <p className="text-muted-foreground text-sm">David: 0417 474 040</p>
            <p className="text-muted-foreground text-sm mt-2">PO Box 103, Albury NSW 2640</p>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8">
          <div className="text-center text-muted-foreground text-xs space-y-1">
            <p>SUSTAINABYLT PTY LTD</p>
            <p>ACN: 665 988 232 / ABN: 69 665 988 232</p>
            <p>Licence: VIC CCB-L 100021, DBU 41470, PIC 50062; NSW 451063C</p>
            <p className="mt-2">© 2024 by Sustainabylt</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
