import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Wind, Feather } from "lucide-react";
import { SiInstagram, SiX } from "react-icons/si";
import { ROUTE_PATHS, cn } from "@/lib/index";
import { IMAGES } from "@/assets/images";
import { springPresets } from "@/lib/motion";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { path: ROUTE_PATHS.HOME, label: "Home" },
    { path: ROUTE_PATHS.POETRY, label: "Poetry" },
    { path: ROUTE_PATHS.THOUGHTS, label: "Thoughts" },
    { path: ROUTE_PATHS.ABOUT, label: "About" },
  ];

  return (
    <div className="relative min-h-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      {/* Atmospheric Background Layers */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-background" />
        <motion.img
          src={IMAGES.SMOKE_BG_1}
          alt=""
          className="absolute inset-0 object-cover w-full h-full opacity-10 mix-blend-screen"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/80" />
      </div>

      {/* Header */}
      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "h-16 bg-background/60 backdrop-blur-xl border-b border-border/50"
            : "h-24 bg-transparent"
        )}
      >
        <div className="container mx-auto px-6 h-full flex items-center justify-between">
          <Link
            to={ROUTE_PATHS.HOME}
            className="flex items-center gap-2 group"
          >
            <div className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Wind className="w-5 h-5 text-primary" />
            </div>
            <span className="font-serif text-xl tracking-widest uppercase text-foreground/90">
              Wal's Writes
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    "font-mono text-sm tracking-tighter transition-all hover:text-primary",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground/80"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={springPresets.gentle}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-2xl md:hidden pt-24 px-6"
          >
            <nav className="flex flex-col gap-8">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        "font-serif text-3xl transition-all",
                        isActive ? "text-primary" : "text-foreground/60"
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            
            <div className="absolute bottom-12 left-6">
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em] mb-4">
                Connect with me
              </p>
              <div className="flex gap-6">
                <SiInstagram className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
                <SiX className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-24 pb-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-border/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Feather className="w-4 h-4 text-primary" />
                <span className="font-serif text-lg tracking-widest uppercase">Wal's Writes</span>
              </div>
              <p className="text-sm text-muted-foreground font-serif italic max-w-xs leading-relaxed">
                "Writing is the only way I can breathe when the air is thick with things unsaid."
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-primary">Journal</span>
              <Link to={ROUTE_PATHS.POETRY} className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Poetry</Link>
              <Link to={ROUTE_PATHS.THOUGHTS} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Unsolicited Thoughts</Link>
              <Link to={ROUTE_PATHS.ABOUT} className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Vulnerability</Link>
            </div>

            <div className="flex flex-col gap-3 md:items-end">
              <span className="font-mono text-xs uppercase tracking-widest text-primary">Socials</span>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <SiX className="w-5 h-5" />
                </a>
              </div>
              <p className="text-[10px] font-mono text-muted-foreground mt-4">
                © 2026 WAL'S WRITES. ALL RIGHTS RESERVED.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Visual Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] z-50" />
    </div>
  );
}
