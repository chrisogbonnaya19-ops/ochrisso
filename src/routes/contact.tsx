import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, Instagram, Facebook } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Chris Machine" },
      { name: "description", content: "Get in touch with Chris Machine for car information, inspections, and consultations." },
      { property: "og:title", content: "Contact Chris Machine" },
      { property: "og:description", content: "Reach out for car information, inspections, and consultations." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="reveal text-center mb-16">
            <p className="text-primary text-sm uppercase tracking-widest mb-3">Contact</p>
            <h1 className="text-5xl md:text-6xl font-display mb-4">Let's <span className="text-primary">talk cars</span>.</h1>
            <p className="text-muted-foreground text-lg">Reach out anytime — we're here to help.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <a href="tel:0062840158" className="reveal group p-8 bg-card border border-border rounded-lg hover:border-primary transition-all">
              <Phone className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Phone</p>
              <p className="text-xl font-medium">0062840158</p>
            </a>
            <a href="mailto:ChrisUbornaya19@gmail.com" className="reveal group p-8 bg-card border border-border rounded-lg hover:border-primary transition-all">
              <Mail className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Email</p>
              <p className="text-lg font-medium break-all">ChrisUbornaya19@gmail.com</p>
            </a>
          </div>

          <div className="reveal mt-12 text-center">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Follow Us</p>
            <div className="flex justify-center gap-4">
              <a href="#" aria-label="Instagram" className="w-12 h-12 grid place-items-center border border-border hover:bg-primary hover:border-primary transition-colors rounded-lg">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Facebook" className="w-12 h-12 grid place-items-center border border-border hover:bg-primary hover:border-primary transition-colors rounded-lg">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
