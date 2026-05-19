import { Link } from "wouter";
import { ArrowRight, Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const pricingTiers = [
  {
    category: "City Car",
    price: 200,
    desc: "Ideale per il traffico cittadino. Piccola, economica, sempre parcheggiabile.",
    examples: "Fiat 500, Toyota Yaris, Smart ForTwo",
    features: ["Assicurazione RC inclusa", "Manutenzione inclusa", "Soccorso stradale", "Consegna a domicilio"],
    color: "border-blue-500/30",
    badge: "bg-blue-500/10 text-blue-400",
  },
  {
    category: "Berlina",
    price: 260,
    desc: "Comfort e spazio per chi percorre molti chilometri. La scelta equilibrata.",
    examples: "VW Golf, Seat Leon, Toyota Corolla",
    features: ["Assicurazione RC inclusa", "Manutenzione inclusa", "Soccorso stradale", "Consegna a domicilio", "Navigatore integrato"],
    color: "border-primary/40",
    badge: "bg-primary/10 text-primary",
    highlight: true,
  },
  {
    category: "SUV",
    price: 360,
    desc: "Spazio, sicurezza e stile per la famiglia e i viaggi fuori citta'.",
    examples: "VW T-Roc, Hyundai Tucson, Kia Sportage",
    features: ["Assicurazione RC inclusa", "Manutenzione inclusa", "Soccorso stradale", "Consegna a domicilio", "Navigatore integrato", "Assistenti di guida avanzati"],
    color: "border-cyan-500/30",
    badge: "bg-cyan-500/10 text-cyan-400",
  },
  {
    category: "Minivan",
    price: 420,
    desc: "Per famiglie numerose o chi ha bisogno di trasportare molto.",
    examples: "Ford Galaxy, Renault Espace, Citroen SpaceTourer",
    features: ["Assicurazione RC inclusa", "Manutenzione inclusa", "Soccorso stradale", "Consegna a domicilio", "7 posti", "Portabagagli maxi"],
    color: "border-violet-500/30",
    badge: "bg-violet-500/10 text-violet-400",
  },
];

const comparisons = [
  { feature: "Anticipo iniziale", vertix: false, leasing: true, acquisto: true },
  { feature: "Vincolo pluriennale", vertix: false, leasing: true, acquisto: false },
  { feature: "Assicurazione inclusa", vertix: true, leasing: false, acquisto: false },
  { feature: "Manutenzione inclusa", vertix: true, leasing: false, acquisto: false },
  { feature: "Cambio auto mensile", vertix: true, leasing: false, acquisto: false },
  { feature: "Zero deprezzamento", vertix: true, leasing: true, acquisto: false },
  { feature: "Consegna a domicilio", vertix: true, leasing: false, acquisto: false },
];

const faqs = [
  {
    q: "Quanto dura il contratto minimo?",
    a: "Il contratto ha durata mensile rinnovabile. Puoi disdire con un semplice preavviso di 30 giorni.",
  },
  {
    q: "Quanti km posso percorrere?",
    a: "Il canone base include 1.500 km al mese. Pacchetti extra chilometraggio disponibili su richiesta.",
  },
  {
    q: "L'assicurazione e' sempre inclusa?",
    a: "Si', la RC auto e' sempre inclusa. Polizze kasko e furto/incendio sono disponibili come optional al momento della sottoscrizione.",
  },
  {
    q: "Cosa succede se l'auto si rompe?",
    a: "In caso di guasto, attivi il soccorso stradale incluso nel contratto. Per riparazioni superiori all'ordinaria manutenzione, interveniamo noi senza costi aggiuntivi.",
  },
  {
    q: "Posso cambiare auto prima della scadenza mensile?",
    a: "Il cambio auto e' possibile alla fine di ogni mese contrattuale. Contattaci con almeno 15 giorni di anticipo.",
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
            <h1 className="text-4xl font-extrabold tracking-tight">Canoni mensili chiari e trasparenti</h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
              Nessuna sorpresa. I prezzi mostrati sono indicativi a partire da. IVA esclusa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={tier.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-card border ${tier.color} ${tier.highlight ? "ring-1 ring-primary/30" : ""} relative flex flex-col`}
                data-testid={`pricing-tier-${tier.category.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                    Piu' richiesta
                  </div>
                )}
                <div className="p-6 flex-1">
                  <span className={`inline-block px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${tier.badge} mb-3`}>
                    {tier.category}
                  </span>
                  <div className="mb-1">
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">A partire da</span>
                  </div>
                  <div className="font-extrabold text-4xl text-primary" data-testid={`price-${tier.category}`}>
                    {tier.price}€
                    <span className="text-sm font-normal text-muted-foreground ml-1">/mese</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">+ IVA</p>
                  <p className="mt-4 text-sm text-muted-foreground">{tier.desc}</p>
                  <p className="mt-2 text-xs text-muted-foreground italic">Es: {tier.examples}</p>
                  <ul className="mt-6 space-y-2">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <Check size={12} className="text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 pt-0">
                  <Link
                    href="/contatti"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white text-sm font-bold uppercase tracking-wide hover:bg-primary/90 transition-colors"
                    data-testid={`button-choose-${tier.category}`}
                  >
                    Scegli <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-extrabold tracking-tight">Vertix vs le alternative</h2>
            <p className="mt-3 text-muted-foreground">Confronta il noleggio mensile Vertix con leasing e acquisto tradizionale.</p>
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
      <section className="py-20">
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
