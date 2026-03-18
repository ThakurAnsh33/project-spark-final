import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Wrench className="h-4 w-4 text-primary-foreground" />
            </div>
            Community Service Hub
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">
            Connecting communities with trusted local service providers.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-sm text-foreground">Platform</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/services" className="hover:text-foreground transition-colors">Browse Services</Link>
            <Link to="/register" className="hover:text-foreground transition-colors">Become a Provider</Link>
            <Link to="/how-it-works" className="hover:text-foreground transition-colors">How It Works</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-sm text-foreground">Support</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="hover:text-foreground transition-colors cursor-pointer">Help Center</span>
            <span className="hover:text-foreground transition-colors cursor-pointer">Safety</span>
            <span className="hover:text-foreground transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-sm text-foreground">Company</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="hover:text-foreground transition-colors cursor-pointer">About Us</span>
            <span className="hover:text-foreground transition-colors cursor-pointer">Careers</span>
            <span className="hover:text-foreground transition-colors cursor-pointer">Contact</span>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
        © 2026 Community Service Hub. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
