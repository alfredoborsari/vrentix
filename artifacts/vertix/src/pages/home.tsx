import { Link } from "wouter";
import { ArrowRight, Euro, RefreshCw, User, Shield, Clock, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useGetFeaturedCars, useGetStatsSummary } from "@workspace/api-client-react";
import CarCard from "@/components/CarCard";
import heroImage from "@assets/ChatGPT_Image_19_mag_2026,_12_51_21_1779187993251.png";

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
                Noleggio Auto Mensile
              </motion.div>
              <motion.h1 custom={1} variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                La mobilità{" "}
                <span className="text-primary">flessibile</span>{" "}
                pensata per te
              </motion.h1>
              <motion.p custom={2} variants={fadeUp} className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
                Nessun anticipo, nessun vincolo a lungo termine. Noleggia l'auto che vuoi a partire da <strong className="text-foreground">200€ al mese + IVA</strong> con assicurazione inclusa.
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
              <motion.div custom={4} variants={fadeUp} className="mt-10 flex gap-6">
                {[
                  { icon: Euro, label: "Da 200€/mese" },
                  { icon: RefreshCw, label: "Formula flessibile" },
                  { icon: Shield, label: "Assicurazione inclusa" },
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

      {/* VALUE PROPS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-extrabold tracking-tight">Perché scegliere Vertix</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Il noleggio mensile è la soluzione intelligente per chi vuole flessibilità senza i costi del possesso.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Euro,
                title: "Canone tutto incluso",
                desc: "Assicurazione RC, manutenzione ordinaria e straordinaria tutto nel canone mensile. Zero sorprese.",
              },
              {
                icon: RefreshCw,
                title: "Cambia auto quando vuoi",
                desc: "Non sei soddisfatto? Cambia categoria o modello alla scadenza mensile. Zero penali.",
              },
              {
                icon: User,
                title: "Solo per privati",
                desc: "Una formula pensata per le esigenze quotidiane delle persone, non delle aziende.",
              },
              {
                icon: Shield,
                title: "Assicurazione inclusa",
                desc: "RC auto sempre inclusa. Polizze kasko e furto disponibili come optional.",
              },
              {
                icon: Clock,
                title: "Pronto in 48 ore",
                desc: "Dalla richiesta alla consegna in soli 2 giorni lavorativi. Direttamente a casa tua.",
              },
              {
                icon: ArrowRight,
                title: "Nessun vincolo pluriennale",
                desc: "Disdici con un semplice preavviso. La libertà di non essere legato per anni.",
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 border border-border bg-card hover:border-primary/30 transition-colors"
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
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-extrabold tracking-tight">Auto in evidenza</h2>
              <p className="mt-2 text-muted-foreground">Le nostre proposte piu' richieste del momento.</p>
            </motion.div>
            <Link href="/catalogo" className="hidden sm:flex items-center gap-1 text-primary text-sm font-semibold hover:underline" data-testid="link-view-all-cars">
              Vedi tutto <ChevronRight size={16} />
            </Link>
          </div>

          {featuredLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-72 bg-background animate-pulse border border-border" />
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
      <section className="py-20 bg-primary/5 border-b border-border">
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
              Compila il modulo e un nostro consulente ti risponderà entro 24 ore con la soluzione piu' adatta a te.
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
