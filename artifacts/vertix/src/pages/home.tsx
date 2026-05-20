import { Link } from "wouter";
import { ArrowRight, Shield, Clock, ChevronRight, Star, Wrench, Car } from "lucide-react";
import { motion } from "framer-motion";
import { useGetFeaturedCars, useGetStatsSummary } from "@workspace/api-client-react";
import CarCard from "@/components/CarCard";
import heroImage from "@assets/ChatGPT_Image_20_mag_2026,_23_17_00_1779311833889.png";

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
        <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-primary/3 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">
            <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
              <motion.div custom={0} variants={fadeUp} className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/50 bg-primary/15 text-primary text-sm font-bold uppercase tracking-wider mb-6 shadow-md shadow-primary/20">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Noleggio a Lungo Termine
              </motion.div>
              <motion.h1 custom={1} variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                L'auto giusta,{" "}
                <span className="text-primary">senza pensieri</span>
              </motion.h1>
              <motion.p custom={2} variants={fadeUp} className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
                Soluzioni di <span className="font-semibold text-foreground">noleggio a lungo termine</span> per <span className="font-semibold text-foreground">privati</span> e <span className="font-semibold text-foreground">professionisti</span>. Canone tutto incluso: assicurazione, manutenzione e soccorso stradale.
              </motion.p>
              <motion.div custom={3} variants={fadeUp} className="mt-8 flex flex-col gap-3">
                <Link
                  href="/catalogo"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white font-bold uppercase tracking-wide text-sm rounded-full hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 transition-all duration-200"
                  data-testid="button-hero-catalog"
                >
                  Scopri il catalogo <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contatti"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 border border-border/60 bg-white/5 text-foreground font-semibold uppercase tracking-wide text-sm rounded-full hover:bg-white/10 hover:border-border transition-all duration-200"
                  data-testid="button-hero-quote"
                >
                  Richiedi preventivo
                </Link>
              </motion.div>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/15 blur-3xl -z-10 rounded-full" />
              <img
                src={heroImage}
                alt="Vertix — Noleggio Auto Mensile"
                className="w-full h-auto object-contain rounded-3xl"
                data-testid="img-hero"
              />
            </motion.div>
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
                <div key={i} className="h-72 glass rounded-2xl animate-pulse" />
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
            <Link href="/catalogo" className="inline-flex items-center gap-2 px-6 py-3 border border-border/60 bg-white/5 text-sm font-bold uppercase tracking-wide rounded-full hover:bg-white/10 transition-all duration-200">
              Vedi tutto il catalogo <ArrowRight size={14} />
            </Link>
          </div>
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
              Il noleggio a lungo termine è la soluzione intelligente per chi vuole guidare senza i costi e i pensieri del possesso.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                className="glass rounded-2xl p-6 hover:border-primary/30 hover:shadow-md hover:shadow-primary/8 transition-all duration-300"
              >
                <div className="w-11 h-11 bg-primary/12 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={19} className="text-primary" />
                </div>
                <h3 className="font-bold text-base mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-primary text-xs font-semibold uppercase tracking-widest mb-4">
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
              className="glass rounded-2xl p-8 border-emerald-500/20 hover:border-emerald-500/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest rounded-full mb-3">
                    Promo CHtec
                  </span>
                  <h3 className="text-2xl font-extrabold">Anticipo Zero</h3>
                  <p className="text-muted-foreground text-sm mt-1">60 mesi · 12.000 km/anno · IVA esclusa</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                  <Wrench size={22} className="text-emerald-400" />
                </div>
              </div>

              <div className="space-y-1 mb-6">
                {[
                  { name: "Fiat Pandina Mild Hybrid", fuel: "Mild Hybrid", price: 245 },
                  { name: "Kia Picanto", fuel: "Benzina", price: 250 },
                  { name: "Citroën C3 Turbo 100cv", fuel: "Benzina", price: 290 },
                ].map((car) => (
                  <div key={car.name} className="flex items-center justify-between py-3 border-b border-border/40">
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
                className="flex items-center justify-center gap-2 w-full py-3 border border-emerald-500/40 text-emerald-400 text-sm font-bold uppercase tracking-wide rounded-full hover:bg-emerald-500/10 transition-all duration-200"
              >
                Scopri la Promo CHtec <ArrowRight size={14} />
              </Link>
            </motion.div>

            {/* Promo Privati */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 border-amber-500/20 hover:border-amber-500/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-widest rounded-full mb-3">
                    Promo Privati
                  </span>
                  <h3 className="text-2xl font-extrabold">Treno Pneumatici Incluso</h3>
                  <p className="text-muted-foreground text-sm mt-1">48 mesi · 120.000 km totali · IVA inclusa</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center">
                  <Car size={22} className="text-amber-400" />
                </div>
              </div>

              <div className="space-y-1 mb-6">
                {[
                  { name: "Toyota Aygo X Full Hybrid", fuel: "Full Hybrid", price: 340 },
                  { name: "Škoda Kamiq DSG", fuel: "Benzina", price: 399 },
                  { name: "Nissan Juke Hybrid", fuel: "Full Hybrid", price: 475 },
                ].map((car) => (
                  <div key={car.name} className="flex items-center justify-between py-3 border-b border-border/40">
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
                className="flex items-center justify-center gap-2 w-full py-3 border border-amber-500/40 text-amber-400 text-sm font-bold uppercase tracking-wide rounded-full hover:bg-amber-500/10 transition-all duration-200"
              >
                Scopri la Promo Privati <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 text-center relative">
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
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm rounded-full hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 transition-all duration-200"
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
