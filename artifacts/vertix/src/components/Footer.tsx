import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 flex items-center justify-center bg-primary text-white font-black text-sm" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}>
                V
              </div>
              <span className="font-extrabold text-lg tracking-tight uppercase">VERTIX</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              La formula flessibile di noleggio auto mensile pensata per i privati.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-primary mb-4">Navigazione</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/catalogo", label: "Catalogo Auto" },
                { href: "/prezzi", label: "Prezzi" },
                { href: "/chi-siamo", label: "Chi Siamo" },
                { href: "/contatti", label: "Contatti" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categorie */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-primary mb-4">Categorie</h4>
            <ul className="space-y-2">
              {[
                { label: "City Car", cat: "city_car" },
                { label: "Berlina", cat: "berlina" },
                { label: "SUV", cat: "suv" },
                { label: "Minivan", cat: "minivan" },
              ].map((item) => (
                <li key={item.cat}>
                  <Link href={`/catalogo?category=${item.cat}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-primary mb-4">Contatti</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={14} className="text-primary shrink-0" />
                +39 375 822 2849
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={14} className="text-primary shrink-0" />
                vertix@vertixsrl.it
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin size={14} className="text-primary shrink-0 mt-0.5" />
                Via Largo Marco Gerra 3, 42124 Reggio Emilia
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Vertix S.r.l. — Tutti i diritti riservati. I prezzi si intendono + IVA.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Note Legali</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
