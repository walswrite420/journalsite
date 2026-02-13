import { motion } from "framer-motion";
import { MapPin, Quote } from "lucide-react";
import { Thought, formatTimestamp, cn } from "@/lib/index";

interface ThoughtCardProps {
  thought: Thought;
}

/**
 * ThoughtCard Component
 * 
 * Displays a stream-of-consciousness thought with a raw, typewriter aesthetic.
 * Emphasizes vulnerability through delicate borders, monospaced typography, 
 * and subtle atmospheric effects that mimic a haze or smoke-filled introspection.
 */
export function ThoughtCard({ thought }: ThoughtCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden group p-6 md:p-8 rounded-lg border border-border/30 bg-card/40 backdrop-blur-md",
        "transition-all duration-500 hover:border-primary/40 hover:bg-card/60 hover:shadow-2xl hover:shadow-primary/5"
      )}
    >
      {/* Atmospheric Smoke Effect (Soft Blur) */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <div className="relative z-10 flex flex-col space-y-5">
        {/* Header Metadata */}
        <header className="flex items-center justify-between border-b border-border/10 pb-3">
          <div className="flex items-center gap-2">
            <Quote className="w-3 h-3 text-primary/40" />
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground/60">
              Raw Monologue
            </span>
          </div>
          <time 
            dateTime={thought.timestamp}
            className="text-[10px] font-mono text-muted-foreground/40"
          >
            {formatTimestamp(thought.timestamp)}
          </time>
        </header>

        {/* Main Thought Content */}
        <main className="relative">
          <p className="font-mono text-sm md:text-base leading-relaxed text-foreground/85 whitespace-pre-wrap italic tracking-tight">
            {thought.content}
            <span className="inline-block w-1.5 h-4 ml-1 bg-primary/30 animate-pulse align-middle" />
          </p>
        </main>

        {/* Footer Metadata (Location) */}
        {thought.location && (
          <footer className="flex items-center gap-2 pt-2">
            <MapPin className="w-3 h-3 text-primary/30" />
            <span className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-widest">
              {thought.location}
            </span>
          </footer>
        )}
      </div>

      {/* Grainy Texture Overlay for a 'Stoned/Vulnerable' Analog Feel */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" />
      
      {/* Bottom accent line that expands on hover */}
      <div className="absolute bottom-0 left-0 h-[1px] bg-primary/30 w-0 group-hover:w-full transition-all duration-700 ease-out" />
    </motion.div>
  );
}
