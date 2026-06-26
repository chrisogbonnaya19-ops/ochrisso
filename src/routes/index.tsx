import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { CarCard } from "@/components/CarCard";
import { cars, brands } from "@/data/cars";
import heroImg from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chris Machine — Luxury & Modern Cars" },
      { name: "description", content: "Explore Lexus, Mercedes-Benz, BMW and premium vehicles with detailed specs, prices, and reviews." },
      { property: "og:title", content: "Chris Machine — Luxury & Modern Cars" },
      { property: "og:description", content: "Your trusted destination for luxury and modern cars." },
    ],
  }),
  component: Home,
});

const YEARS = Array.from({ length: 27 }, (_, i) => 2026 - i);

function Home() {
  const navigate = useNavigate();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [transmission, setTransmission] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const search: Record<string, string> = {};
    if (brand) search.brand = brand;
    if (model) search.model = model;
    if (year) search.year = year;
    if (price) search.price = price;
    if (fuelType) search.fuel = fuelType;
    if (transmission) search.trans = transmission;
    navigate({ to: "/cars", search });
  };

  const featured = cars.slice(0, 3);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="w-full h-full object-cover opacity-30 dark:opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border border-border bg-card text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-primary" /> Premium automotive marketplace
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-[1.05]">
              Welcome to <span className="text-primary">Chris Machine</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-10">
              Your trusted destination for luxury and modern cars. Explore the latest Lexus, Mercedes-Benz, BMW, and other premium vehicles with detailed specifications, prices, features, and reviews.
            </p>
          </div>

          {/* Search & filters */}
          <form onSubmit={submit} className="card-elev p-5 md:p-6 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
            <Select label="Brand" value={brand} onChange={setBrand} options={["", ...brands.map(b => b.name)]} />
            <input
              placeholder="Model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="h-11 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
            />
            <Select label="Year" value={year} onChange={setYear} options={["", ...YEARS.map(String)]} />
            <Select label="Max Price" value={price} onChange={setPrice} options={["", "50000", "80000", "100000", "150000"]} formatOption={(v) => v ? `Up to $${Number(v).toLocaleString()}` : "Any price"} />
            <Select label="Fuel" value={fuelType} onChange={setFuelType} options={["", "Petrol", "Diesel", "Hybrid", "Electric"]} />
            <div className="grid grid-cols-[1fr_auto] gap-2 md:col-span-1 lg:col-span-1">
              <Select label="Trans." value={transmission} onChange={setTransmission} options={["", "Automatic", "Manual", "CVT"]} />
            </div>
            <button type="submit" className="btn-primary md:col-span-3 lg:col-span-6 h-11">
              <Search className="w-4 h-4" /> Search Cars
            </button>
          </form>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="reveal flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">Featured</p>
            <h2 className="text-3xl md:text-4xl">Hand-picked premium vehicles</h2>
          </div>
          <Link to="/cars" className="btn-outline">View all cars <ArrowRight className="w-4 h-4" /></Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </section>

      {/* Brands */}
      <section className="border-y border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <div className="reveal text-center mb-12">
            <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">Brands</p>
            <h2 className="text-3xl md:text-4xl">The marques we love</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {brands.map((b) => (
              <Link key={b.name} to="/cars" search={{ brand: b.name }} className="card-elev reveal p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 grid place-items-center rounded-2xl bg-primary/10 text-primary font-display text-3xl">
                  {b.logo}
                </div>
                <h3 className="text-xl mb-1">{b.name}</h3>
                <p className="text-sm text-muted-foreground">{b.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Verified specs", desc: "Every vehicle is reviewed against manufacturer data." },
            { icon: Zap, title: "Instant comparison", desc: "Stack any two or more cars side-by-side in seconds." },
            { icon: Sparkles, title: "Expert reviews", desc: "Honest, in-depth opinions from passionate drivers." },
          ].map((f, i) => (
            <div key={f.title} className="reveal p-8 rounded-xl border border-border" style={{ animationDelay: `${i * 0.08}s` }}>
              <f.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function Select({ label, value, onChange, options, formatOption }: { label: string; value: string; onChange: (v: string) => void; options: string[]; formatOption?: (v: string) => string }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      className="h-11 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
    >
      {options.map((o) => (
        <option key={o} value={o}>{o === "" ? `Any ${label.toLowerCase()}` : (formatOption ? formatOption(o) : o)}</option>
      ))}
    </select>
  );
}
