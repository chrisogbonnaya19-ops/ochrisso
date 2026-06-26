import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, X } from "lucide-react";
import { useMemo } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { cars, type Car } from "@/data/cars";

type Search = { ids?: string };

export const Route = createFileRoute("/compare")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    ids: typeof s.ids === "string" ? s.ids : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Compare Cars — Chris Machine" },
      { name: "description", content: "Compare two or more luxury cars side by side — specs, performance, features." },
    ],
  }),
  component: Compare,
});

function Compare() {
  const { ids } = Route.useSearch();
  const navigate = Route.useNavigate();

  const selectedIds = useMemo<string[]>(() => (ids ? ids.split(",").filter(Boolean) : []), [ids]);
  const selected: Car[] = selectedIds
    .map((id) => cars.find((c) => c.id === id))
    .filter((c): c is Car => Boolean(c));

  const add = (id: string) => {
    if (selectedIds.includes(id)) return;
    navigate({ search: { ids: [...selectedIds, id].join(",") } });
  };
  const remove = (id: string) => {
    const next = selectedIds.filter((x: string) => x !== id);
    navigate({ search: next.length ? { ids: next.join(",") } : {} });
  };


  const available = cars.filter((c) => !selectedIds.includes(c.id));

  const rows: { label: string; get: (c: Car) => string | number }[] = [
    { label: "Price", get: (c) => `$${c.price.toLocaleString()}` },
    { label: "Year", get: (c) => c.year },
    { label: "Engine", get: (c) => c.engine },
    { label: "Horsepower", get: (c) => `${c.horsepower} hp` },
    { label: "Torque", get: (c) => c.torque },
    { label: "Fuel Type", get: (c) => c.fuelType },
    { label: "Transmission", get: (c) => c.transmission },
    { label: "Drivetrain", get: (c) => c.drivetrain },
    { label: "Fuel Economy", get: (c) => c.fuelEconomy },
    { label: "Top Speed", get: (c) => c.topSpeed },
    { label: "0–100 km/h", get: (c) => c.acceleration },
    { label: "Warranty", get: (c) => c.warranty },
  ];

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="mb-10 max-w-2xl">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">Compare</p>
          <h1 className="text-4xl md:text-5xl mb-3">Side-by-side comparison</h1>
          <p className="text-muted-foreground">Add two or more cars to compare their specifications, performance, and features.</p>
        </div>

        {selected.length === 0 ? (
          <div className="card-elev p-10 text-center mb-10">
            <p className="text-muted-foreground mb-6">No cars selected yet. Choose from the list below.</p>
          </div>
        ) : (
          <div className="overflow-x-auto mb-12 -mx-6 px-6">
            <table className="w-full min-w-[640px] border-separate border-spacing-0">
              <thead>
                <tr>
                  <th className="text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground py-3 w-40">Spec</th>
                  {selected.map((c) => (
                    <th key={c.id} className="text-left p-3 align-top">
                      <div className="card-elev overflow-hidden">
                        <img src={c.image} alt={c.model} className="w-full aspect-[16/10] object-cover" />
                        <div className="p-4">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div>
                              <p className="text-xs text-primary font-medium">{c.brand}</p>
                              <p className="font-semibold">{c.model}</p>
                            </div>
                            <button onClick={() => remove(c.id)} aria-label={`Remove ${c.model}`} className="w-7 h-7 grid place-items-center rounded-md border border-border hover:border-destructive hover:text-destructive">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <td className="py-3 pr-4 text-sm font-medium text-muted-foreground border-t border-border align-top">{r.label}</td>
                    {selected.map((c) => (
                      <td key={c.id} className="py-3 px-3 text-sm border-t border-border align-top">{r.get(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <h2 className="text-2xl mb-5">Add a car to compare</h2>
        {available.length === 0 ? (
          <p className="text-muted-foreground">All cars are already in your comparison.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {available.map((c) => (
              <button key={c.id} onClick={() => add(c.id)} className="card-elev p-4 text-left flex items-center gap-4 group">
                <img src={c.image} alt="" className="w-20 h-16 object-cover rounded-md shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-primary">{c.brand} · {c.year}</p>
                  <p className="font-medium truncate">{c.model}</p>
                  <p className="text-xs text-muted-foreground">${c.price.toLocaleString()}</p>
                </div>
                <Plus className="w-5 h-5 text-muted-foreground group-hover:text-primary shrink-0" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-10">
          <Link to="/cars" className="btn-outline">Browse all cars</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
