import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Filter, X } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { CarCard } from "@/components/CarCard";
import { cars, brands } from "@/data/cars";

type Search = {
  brand?: string;
  model?: string;
  year?: string;
  price?: string;
  fuel?: string;
  trans?: string;
};

export const Route = createFileRoute("/cars")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    brand: typeof s.brand === "string" ? s.brand : undefined,
    model: typeof s.model === "string" ? s.model : undefined,
    year: typeof s.year === "string" ? s.year : undefined,
    price: typeof s.price === "string" ? s.price : undefined,
    fuel: typeof s.fuel === "string" ? s.fuel : undefined,
    trans: typeof s.trans === "string" ? s.trans : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Cars — Chris Machine" },
      { name: "description", content: "Browse luxury cars from Lexus, Mercedes-Benz, and BMW with full specifications and pricing." },
    ],
  }),
  component: CarsPage,
});

const YEARS = Array.from({ length: 27 }, (_, i) => 2026 - i);

function CarsPage() {
  const initial = Route.useSearch();
  const [brand, setBrand] = useState(initial.brand ?? "");
  const [model, setModel] = useState(initial.model ?? "");
  const [year, setYear] = useState(initial.year ?? "");
  const [price, setPrice] = useState(initial.price ?? "");
  const [fuel, setFuel] = useState(initial.fuel ?? "");
  const [trans, setTrans] = useState(initial.trans ?? "");

  const filtered = useMemo(() => {
    return cars.filter((c) => {
      if (brand && c.brand !== brand) return false;
      if (model && !c.model.toLowerCase().includes(model.toLowerCase())) return false;
      if (year && c.year !== Number(year)) return false;
      if (price && c.price > Number(price)) return false;
      if (fuel && c.fuelType !== fuel) return false;
      if (trans && c.transmission !== trans) return false;
      return true;
    });
  }, [brand, model, year, price, fuel, trans]);

  const reset = () => { setBrand(""); setModel(""); setYear(""); setPrice(""); setFuel(""); setTrans(""); };

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="mb-10">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">Inventory</p>
          <h1 className="text-4xl md:text-5xl mb-3">Browse the collection</h1>
          <p className="text-muted-foreground">{filtered.length} of {cars.length} vehicles</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="card-elev p-5 h-fit lg:sticky lg:top-20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold"><Filter className="w-4 h-4" /> Filters</h2>
              <button onClick={reset} className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1">
                <X className="w-3 h-3" /> Clear
              </button>
            </div>
            <div className="space-y-3">
              <Field label="Brand"><Select value={brand} onChange={setBrand} options={["", ...brands.map(b => b.name)]} /></Field>
              <Field label="Model">
                <input value={model} onChange={(e) => setModel(e.target.value)} placeholder="Any model" className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary" />
              </Field>
              <Field label="Year"><Select value={year} onChange={setYear} options={["", ...YEARS.map(String)]} /></Field>
              <Field label="Max Price">
                <Select value={price} onChange={setPrice} options={["", "50000", "80000", "100000", "150000"]} format={(v) => v ? `Up to $${Number(v).toLocaleString()}` : "Any price"} />
              </Field>
              <Field label="Fuel Type"><Select value={fuel} onChange={setFuel} options={["", "Petrol", "Diesel", "Hybrid", "Electric"]} /></Field>
              <Field label="Transmission"><Select value={trans} onChange={setTrans} options={["", "Automatic", "Manual", "CVT"]} /></Field>
            </div>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="card-elev p-12 text-center">
                <p className="text-muted-foreground mb-4">No vehicles match your filters.</p>
                <button onClick={reset} className="btn-outline">Clear filters</button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {filtered.map((c) => <CarCard key={c.id} car={c} />)}
              </div>
            )}
            <div className="mt-10 text-center">
              <Link to="/compare" className="btn-outline">Compare cars side-by-side</Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground block mb-1.5">{label}</span>
      {children}
    </label>
  );
}

function Select({ value, onChange, options, format }: { value: string; onChange: (v: string) => void; options: string[]; format?: (v: string) => string }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary">
      {options.map((o) => <option key={o} value={o}>{o === "" ? "Any" : (format ? format(o) : o)}</option>)}
    </select>
  );
}
