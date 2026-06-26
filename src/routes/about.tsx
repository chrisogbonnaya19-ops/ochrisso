import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import aboutImg from "@/assets/about-garage.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Chris Machine" },
      { name: "description", content: "Chris Machine is your trusted destination for luxury and modern cars — Lexus, Mercedes-Benz, BMW, and more." },
      { property: "og:title", content: "About Chris Machine" },
      { property: "og:description", content: "Driven by passion, powered by expertise." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="reveal">
            <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">About Us</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">Driven by <span className="text-primary">passion</span>, powered by expertise.</h1>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Chris Machine is your trusted destination for luxury and modern cars. We curate the world's finest vehicles from Lexus, Mercedes-Benz, BMW, and other premium marques — paired with the honest information you need to choose with confidence.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From detailed specifications and transparent pricing to expert reviews and side-by-side comparison tools, every feature on this site is built with one goal: to make your next car the right car.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-10">
              <Stat n="3" l="Premium brands" />
              <Stat n="6+" l="Curated cars" />
              <Stat n="100%" l="Verified specs" />
            </div>
          </div>
          <div className="reveal">
            <img src={aboutImg} alt="Luxury car workshop" loading="lazy" className="w-full rounded-xl border border-border" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <p className="text-3xl font-display text-primary">{n}</p>
      <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{l}</p>
    </div>
  );
}
