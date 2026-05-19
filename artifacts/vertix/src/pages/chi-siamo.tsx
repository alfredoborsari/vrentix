import { Link } from "wouter";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";
import { motion } from "framer-motion";

const team = [
  { name: "Marco Bianchi", role: "CEO & Co-fondatore", initial: "MB" },
  { name: "Giulia Rossi", role: "Responsabile Commerciale", initial: "GR" },
  { name: "Luca Ferrari", role: "Responsabile Flotta", initial: "LF" },
  { name: "Sara Conti", role: "Customer Success", initial: "SC" },
];

const values = [
  {
    icon: Target,
    title: "Flessibilita'",
    desc: "Crediamo che la mobilita' non debba vincolarti. Ogni contratto e' pensato per adattarsi alla tua vita, non il contrario.",
  },
  {
    icon: Eye,
    title: "Trasparenza",
    desc: "Nessun costo nascosto, nessuna clausola oscura. Ogni euro nel canone mensile ha una voce chiara e giustificata.",
  },
  {
    icon: Heart,
    title: "Cura del cliente",
    desc: "Siamo persone che lavorano per persone. Il tuo consulente Vertix e' sempre raggiungibile, non un bot.",
  },
];

export default function ChiSiamo() {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="border-b border-border bg-card py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
              Chi siamo
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight max-w-2xl">
              Reinventiamo la mobilita' per i privati
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl text-lg leading-relaxed">
              Vertix nasce dalla convinzione che possedere un'auto non dovrebbe essere l'unica opzione. Che la mobilita' possa essere fluida, senza pensieri, senza sprechi.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-extrabold tracking-tight mb-6">La nostra storia</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Vertix nasce a Milano nel 2021 da un'idea semplice: il noleggio a lungo termine esiste per le aziende, ma i privati vengono spesso dimenticati. O pagano un mutuo per comprare un'auto, o firmano contratti pluriennali di leasing che li vincolano per anni.
                </p>
                <p>
                  Abbiamo costruito un modello diverso. Mensile, flessibile, tutto incluso. Assicurazione, manutenzione, soccorso stradale — nel canone. Cambio auto ogni mese se vuoi. Disdici con 30 giorni di preavviso.
                </p>
                <p>
                  Oggi operiamo su tutto il territorio nazionale con una flotta selezionata di city car, berline, SUV e minivan. Ogni auto viene consegnata a domicilio, revisionata e pronta per la guida.
                </p>
              </div>
              <div className="mt-8 flex gap-8">
                <div>
                  <div className="text-3xl font-extrabold text-primary">2021</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide mt-1">Anno di fondazione</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-primary">1.200+</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide mt-1">Clienti serviti</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-primary">4</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide mt-1">Categorie auto</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border p-8 space-y-2"
            >
              <div className="text-5xl font-black text-primary/10 leading-none">"</div>
              <p className="text-xl font-semibold leading-relaxed text-foreground">
                L'auto che vuoi, quando vuoi, senza le rotture di scatole del possesso.
              </p>
              <p className="text-sm text-muted-foreground mt-4">— Marco Bianchi, CEO Vertix</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-extrabold tracking-tight">I nostri valori</h2>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="font-bold text-base mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-extrabold tracking-tight">Il team</h2>
            <p className="mt-3 text-muted-foreground">Le persone dietro Vertix.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, initial }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border p-6 text-center"
                data-testid={`card-team-${i}`}
              >
                <div className="w-16 h-16 bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 text-primary font-extrabold text-lg">
                  {initial}
                </div>
                <h3 className="font-bold">{name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5 border-t border-border">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight mb-4">Vuoi saperne di piu'?</h2>
          <p className="text-muted-foreground mb-8">Parla con un nostro consulente. Nessun impegno, risposta entro 24 ore.</p>
          <Link
            href="/contatti"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-primary/90 transition-colors"
            data-testid="button-chi-siamo-cta"
          >
            Contattaci <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
