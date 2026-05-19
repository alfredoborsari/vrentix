import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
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
}

const categoryLabels: Record<string, string> = {
  city_car: "City Car",
  berlina: "Berlina",
  suv: "SUV",
  minivan: "Minivan",
};

const categoryColors: Record<string, string> = {
  city_car: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  berlina: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  suv: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  minivan: "bg-violet-500/10 text-violet-400 border-violet-500/20",
};

interface CarCardProps {
  car: Car;
  index?: number;
}

export default function CarCard({ car, index = 0 }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="bg-card border border-border group hover:border-primary/40 transition-all duration-200"
      data-testid={`card-car-${car.id}`}
    >
      {/* Image placeholder */}
      <div className="relative h-44 bg-gradient-to-br from-secondary to-background overflow-hidden flex items-center justify-center">
        <div className="text-6xl font-black text-primary/10 tracking-tight select-none">
          {(car.brand ?? car.name).toUpperCase()}
        </div>
        {car.featured && (
          <div className="absolute top-3 right-3 px-2 py-0.5 bg-primary text-white text-xs font-bold uppercase tracking-wider">
            In evidenza
          </div>
        )}
        {!car.available && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <span className="text-muted-foreground font-bold uppercase text-xs tracking-widest">Non disponibile</span>
          </div>
        )}
      </div>

      <div className="p-5">
        {/* Category badge */}
        <span className={`inline-block px-2 py-0.5 text-xs font-semibold border tracking-wide ${categoryColors[car.category] ?? "bg-secondary text-foreground border-border"}`}>
          {categoryLabels[car.category] ?? car.category}
        </span>

        <h3 className="mt-3 font-bold text-lg text-foreground" data-testid={`text-car-name-${car.id}`}>
          {car.brand ?? ""} {car.model ?? car.name}
        </h3>
        <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{car.description}</p>

        {/* Features */}
        <ul className="mt-4 space-y-1">
          {(car.features ?? []).slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check size={11} className="text-primary shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-wide">Da</span>
            <div className="font-extrabold text-2xl text-primary" data-testid={`text-price-${car.id}`}>
              {car.pricePerMonth.toLocaleString("it-IT")}€
              <span className="text-xs font-normal text-muted-foreground ml-1">/mese</span>
            </div>
            <span className="text-xs text-muted-foreground">+ IVA</span>
          </div>
          <Link
            href={`/auto/${car.id}`}
            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-bold uppercase tracking-wide group-hover:bg-primary/90 transition-colors"
            data-testid={`link-car-detail-${car.id}`}
          >
            Scopri <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
