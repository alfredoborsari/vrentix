import { Link } from "wouter";
import { ArrowRight, Check, X, Wrench, Car, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const hiTecCars = [
  {
    name: "Fiat Pandina",
    engine: "Mild Hybrid 1.0 FireFly 65cv Icon",
    fuel: "Mild Hybrid",
    price: 245,
  },
  {
    name: "Kia Picanto",
    engine: "1.0 GDi Urban",
    fuel: "Benzina",
    price: 250,
  },
  {
    name: "Citroën C3",
    engine: "Turbo 100cv Manuale Plus",
    fuel: "Benzina",
    price: 290,
  },
];

const privatiCars = [
  {
    name: "Toyota Aygo X",
    engine: "Hybrid 115e-CVT",
    fuel: "Full Hybrid",
    price: 340,
  },
  {
    name: "Škoda Kamiq",
    engine: "TSI YourWay DSG 85kw",
    fuel: "Benzina",
    price: 399,
  },
  {
    name: "Nissan Juke",
    engine: "1.6 HEV Acenta Auto",
    fuel: "Full Hybrid",
    price: 475,
  },
];

const segmentiCars = [
  {
    name: "FIAT Grande Panda",
    fuel: "Benzina",
    price: 267,
    duration: 60,
    km: 50000,
    anticipo: 2500,
    availableFrom: "AGOSTO 2026",
    colors: "Blu, Nero, Bianco",
  },
  {
    name: "Peugeot 208 II",
    year: "2023",
    fuel: "Benzina",
    price: 260,
    duration: 60,
    km: 50000,
    anticipo: 3000,
    availableFrom: "OTTOBRE 2026",
    colors: "Nero, Grigio, Bianco",
  },
  {
    name: "Alfa Romeo Junior",
    fuel: "Ibrido benzina",
    price: 368,
    duration: 60,
    km: 50000,
    anticipo: 3500,
    availableFrom: "SETTEMBRE 2026",
    colors: "Grigio, Bianco",
  },
  {
    name: "FIAT Doblò",
    year: "2024",
    fuel: "Benzina",
    price: 386,
    duration: 60,
    km: 50000,
    anticipo: 2500,
    availableFrom: "SETTEMBRE 2026",
    colors: "Bianco",
  },
  {
    name: "Mercedes Classe A",
    year: "2023",
    fuel: "Benzina",
    price: 429,
    duration: 60,
    km: 50000,
    anticipo: 4000,
    availableFrom: "LUGLIO 2026",
    colors: "Nero, Bianco, Grigio",
  },
];

const comparisons = [
  { feature: "Assicurazione RC inclusa", vertix: true, leasing: false, acquisto: false },
  { feature: "Manutenzione inclusa", vertix: true, leasing: false, acquisto: false },
  { feature: "Soccorso stradale", vertix: true, leasing: false, acquisto: false },
  { feature: "Treno pneumatici (Promo Privati)", vertix: true, leasing: false, acquisto: false },
  { feature: "Zero deprezzamento", vertix: true, leasing: true, acquisto: false },
  { feature: "Consegna a domicilio", vertix: true, leasing: false, acquisto: false },
  { feature: "IVA inclusa (Promo Privati)", vertix: true, leasing: false, acquisto: false },
];

const faqs = [
  {
    q: "Quanto dura il contratto?",
    a: "I contratti hanno durata standard di 48 mesi (Promo Privati) o 60 mesi (Promo HiTec e Segmenti). Al termine è possibile rinnovare o cambiare vettura.",
  },
  {
    q: "Quanti km posso percorrere?",
    a: "Dipende dalla formula: la Promo HiTec prevede 12.000 km/anno (60.000 totali in 60 mesi); la Promo Privati 120.000 km totali in 48 mesi; i Segmenti 50.000 km totali in 60 mesi.",
  },
  {
    q: "È richiesto un anticipo?",
    a: "La Promo HiTec ha anticipo zero. Le altre formule prevedono un anticipo che va da 2.500€ a 4.000€ a seconda del veicolo scelto.",
  },
  {
    q: "Il prezzo indicato è IVA inclusa o esclusa?",
    a: "Dipende dalla formula. La Promo Privati ha i prezzi IVA inclusa. La Promo HiTec e i Segmenti indicano il canone IVA esclusa (da aggiungere 22%).",
  },
  {
    q: "L'assicurazione è sempre inclusa?",
    a: "Sì, la RC auto è sempre inclusa in tutti i contratti. Polizze kasko e furto/incendio sono disponibili come optional al momento della sottoscrizione.",
  },
  {
    q: "Cosa succede se l'auto si rompe?",
    a: "In caso di guasto attivi il soccorso stradale incluso nel contratto. Le riparazioni rientrano nella manutenzione coperta dal canone.",
  },
];

export default function Prezzi() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="border-b border-border bg-card py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
              Prezzi
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">Promozioni e listino ufficiale</h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
              Canoni chiari e trasparenti. Scegli la formula più adatta alle tue esigenze.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PROMO HICTEC */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="inline-block px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest">
                Promo HiTec
              </span>
              <div className="h-px flex-1 bg-emerald-500/20" />
            </div>
            <div className="flex flex-wrap items-end gap-6">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Anticipo Zero</h2>
                <p className="mt-1 text-muted-foreground">60 mesi · 12.000 km/anno · IVA esclusa</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20">
                <Wrench size={14} className="text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-400">Anticipo zero su tutte le vetture</span>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4">
            {hiTecCars.map((car, i) => (
              <motion.div
                key={car.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-emerald-500/20 bg-card p-6 flex flex-col"
                data-testid={`hictec-car-${i}`}
              >
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{car.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{car.engine}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{car.fuel}</p>
                  <ul className="mt-4 space-y-1.5">
                    {["Anticipo zero", "Assicurazione RC inclusa", "Manutenzione inclusa", "Soccorso stradale"].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Check size={11} className="text-emerald-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-border">
                  <div className="text-3xl font-extrabold text-primary">{car.price}€<span className="text-sm font-normal text-muted-foreground ml-1">/mese</span></div>
                  <div className="text-xs text-muted-foreground mt-0.5">+ IVA · Anticipo zero</div>
                  <Link href="/contatti" className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wide hover:bg-primary/90 transition-colors">
                    Richiedi <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMO PRIVATI */}
      <section className="py-16 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="inline-block px-3 py-1 bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-widest">
                Promo Privati
              </span>
              <div className="h-px flex-1 bg-amber-500/20" />
            </div>
            <div className="flex flex-wrap items-end gap-6">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Treno Pneumatici Incluso</h2>
                <p className="mt-1 text-muted-foreground">48 mesi · 120.000 km totali · IVA inclusa · Anticipo 3.000€</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20">
                <Car size={14} className="text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">Pneumatici inclusi · Anticipo 3.000€ IVA incl.</span>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4">
            {privatiCars.map((car, i) => (
              <motion.div
                key={car.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-amber-500/20 bg-background p-6 flex flex-col"
                data-testid={`privati-car-${i}`}
              >
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{car.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{car.engine}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{car.fuel}</p>
                  <ul className="mt-4 space-y-1.5">
                    {["Treno pneumatici incluso", "Assicurazione RC inclusa", "Manutenzione inclusa", "IVA inclusa", "120.000 km totali"].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Check size={11} className="text-amber-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-border">
                  <div className="text-3xl font-extrabold text-primary">{car.price}€<span className="text-sm font-normal text-muted-foreground ml-1">/mese</span></div>
                  <div className="text-xs text-muted-foreground mt-0.5">IVA inclusa · Anticipo 3.000€</div>
                  <Link href="/contatti" className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wide hover:bg-primary/90 transition-colors">
                    Richiedi <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEGMENTI DISPONIBILI */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="inline-block px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold uppercase tracking-widest">
                Segmenti
              </span>
              <div className="h-px flex-1 bg-sky-500/20" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Disponibilità programmate</h2>
            <p className="mt-1 text-muted-foreground">Vetture in arrivo. Prenota ora il tuo preventivo.</p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="segmenti-table">
              <thead>
                <tr className="border-b border-border bg-card">
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Vettura</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Carburante</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Durata</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Km totali</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Anticipo</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Disponibilità</th>
                  <th className="text-right py-3 px-4 font-bold text-primary">Canone i.e.</th>
                  <th className="py-3 px-4" />
                </tr>
              </thead>
              <tbody>
                {segmentiCars.map((car, i) => (
                  <motion.tr
                    key={car.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="border-b border-border/50 hover:bg-card transition-colors"
                    data-testid={`segmenti-row-${i}`}
                  >
                    <td className="py-4 px-4">
                      <span className="font-semibold">{car.name}</span>
                      {car.year && <span className="ml-1 text-xs text-muted-foreground">{car.year}</span>}
                      <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        <span>{car.colors}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{car.fuel}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="flex items-center justify-center gap-1">
                        <Calendar size={11} className="text-muted-foreground" />
                        {car.duration} mesi
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{car.km.toLocaleString("it-IT")}</td>
                    <td className="py-4 px-4 text-center font-semibold">{car.anticipo.toLocaleString("it-IT")}€</td>
                    <td className="py-4 px-4">
                      <span className="flex items-center gap-1 text-sky-400 text-xs font-semibold">
                        <MapPin size={11} />
                        {car.availableFrom}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-primary font-extrabold text-lg">{car.price}€</span>
                      <span className="text-xs text-muted-foreground">/mese</span>
                    </td>
                    <td className="py-4 px-4">
                      <Link href="/contatti" className="px-3 py-1.5 border border-primary/40 text-primary text-xs font-bold hover:bg-primary/10 transition-colors whitespace-nowrap">
                        Prenota
                      </Link>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">* i.e. = IVA esclusa. Prezzi indicativi. Contattaci per disponibilità aggiornata.</p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16 bg-card border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-extrabold tracking-tight">Vertix vs le alternative</h2>
            <p className="mt-3 text-muted-foreground">Confronta il noleggio a lungo termine Vertix con leasing e acquisto tradizionale.</p>
          </motion.div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="comparison-table">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 font-semibold text-muted-foreground pr-8">Caratteristica</th>
                  <th className="text-center py-3 font-bold text-primary px-4">Vertix</th>
                  <th className="text-center py-3 font-semibold text-muted-foreground px-4">Leasing</th>
                  <th className="text-center py-3 font-semibold text-muted-foreground px-4">Acquisto</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row) => (
                  <tr key={row.feature} className="border-b border-border/50">
                    <td className="py-3 pr-8 text-muted-foreground">{row.feature}</td>
                    <td className="py-3 px-4 text-center">
                      {row.vertix ? <Check size={16} className="text-primary mx-auto" /> : <X size={16} className="text-destructive mx-auto" />}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {row.leasing ? <Check size={16} className="text-muted-foreground mx-auto" /> : <X size={16} className="text-destructive/50 mx-auto" />}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {row.acquisto ? <Check size={16} className="text-muted-foreground mx-auto" /> : <X size={16} className="text-destructive/50 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-extrabold tracking-tight">Domande frequenti</h2>
          </motion.div>
          <div className="space-y-2" data-testid="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border bg-card">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-sm hover:bg-secondary/50 transition-colors"
                  data-testid={`faq-btn-${i}`}
                >
                  {faq.q}
                  <span className="text-primary ml-4">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
