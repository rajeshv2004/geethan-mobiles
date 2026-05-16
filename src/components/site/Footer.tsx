import { Link } from "@tanstack/react-router";
import { Smartphone, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-antigravity text-white">
              <Smartphone className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold">Pixel<span className="text-gradient-antigravity">Fix</span></span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            Fast, reliable, trusted mobile phone repairs. Certified technicians and genuine parts since 2014.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/shop" className="hover:text-primary">Shop Phones</Link></li>
            <li><Link to="/booking" className="hover:text-primary">Book Repair</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Screen Replacement</li>
            <li>Battery Replacement</li>
            <li>Water Damage</li>
            <li>Software & Data</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> 12 Tech Lane, Auckland 1010</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +64 9 555 0199</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> hello@pixelfix.co</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} PixelFix. All rights reserved.</p>
          <p>Built with care · Google Antigravity inspired</p>
        </div>
      </div>
    </footer>
  );
}
