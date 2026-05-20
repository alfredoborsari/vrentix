import { Link } from "wouter";
import { ArrowRight, Check, Fuel, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface Car {
  id: number;
  name: string;
  brand?: string;
  model?: string;
  category: string;
  pricePerMonth: number;
  description: string;
  features?: string[];
  imageUrl?: string | null;
  available: boolean;
  featured?: boolean;
  durationMonths?: number | null;
  kmTotal?: number | null;
  anticipo?: number;
  ivaIncluded?: boolean;
  promoTag?: string | null;
  fuelType?: string | null;
  availableFrom?: string | null;
}

const categoryLabels: Record<string, string> = {
  city_car: "City Car",
  berlina: "Berlina",
  suv: "SUV",
  minivan: "Minivan",
};

const categoryColors: Record<string, string> = {
  city_car: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  berlina: "bg-primary/15 text-primary border-primary/30",
  suv: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  minivan: "bg-violet-500/15 text-violet-400 border-violet-500/30",
};

const promoColors: Record<string, string> = {
  chtec: "bg-emerald-600 text-white border-emerald-700",
  privati: "bg-amber-500 text-white border-amber-600",
  segmenti: "bg-sky-600 text-white border-sky-700",
};

const promoLabels: Record<string, string> = {
  chtec: "Promo CHtec",
  privati: "Promo Privati",
  segmenti: "Disponibile",
};

const fuelLabels: Record<string, string> = {
  benzina: "Benzina",
  ibrido: "Full Hybrid",
  mild_hybrid: "Mild Hybrid",
  elettrico: "Elettrico",
};

export default function CarCard({ car, index = 0 }: { car: Car; index?: number }) {
  const kmDisplay = car.kmTotal
    ? car.kmTotal >= 100000
      ? `${(car.kmTotal / 1000).toFixed(0)}.000 km totali`
      : `${car.kmTotal.toLocaleString("it-IT")} km totali`
    : null;

  return (
    <motion.div
      custom={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      className="glass rounded-2xl overflow-hidden flex flex-col group hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
      data-testid={`card-car-${car.id}`}
    >
      {/* Image */}
      <Link href={`/auto/${car.id}`} className="relative aspect-square overflow-hidden block cursor-pointer">
        {car.imageUrl ? (
          <img
            src={car.imageUrl}
            alt={`${car.brand ?? ""} ${car.model ?? car.name}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-secondary to-background flex items-center justify-center">
            <div className="text-6xl font-black text-primary/10 tracking-tight select-none">
              {(car.brand ?? car.name).toUpperCase()}
            </div>
          </div>
        )}
        {car.promoTag && (
          <div className={`absolute top-3 right-3 px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-full border ${promoColors[car.promoTag] ?? "bg-secondary text-foreground border-border"}`}>
            {promoLabels[car.promoTag] ?? car.promoTag}
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-1">
        {/* Category + fuel */}
        <div className="flex items-center gap-2">
          <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold border rounded-full tracking-wide ${categoryColors[car.category] ?? "bg-secondary text-foreground border-border"}`}>
            {categoryLabels[car.category] ?? car.category}
          </span>
          {car.fuelType && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Fuel size={10} />
              {fuelLabels[car.fuelType] ?? car.fuelType}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-bold text-lg text-foreground" data-testid={`text-car-name-${car.id}`}>
          {car.brand ?? ""} {car.model ?? car.name}
        </h3>
        <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{car.description}</p>

        {/* Key contract info */}
        {(car.durationMonths || kmDisplay) && (
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            {car.durationMonths && (
              <span className="flex items-center gap-1">
                <Calendar size={10} />
                {car.durationMonths} mesi
              </span>
            )}
            {kmDisplay && <span>{kmDisplay}</span>}
          </div>
        )}

        {/* Features */}
        <ul className="mt-4 space-y-1">
          {(car.features ?? []).slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check size={11} className="text-primary shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {/* Price */}
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-2xl font-extrabold text-primary" data-testid={`price-car-${car.id}`}>
                {car.pricePerMonth}€
                <span className="text-xs font-normal text-muted-foreground ml-1">/mese</span>
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {car.ivaIncluded ? "IVA inclusa" : "+ IVA"} ·{" "}
                {car.anticipo === 0 ? (
                  <span className="text-emerald-400 font-semibold">Anticipo zero</span>
                ) : (
                  `Anticipo ${car.anticipo?.toLocaleString("it-IT")}€`
                )}
              </div>
            </div>
            <Link
              href={`/auto/${car.id}`}
              className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-xs font-bold uppercase tracking-wide rounded-full hover:bg-primary/90 hover:shadow-md hover:shadow-primary/30 transition-all duration-200 group-hover:gap-2.5"
              data-testid={`button-car-detail-${car.id}`}
            >
              Dettagli <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
