import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, Instagram, Facebook, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Chris Machine" },
      { name: "description", content: "Get in touch with Chris Machine — phone, email, and social media." },
      { property: "og:title", content: "Contact Chris Machine" },
      { property: "og:description", content: "Reach out for car information, inspections, and consultations." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="reveal text-center mb-14">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Contact</p>
          <h1 className="text-4xl md:text-5xl mb-4">Let's <span className="text-primary">talk cars</span></h1>
          <p className="text-muted-foreground text-lg">Reach out anytime — we're here to help.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 mb-12">
          <a href="tel:0062840158" className="card-elev reveal group p-7">
            <Phone className="w-9 h-9 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Phone</p>
            <p className="text-xl font-semibold">0062840158</p>
          </a>
          <a href="mailto:ChrisUbornaya19@gmail.com" className="card-elev reveal group p-7">
            <Mail className="w-9 h-9 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Email</p>
            <p className="text-lg font-semibold break-all">ChrisUbornaya19@gmail.com</p>
          </a>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll get back to you shortly."); }}
          className="card-elev p-7 md:p-8 grid gap-4 mb-12"
        >
          <h2 className="text-xl mb-1">Send us a message</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Your name" className="h-11 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary" />
            <input required type="email" placeholder="Email address" className="h-11 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary" />
          </div>
          <input placeholder="Subject" className="h-11 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary" />
          <textarea required placeholder="Your message" rows={5} className="px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary resize-none" />
          <button type="submit" className="btn-primary w-fit">Send message</button>
        </form>

        <div className="text-center">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center justify-center gap-2">
            <MapPin className="w-3 h-3" /> Follow Us
          </p>
          <div className="flex justify-center gap-3">
            <a href="#" aria-label="Instagram" className="w-12 h-12 grid place-items-center border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors rounded-xl">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Facebook" className="w-12 h-12 grid place-items-center border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors rounded-xl">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
