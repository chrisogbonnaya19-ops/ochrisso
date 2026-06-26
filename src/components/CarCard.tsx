import { Link } from "@tanstack/react-router";
import { Fuel, Gauge, Settings2 } from "lucide-react";
import type { Car } from "@/data/cars";

export function CarCard({ car }: { car: Car }) {
  return (
    <Link
      to="/cars/$carId"
      params={{ carId: car.id }}
      className="card-elev reveal group block overflow-hidden"
    >
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">{car.brand}</span>
          <span className="text-xs text-muted-foreground">{car.year}</span>
        </div>
        <h3 className="text-lg font-semibold mb-1">{car.model}</h3>
        <p className="text-2xl font-display mb-4">${car.price.toLocaleString()}</p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-3">
          <span className="flex items-center gap-1.5"><Fuel className="w-3.5 h-3.5" />{car.fuelType}</span>
          <span className="flex items-center gap-1.5"><Settings2 className="w-3.5 h-3.5" />{car.transmission}</span>
          <span className="flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" />{car.horsepower} hp</span>
        </div>
      </div>
    </Link>
  );
}
