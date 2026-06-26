import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gauge, Wrench, MessageCircle, Lightbulb } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import heroImg from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chris Machine — Your Trusted Automobile Partner" },
      { name: "description", content: "Premium automobile services, car information, vehicle inspection, and expert auto consultation from Chris Machine." },
      { property: "og:title", content: "Chris Machine — Your Trusted Automobile Partner" },
      { property: "og:description", content: "Premium automobile services, car information, vehicle inspection, and expert auto consultation." },
    ],
  }),
  component: Home,
});

const highlights = [
  { icon: Gauge, title: "Car Information", desc: "Detailed specs and insights." },
  { icon: Wrench, title: "Vehicle Inspection", desc: "Thorough pre-purchase checks." },
  { icon: MessageCircle, title: "Auto Consultation", desc: "Expert advice on demand." },
  { icon: Lightbulb, title: "Maintenance Tips", desc: "Keep your car in shape." },
];

function Home() {
  return (
    <SiteLayout>
      <section className="relative h-[calc(100vh-4rem)] min-h-[600px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="Luxury black sports car"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
          <div className="max-w-2xl">
            <div className="inline-block px-3 py-1 mb-6 border border-primary/40 text-primary text-xs uppercase tracking-widest rounded">
              Premium Automotive
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-display leading-none mb-6">
              Welcome to <span className="text-primary">Chris Machine</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg">
              Your Trusted Automobile Partner.
            </p>
            <Link to="/contact" className="btn-primary">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal max-w-2xl mb-16">
            <p className="text-primary text-sm uppercase tracking-widest mb-3">What We Offer</p>
            <h2 className="text-4xl md:text-5xl font-display">Built for drivers who demand more.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <div
                key={h.title}
                className="reveal group p-8 bg-card border border-border rounded-lg hover:border-primary transition-all hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <h.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl mb-2">{h.title}</h3>
                <p className="text-sm text-muted-foreground">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-card border-y border-border">
        <div className="reveal max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-display mb-6">Drive with <span className="text-primary">confidence</span>.</h2>
          <p className="text-muted-foreground mb-10 text-lg">Whether you're buying, maintaining, or simply curious, Chris Machine has you covered.</p>
          <Link to="/services" className="btn-outline">Explore Services</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
