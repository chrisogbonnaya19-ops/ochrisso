import { createFileRoute, Link } from "@tanstack/react-router";
import { Gauge, Wrench, MessageCircle, Lightbulb, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Chris Machine" },
      { name: "description", content: "Car information, vehicle inspection, auto consultation, and car maintenance tips from Chris Machine." },
      { property: "og:title", content: "Services — Chris Machine" },
      { property: "og:description", content: "Car information, vehicle inspection, auto consultation, and maintenance tips." },
    ],
  }),
  component: Services,
});

const services = [
  { icon: Gauge, title: "Car Information", desc: "Get accurate, up-to-date details on makes, models, specs, and market value — so you make decisions you won't regret." },
  { icon: Wrench, title: "Vehicle Inspection", desc: "Comprehensive pre-purchase and routine inspections that surface issues before they become expensive." },
  { icon: MessageCircle, title: "Auto Consultation", desc: "One-on-one expert advice on buying, selling, upgrades, and ownership decisions tailored to your needs." },
  { icon: Lightbulb, title: "Car Maintenance Tips", desc: "Practical, easy-to-follow guidance to keep your vehicle running smoothly and extend its lifespan." },
];

function Services() {
  return (
    <SiteLayout>
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal max-w-3xl mb-16">
            <p className="text-primary text-sm uppercase tracking-widest mb-3">Our Services</p>
            <h1 className="text-5xl md:text-6xl font-display mb-4">Everything your car needs — <span className="text-primary">in one place</span>.</h1>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <div
                key={s.title}
                className="reveal group relative p-10 bg-card border border-border rounded-lg overflow-hidden hover:border-primary transition-all"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 blur-3xl rounded-full group-hover:bg-primary/20 transition-colors" />
                <s.icon className="w-12 h-12 text-primary mb-6" />
                <h3 className="text-2xl mb-3">{s.title}</h3>
                <p className="text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-16 text-center">
            <Link to="/contact" className="btn-primary">Book a Consultation <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
