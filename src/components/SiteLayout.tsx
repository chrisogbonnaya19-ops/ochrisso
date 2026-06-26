import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Instagram, Facebook, Mail, Phone } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  useReveal();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="w-8 h-8 grid place-items-center bg-primary text-primary-foreground font-display text-lg rounded">CM</span>
            <span className="font-display text-xl tracking-wider">CHRIS MACHINE</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            className="md:hidden text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-6 py-4 flex flex-col gap-4">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                  activeOptions={{ exact: true }}
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pt-16">{children}</main>

      <footer className="border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 grid place-items-center bg-primary text-primary-foreground font-display text-lg rounded">CM</span>
              <span className="font-display text-xl tracking-wider">CHRIS MACHINE</span>
            </div>
            <p className="text-sm text-muted-foreground">Your trusted automobile partner for information, services, and expert consultation.</p>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-3 text-primary">Contact</h4>
            <a href="tel:0062840158" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-2">
              <Phone className="w-4 h-4" /> 0062840158
            </a>
            <a href="mailto:ChrisUbornaya19@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground break-all">
              <Mail className="w-4 h-4 shrink-0" /> ChrisUbornaya19@gmail.com
            </a>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-3 text-primary">Follow</h4>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-10 h-10 grid place-items-center border border-border hover:bg-primary hover:border-primary transition-colors rounded">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 grid place-items-center border border-border hover:bg-primary hover:border-primary transition-colors rounded">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Chris Machine. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
