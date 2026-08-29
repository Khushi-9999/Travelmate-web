import { Link } from "@tanstack/react-router";
import { MapPin, Instagram, Twitter, Facebook, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="container-tight py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold">
              <MapPin className="h-6 w-6 text-accent-orange" />
              <span className="font-heading">Travel Mate</span>
            </Link>
            <p className="text-sm text-secondary-foreground/80">
              Discover your next adventure with curated destinations, stays, dining, and AI-powered travel planning.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/destinations" className="hover:text-accent-orange transition-colors">Destinations</Link></li>
              <li><Link to="/blogs" className="hover:text-accent-orange transition-colors">Travel Blogs</Link></li>
              <li><Link to="/ai-planner" className="hover:text-accent-orange transition-colors">AI Planner</Link></li>
              <li><Link to="/contact" className="hover:text-accent-orange transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/auth" className="hover:text-accent-orange transition-colors">Sign In</Link></li>
              <li><Link to="/wishlist" className="hover:text-accent-orange transition-colors">Wishlist</Link></li>
              <li><Link to="/profile" className="hover:text-accent-orange transition-colors">Profile</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="rounded-full bg-secondary-foreground/10 p-2 hover:bg-accent-orange hover:text-accent-orange-foreground transition-colors" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-secondary-foreground/10 p-2 hover:bg-accent-orange hover:text-accent-orange-foreground transition-colors" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-secondary-foreground/10 p-2 hover:bg-accent-orange hover:text-accent-orange-foreground transition-colors" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-secondary-foreground/10 p-2 hover:bg-accent-orange hover:text-accent-orange-foreground transition-colors" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-secondary-foreground/10 pt-8 text-sm text-secondary-foreground/70 md:flex-row">
          <p>© {new Date().getFullYear()} Travel Mate. All rights reserved.</p>
          <p>Made for curious travelers.</p>
        </div>
      </div>
    </footer>
  );
}
