import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@assets/Progetto_senza_titolo_1779322666308.png";
import logoV from "@assets/Progetto_senza_titolo_(1)_1779324827129.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogo", label: "Catalogo" },
  { href: "/prezzi", label: "Prezzi" },
  { href: "/chi-siamo", label: "Chi Siamo" },
  { href: "/contatti", label: "Contatti" },
];

const ease = [0.32, 0.72, 0, 1] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Glass bar — fades in on scroll */}
        <motion.div
          className="absolute inset-0 border-b border-white/8 bg-background/65 backdrop-blur-2xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.45, ease }}
        />

        <motion.div
          className="px-6 lg:px-8 flex items-center relative"
          animate={{ height: scrolled ? 58 : 96 }}
          transition={{ duration: 0.45, ease }}
        >
          <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
            <div
              className="relative overflow-hidden"
              style={{
                width: scrolled ? 34 : 200,
                height: scrolled ? 34 : 64,
                transition: "width 0.45s cubic-bezier(0.32,0.72,0,1), height 0.45s cubic-bezier(0.32,0.72,0,1)",
              }}
            >
              {/* Full logo */}
              <motion.img
                src={logo}
                alt="Vrent — Vertix SRL"
                animate={{ opacity: scrolled ? 0 : 1 }}
                transition={{ duration: 0.3, ease }}
                className="brightness-0 invert absolute inset-0 w-full h-full object-contain object-left"
              />
              {/* V only */}
              <motion.img
                src={logoV}
                alt="V"
                animate={{ opacity: scrolled ? 1 : 0 }}
                transition={{ duration: 0.3, ease }}
                className="brightness-0 invert absolute inset-0 w-full h-full object-contain object-left"
              />
            </div>
          </Link>

          <button
            className="ml-auto p-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-foreground transition-all duration-200 hover:border-white/20"
            onClick={() => setOpen(!open)}
            data-testid="nav-mobile-toggle"
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-background/90 backdrop-blur-2xl border-l border-white/10 flex flex-col"
              data-testid="nav-mobile-menu"
            >
              <div className="h-20 flex items-center justify-between px-6 border-b border-white/8">
                <img
                  src={logo}
                  alt="Vrent — Vertix SRL"
                  className="h-10 w-auto object-contain brightness-0 invert drop-shadow-[0_0_8px_rgba(37,99,235,0.4)]"
                />
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-foreground transition-all duration-200"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 px-6 py-8 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                      location === link.href
                        ? "text-primary bg-primary/10 border border-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="px-6 pb-10">
                <Link
                  href="/contatti"
                  onClick={() => setOpen(false)}
                  data-testid="nav-cta"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-primary text-white font-bold uppercase tracking-wide text-sm rounded-full hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 transition-all duration-200"
                >
                  Richiedi Preventivo <ArrowRight size={14} />
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
