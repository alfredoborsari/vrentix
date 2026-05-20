import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Check, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useGetCar, getGetCarQueryKey } from "@workspace/api-client-react";

const categoryLabels: Record<string, string> = {
  city_car: "City Car",
  berlina: "Berlina",
  suv: "SUV",
  minivan: "Minivan",
};

export default function CarDetail() {
  const params = useParams<{ id: string }>();
  const carId = parseInt(params.id ?? "0", 10);

  const { data: car, isLoading, isError } = useGetCar(carId, {
    query: { enabled: !!carId, queryKey: getGetCarQueryKey(carId) },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isError || !car) {
    return (
      <div className="min-h-screen pt-16 flex flex-col items-center justify-center gap-4">
        <p className="text-lg text-muted-foreground">Auto non trovata.</p>
        <Link href="/catalogo" className="text-primary text-sm font-semibold hover:underline">
          Torna al catalogo
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link href="/catalogo" className="hover:text-foreground transition-colors">Catalogo</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{car.brand} {car.model}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/catalogo" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors" data-testid="link-back-catalog">
          <ArrowLeft size={14} /> Torna al catalogo
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative bg-card border border-border flex items-center justify-center h-72 lg:h-auto overflow-hidden"
          >
            {car.imageUrl ? (
              <img
                src={car.imageUrl}
                alt={`${car.brand ?? ""} ${car.model ?? car.name}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-8xl font-black text-primary/10 tracking-tight select-none">
                {(car.brand ?? car.name).toUpperCase()}
              </div>
            )}
            {car.featured && (
              <div className="absolute top-4 right-4 px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider">
                In evidenza
              </div>
            )}
            {!car.available && (
              <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
                <span className="text-muted-foreground font-bold uppercase tracking-widest">Non disponibile</span>
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <span className="inline-block px-3 py-1 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest mb-4">
              {categoryLabels[car.category] ?? car.category}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight" data-testid="text-car-detail-name">
              {car.brand} {car.model}
            </h1>
            <p className="mt-4 text-muted-foreground leading-relaxed">{car.description}</p>

            {/* Price */}
            <div className="mt-8 p-6 bg-card border border-border">
              <span className="text-xs text-muted-foreground uppercase tracking-widest">Canone mensile a partire da</span>
              <div className="flex items-end gap-2 mt-1">
                <span className="text-5xl font-extrabold text-primary" data-testid="text-car-detail-price">
                  {car.pricePerMonth.toLocaleString("it-IT")}€
                </span>
                <span className="text-muted-foreground mb-1">/mese + IVA</span>
              </div>
            </div>

            {/* Features */}
            {car.features && car.features.length > 0 && (
              <div className="mt-8">
                <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4">Incluso nel canone</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {car.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check size={13} className="text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href={`/contatti?carId=${car.id}`}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-primary/90 transition-colors"
                data-testid="button-request-quote"
              >
                Richiedi Preventivo <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+393758222849"
                className="flex items-center justify-center gap-2 px-6 py-3 border border-border text-foreground font-semibold text-sm hover:bg-secondary transition-colors"
                data-testid="button-call"
              >
                <Phone size={15} /> Chiama ora
              </a>
            </div>

            {/* Quick contact */}
            <p className="mt-4 text-xs text-muted-foreground text-center sm:text-left">
              Oppure scrivi a{" "}
              <a href="mailto:vertix@vertixsrl.it" className="text-primary hover:underline" data-testid="link-email-contact">
                vertix@vertixsrl.it
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
