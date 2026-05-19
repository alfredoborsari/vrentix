import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { motion } from "framer-motion";
import { useListCars } from "@workspace/api-client-react";
import CarCard from "@/components/CarCard";

const categories = [
  { value: "", label: "Tutti" },
  { value: "city_car", label: "City Car" },
  { value: "berlina", label: "Berlina" },
  { value: "suv", label: "SUV" },
  { value: "minivan", label: "Minivan" },
];

export default function Catalogo() {
  const searchStr = useSearch();
  const params = new URLSearchParams(searchStr);
  const initialCat = params.get("category") ?? "";
  const [activeCategory, setActiveCategory] = useState(initialCat);

  const { data: cars, isLoading } = useListCars(
    activeCategory ? { category: activeCategory } : undefined
  );

  useEffect(() => {
    setActiveCategory(initialCat);
  }, [initialCat]);

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="border-b border-border bg-card py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
              Catalogo
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">Le nostre auto</h1>
            <p className="mt-2 text-muted-foreground">
              Scegli la categoria piu' adatta alle tue esigenze. Tutti i prezzi sono mensili + IVA.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10" data-testid="filter-category">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2 text-sm font-semibold uppercase tracking-wide border transition-colors ${
                activeCategory === cat.value
                  ? "bg-primary text-white border-primary"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
              }`}
              data-testid={`filter-btn-${cat.value || "all"}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Car grid */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 bg-card animate-pulse border border-border" />
            ))}
          </div>
        ) : cars && cars.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="cars-grid">
            {cars.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-muted-foreground" data-testid="empty-cars">
            <p className="text-lg font-medium">Nessuna auto trovata per questa categoria.</p>
            <button
              onClick={() => setActiveCategory("")}
              className="mt-4 text-primary text-sm font-semibold hover:underline"
            >
              Mostra tutte le auto
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
