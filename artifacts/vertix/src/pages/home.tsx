import { Link } from "wouter";
import { ArrowRight, Shield, Clock, ChevronRight, Star, Wrench, Car } from "lucide-react";
import { motion } from "framer-motion";
import { useGetFeaturedCars, useGetStatsSummary } from "@workspace/api-client-react";
import CarCard from "@/components/CarCard";
import heroImage from "@assets/ChatGPT_Image_20_mag_2026,_16_25_51_1779287171150.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function Home() {
  const { data: featured, isLoading: featuredLoading } = useGetFeaturedCars();
  const { data: stats, isLoading: statsLoading } = useGetStatsSummary();

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">
            <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
              <motion.div custom={0} variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                Noleggio a Lungo Termine
              </motion.div>
              <motion.h1 custom={1} variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                La mobilità{" "}
                <span className="text-primary">flessibile</span>{" "}
                pensata per te
              </motion.h1>
              <motion.p custom={2} variants={fadeUp} className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
                Soluzioni di noleggio a lungo termine per privati e professionisti. Canone tutto incluso: assicurazione, manutenzione e soccorso stradale.
              </motion.p>
              <motion.div custom={3} variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/catalogo"
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-primary/90 transition-colors"
                  data-testid="button-hero-catalog"
                >
                  Scopri il catalogo <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contatti"
                  className="flex items-center gap-2 px-6 py-3 border border-border text-foreground font-semibold uppercase tracking-wide text-sm hover:bg-secondary transition-colors"
                  data-testid="button-hero-quote"
                >
                  Richiedi preventivo
                </Link>
              </motion.div>
              <motion.div custom={4} variants={fadeUp} className="mt-10 flex flex-wrap gap-6">
                {[
                  { icon: Star, label: "Anticipo zero disponibile" },
                  { icon: Shield, label: "Assicurazione inclusa" },
                  { icon: Clock, label: "Treno pneumatici incluso" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon size={15} className="text-primary" />
                    {label}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/10 blur-3xl -z-10" />
              <img
                src={heroImage}
                alt="Vertix — Noleggio Auto Mensile"
                className="w-full h-auto object-contain"
                data-testid="img-hero"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="border-y border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {statsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-16 bg-secondary animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6" data-testid="stats-banner">
              {[
                { value: stats?.totalCars ?? 0, label: "Auto disponibili" },
                { value: stats?.categories ?? 0, label: "Categorie" },
                { value: `${stats?.availableCars ?? 0}`, label: "Pronte alla guida" },
                { value: `${stats?.totalQuotes ?? 0}+`, label: "Preventivi inviati" },
              ].map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="text-center"
                >
                  <div className="text-3xl font-extrabold text-primary" data-testid={`stat-value-${i}`}>{value}</div>
                  <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">{label}</div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROMOZIONI DEL MESE */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
              Promozioni del mese
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Le offerte attive ora</h2>
            <p className="mt-2 text-muted-foreground">Due formule pensate per esigenze diverse. Scegli quella giusta per te.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Promo CHtec */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="border border-emerald-500/30 bg-card p-8"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest mb-3">
                    Promo CHtec
                  </span>
                  <h3 className="text-2xl font-extrabold">Anticipo Zero</h3>
                  <p className="text-muted-foreground text-sm mt-1">60 mesi · 12.000 km/anno · IVA esclusa</p>
                </div>
                <Wrench size={32} className="text-emerald-500/40 shrink-0" />
              </div>

              <div className="space-y-3 mb-6">
                {[
                  { name: "Fiat Pandina Mild Hybrid", fuel: "Mild Hybrid", price: 245 },
                  { name: "Kia Picanto", fuel: "Benzina", price: 250 },
                  { name: "Citroën C3 Turbo 100cv", fuel: "Benzina", price: 290 },
                ].map((car) => (
                  <div key={car.name} className="flex items-center justify-between py-3 border-b border-border/50">
                    <div>
                      <span className="font-semibold text-sm">{car.name}</span>
                      <span className="ml-2 text-xs text-muted-foreground">{car.fuel}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-primary font-extrabold">{car.price}€</span>
                      <span className="text-xs text-muted-foreground">/mese + IVA</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                <span className="text-sm font-semibold text-emerald-400">Anticipo zero su tutte le vetture</span>
              </div>

              <Link
                href="/prezzi"
                className="flex items-center justify-center gap-2 w-full py-3 border border-emerald-500/40 text-emerald-400 text-sm font-bold uppercase tracking-wide hover:bg-emerald-500/10 transition-colors"
              >
                Scopri la Promo CHtec <ArrowRight size={14} />
              </Link>
            </motion.div>

            {/* Promo Privati */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="border border-amber-500/30 bg-card p-8"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-widest mb-3">
                    Promo Privati
                  </span>
                  <h3 className="text-2xl font-extrabold">Treno Pneumatici Incluso</h3>
                  <p className="text-muted-foreground text-sm mt-1">48 mesi · 120.000 km totali · IVA inclusa</p>
                </div>
                <Car size={32} className="text-amber-500/40 shrink-0" />
              </div>

              <div className="space-y-3 mb-6">
                {[
                  { name: "Toyota Aygo X Full Hybrid", fuel: "Full Hybrid", price: 340 },
                  { name: "Škoda Kamiq DSG", fuel: "Benzina", price: 399 },
                  { name: "Nissan Juke Hybrid", fuel: "Full Hybrid", price: 475 },
                ].map((car) => (
                  <div key={car.name} className="flex items-center justify-between py-3 border-b border-border/50">
                    <div>
                      <span className="font-semibold text-sm">{car.name}</span>
                      <span className="ml-2 text-xs text-muted-foreground">{car.fuel}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-primary font-extrabold">{car.price}€</span>
                      <span className="text-xs text-muted-foreground">/mese IVA incl.</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 bg-amber-400 rounded-full" />
                <span className="text-sm font-semibold text-amber-400">Anticipo 3.000€ IVA inclusa · Pneumatici inclusi</span>
              </div>

              <Link
                href="/prezzi"
                className="flex items-center justify-center gap-2 w-full py-3 border border-amber-500/40 text-amber-400 text-sm font-bold uppercase tracking-wide hover:bg-amber-500/10 transition-colors"
              >
                Scopri la Promo Privati <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-extrabold tracking-tight">Perché scegliere Vertix</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Il noleggio a lungo termine è la soluzione intelligente per chi vuole guidare senza i costi e i pensieri del possesso.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "Canone tutto incluso",
                desc: "Assicurazione RC, manutenzione ordinaria e straordinaria tutto nel canone mensile. Zero sorprese.",
              },
              {
                icon: Star,
                title: "Treno pneumatici incluso",
                desc: "Con la Promo Privati il cambio gomme stagionale è già compreso. Guidi tutto l'anno senza pensieri.",
              },
              {
                icon: Car,
                title: "Per privati e professionisti",
                desc: "Formule dedicate a clienti privati e a professionisti del settore automotive. Offerta su misura per ogni esigenza.",
              },
              {
                icon: Shield,
                title: "Assicurazione inclusa",
                desc: "RC auto sempre inclusa in tutti i contratti. Polizze kasko e furto disponibili come optional.",
              },
              {
                icon: Clock,
                title: "Consegna rapida",
                desc: "Dalla firma del contratto alla consegna dell'auto in tempi ridotti. Direttamente a casa tua.",
              },
              {
                icon: Wrench,
                title: "Manutenzione coperta",
                desc: "Tagliandi, pneumatici e riparazioni incluse. In caso di guasto il soccorso stradale interviene subito.",
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 border border-border bg-background hover:border-primary/30 transition-colors"
              >
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-primary" />
                </div>
                <h3 className="font-bold text-base mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CARS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-extrabold tracking-tight">Auto in evidenza</h2>
              <p className="mt-2 text-muted-foreground">Le nostre proposte più richieste del momento.</p>
            </motion.div>
            <Link href="/catalogo" className="hidden sm:flex items-center gap-1 text-primary text-sm font-semibold hover:underline" data-testid="link-view-all-cars">
              Vedi tutto <ChevronRight size={16} />
            </Link>
          </div>

          {featuredLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-72 bg-card animate-pulse border border-border" />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured?.map((car, i) => (
                <CarCard key={car.id} car={car} index={i} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center sm:hidden">
            <Link href="/catalogo" className="inline-flex items-center gap-2 px-6 py-3 border border-border text-sm font-bold uppercase tracking-wide hover:bg-secondary transition-colors">
              Vedi tutto il catalogo <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="py-20 bg-primary/5 border-y border-border">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight mb-4">
              Pronto a iniziare?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Compila il modulo e un nostro consulente ti risponderà entro 24 ore con la soluzione più adatta a te.
            </p>
            <Link
              href="/contatti"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-primary/90 transition-colors"
              data-testid="button-bottom-cta"
            >
              Richiedi informazioni ora <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
