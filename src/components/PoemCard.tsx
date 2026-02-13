import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Poem, formatDate, cn } from "@/lib/index";

interface PoemCardProps {
  poem: Poem;
}

/**
 * PoemCard component for displaying individual poems with atmospheric styling.
 * Employs 'Nocturnal Catharsis' design philosophy: deep shadows, glassmorphism, and serif typography.
 */
export function PoemCard({ poem }: PoemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative flex flex-col p-8 md:p-12 rounded-3xl overflow-hidden",
        "bg-card/30 backdrop-blur-2xl border border-border/40",
        "shadow-[0_20px_50px_-12px_color-mix(in_srgb,var(--primary)_15%,transparent)]",
        "hover:shadow-[0_30px_60px_-12px_color-mix(in_srgb,var(--primary)_25%,transparent)]",
        "transition-all duration-700"
      )}
    >
      {/* Atmospheric Smoke Overlay Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-1000 bg-[radial-gradient(circle_at_50%_0%,var(--primary)_0%,transparent_70%)]" />
      
      <div className="absolute top-8 right-10 text-primary/10 group-hover:text-primary/20 transition-colors duration-500">
        <Quote size={64} strokeWidth={1} />
      </div>

      <div className="relative z-10 flex flex-col gap-4">
        <header className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-8 bg-primary/40" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/70">
              {formatDate(poem.date)} • {poem.mood}
            </span>
          </div>
          <h3 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.1] transition-colors group-hover:text-primary/90">
            {poem.title}
          </h3>
        </header>

        <article className="mt-8">
          <p className="font-serif text-xl md:text-2xl text-foreground/85 leading-relaxed whitespace-pre-line italic antialiased">
            {poem.content}
          </p>
        </article>

        <footer className="mt-12 pt-8 border-t border-border/30">
          <div className="flex flex-wrap gap-3">
            {poem.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 text-[11px] font-mono tracking-widest uppercase bg-secondary/40 text-secondary-foreground/80 rounded-full border border-secondary/60 hover:bg-secondary/60 transition-colors cursor-default"
              >
                #{tag}
              </span>
            ))}
          </div>
        </footer>
      </div>

      {/* Subtle bottom glow */}
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
    </motion.div>
  );
}
