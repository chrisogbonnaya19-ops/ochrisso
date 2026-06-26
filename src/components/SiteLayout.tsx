import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Instagram, Facebook, Mail, Phone } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Cars" },
  { to: "/brands", label: "Brands" },
  { to: "/compare", label: "Compare" },
  { to: "/news", label: "News" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  useReveal();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/75 border-b border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 grid place-items-center bg-primary text-primary-foreground font-display text-lg rounded-lg">CM</span>
            <span className="font-display text-lg tracking-tight hidden sm:inline">Chris Machine</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-7">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              className="lg:hidden w-10 h-10 grid place-items-center rounded-lg border border-border"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="px-6 py-4 flex flex-col gap-1">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="py-2 text-sm font-medium text-muted-foreground hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                  activeOptions={{ exact: n.to === "/" }}
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pt-16">{children}</main>

      <footer className="border-t border-border bg-card/50 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 grid place-items-center bg-primary text-primary-foreground font-display text-lg rounded-lg">CM</span>
              <span className="font-display text-xl">Chris Machine</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Your trusted destination for luxury and modern cars. Explore Lexus, Mercedes-Benz, BMW and more with detailed specs, prices, and reviews.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Contact</h4>
            <a href="tel:0062840158" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-2">
              <Phone className="w-4 h-4" /> 0062840158
            </a>
            <a href="mailto:ChrisUbornaya19@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary break-all">
              <Mail className="w-4 h-4 shrink-0" /> ChrisUbornaya19@gmail.com
            </a>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Follow</h4>
            <div className="flex gap-2">
              <a href="#" aria-label="Instagram" className="w-10 h-10 grid place-items-center border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors rounded-lg">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 grid place-items-center border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors rounded-lg">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Chris Machine. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
