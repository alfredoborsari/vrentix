import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@assets/logo_vrent.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogo", label: "Catalogo" },
  { href: "/prezzi", label: "Prezzi" },
  { href: "/chi-siamo", label: "Chi Siamo" },
  { href: "/contatti", label: "Contatti" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/8 bg-background/60 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center group">
          <img
            src={logo}
            alt="Vrent — Vertix SRL"
            className="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_8px_rgba(37,99,235,0.35)]"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-1" data-testid="nav-desktop">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                location === link.href
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
              data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contatti"
            className="ml-4 px-5 py-2 bg-primary text-white text-sm font-bold uppercase tracking-wide rounded-full hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
            data-testid="nav-cta"
          >
            Richiedi Preventivo
          </Link>
        </nav>

        <button
          className="md:hidden text-foreground p-2 rounded-full hover:bg-white/8 transition-colors"
          onClick={() => setOpen(!open)}
          data-testid="nav-mobile-toggle"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-white/8 bg-background/80 backdrop-blur-2xl px-4 pb-4"
            data-testid="nav-mobile-menu"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-3 text-sm font-medium border-b border-white/5 ${
                  location === link.href ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contatti"
              className="mt-4 block text-center px-5 py-3 bg-primary text-white text-sm font-bold uppercase tracking-wide rounded-full hover:bg-primary/90 transition-colors"
              onClick={() => setOpen(false)}
            >
              Richiedi Preventivo
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
