import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Star, Plus } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { cars, type Car } from "@/data/cars";

export const Route = createFileRoute("/cars/$carId")({
  loader: ({ params }) => {
    const car = cars.find((c) => c.id === params.carId);
    if (!car) throw notFound();
    return { car: car as Car };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.car.brand} ${loaderData.car.model} (${loaderData.car.year}) — Chris Machine` },
      { name: "description", content: loaderData.car.description },
      { property: "og:title", content: `${loaderData.car.brand} ${loaderData.car.model}` },
      { property: "og:description", content: loaderData.car.description },
      { property: "og:image", content: loaderData.car.image },
    ] : [],
  }),
  notFoundComponent: () => (
    <SiteLayout>
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl mb-4">Car not found</h1>
        <Link to="/cars" className="btn-primary">Back to cars</Link>
      </div>
    </SiteLayout>
  ),
  component: CarDetail,
});

function CarDetail() {
  const { car } = Route.useLoaderData() as { car: Car };

  const specs: [string, string | number][] = [
    ["Engine", car.engine],
    ["Horsepower", `${car.horsepower} hp`],
    ["Torque", car.torque],
    ["Fuel Type", car.fuelType],
    ["Transmission", car.transmission],
    ["Drivetrain", car.drivetrain],
    ["Fuel Economy", car.fuelEconomy],
    ["Top Speed", car.topSpeed],
    ["0–100 km/h", car.acceleration],
  ];

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 py-10 md:py-14">
        <Link to="/cars" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to cars
        </Link>

        <div className="grid gap-10 lg:grid-cols-2 mb-16">
          <div className="card-elev overflow-hidden">
            <img src={car.image} alt={`${car.brand} ${car.model}`} className="w-full aspect-[4/3] object-cover" />
          </div>
          <div>
            <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">{car.brand} · {car.year}</p>
            <h1 className="text-4xl md:text-5xl mb-4">{car.model}</h1>
            <p className="text-3xl font-display text-primary mb-6">${car.price.toLocaleString()}</p>
            <p className="text-muted-foreground mb-8 leading-relaxed">{car.description}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/compare" search={{ ids: car.id }} className="btn-primary">
                <Plus className="w-4 h-4" /> Add to compare
              </Link>
              <Link to="/contact" className="btn-outline">Enquire</Link>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          <Card title="Performance & Specs">
            <dl className="divide-y divide-border">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between py-2.5 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card title="Safety">
            <ul className="space-y-2 text-sm">{car.safety.map((s) => <li key={s} className="flex gap-2"><span className="text-primary">•</span>{s}</li>)}</ul>
          </Card>

          <Card title="Interior">
            <ul className="space-y-2 text-sm">{car.interior.map((s) => <li key={s} className="flex gap-2"><span className="text-primary">•</span>{s}</li>)}</ul>
          </Card>

          <Card title="Technology">
            <ul className="space-y-2 text-sm">{car.technology.map((s) => <li key={s} className="flex gap-2"><span className="text-primary">•</span>{s}</li>)}</ul>
          </Card>

          <Card title="Exterior Design">
            <p className="text-sm text-muted-foreground">{car.exterior}</p>
          </Card>

          <Card title="Warranty">
            <p className="text-sm text-muted-foreground">{car.warranty}</p>
          </Card>
        </div>

        <div>
          <h2 className="text-2xl mb-6">Customer Reviews</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {car.reviews.map((r, i) => (
              <div key={i} className="card-elev p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-primary text-primary" />)}
                </div>
                <p className="text-sm mb-3">"{r.comment}"</p>
                <p className="text-xs text-muted-foreground">— {r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-elev p-6">
      <h3 className="text-lg mb-4">{title}</h3>
      {children}
    </div>
  );
}
