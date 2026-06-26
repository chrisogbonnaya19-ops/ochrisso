import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { brands, cars } from "@/data/cars";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Brands — Chris Machine" },
      { name: "description", content: "Lexus, Mercedes-Benz, and BMW — explore the marques we love." },
    ],
  }),
  component: Brands,
});

function Brands() {
  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="mb-12 max-w-2xl">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">Brands</p>
          <h1 className="text-4xl md:text-5xl mb-3">The world's finest automakers</h1>
          <p className="text-muted-foreground">A curated selection of premium marques, each with decades of engineering heritage.</p>
        </div>

        <div className="grid gap-6 md:gap-8">
          {brands.map((b) => {
            const count = cars.filter((c) => c.brand === b.name).length;
            return (
              <div key={b.name} className="card-elev reveal p-8 md:p-10 grid gap-6 md:grid-cols-[120px_1fr_auto] items-center">
                <div className="w-24 h-24 grid place-items-center rounded-2xl bg-primary/10 text-primary font-display text-5xl">{b.logo}</div>
                <div className="min-w-0">
                  <h2 className="text-2xl md:text-3xl mb-1">{b.name}</h2>
                  <p className="text-sm text-primary italic mb-3">"{b.tagline}"</p>
                  <p className="text-sm text-muted-foreground mb-3">{b.description}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span>Founded {b.founded}</span>
                    <span>·</span>
                    <span>{b.country}</span>
                    <span>·</span>
                    <span>{count} vehicles available</span>
                  </div>
                </div>
                <Link to="/cars" search={{ brand: b.name }} className="btn-primary shrink-0">
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
