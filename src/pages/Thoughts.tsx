import React from "react";
import { motion } from "framer-motion";
import { thoughts } from "@/data/content";
import { ThoughtCard } from "@/components/ThoughtCard";
import { IMAGES } from "@/assets/images";
import { springPresets, fadeInUp, staggerContainer, staggerItem } from "@/lib/motion";

/**
 * Thoughts Page
 * A stream-of-consciousness collection of raw, vulnerable snippets.
 * Styled with a smoky atmosphere and typewriter aesthetic.
 */
export default function Thoughts() {
  return (
    <div className="relative min-h-screen">
      {/* Atmospheric Background Overlay */}
      <div className="fixed inset-0 z-0">
        <img
          src={IMAGES.SMOKE_BG_8}
          alt="Smoky background"
          className="w-full h-full object-cover opacity-20 grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-2xl mx-auto"
        >
          {/* Header Section */}
          <motion.header 
            variants={fadeInUp} 
            className="mb-20 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-serif italic mb-6 text-foreground tracking-tight">
              Unsolicited Thoughts
            </h1>
            <p className="text-muted-foreground font-mono text-sm max-w-md mx-auto leading-relaxed">
              Fragments of a mind at 3 AM. Raw, unedited, and drifting like smoke.
              These are the things I think when I'm too tired to be anyone else.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="h-px w-24 bg-primary/30" />
            </div>
          </motion.header>

          {/* Thoughts Stream */}
          <motion.div 
            className="space-y-12"
            variants={staggerContainer}
          >
            {thoughts.map((thought) => (
              <motion.div 
                key={thought.id} 
                variants={staggerItem}
                transition={springPresets.gentle}
              >
                <ThoughtCard thought={thought} />
              </motion.div>
            ))}
          </motion.div>

          {/* Footer Note */}
          <motion.footer 
            variants={fadeInUp}
            className="mt-32 pb-16 text-center"
          >
            <p className="text-xs font-mono text-muted-foreground/40 italic">
              — the stream ends here, for now —
            </p>
          </motion.footer>
        </motion.div>
      </div>

      {/* Floating Smoke Particle Effects (Visual only) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            y: [-20, -100],
            opacity: [0, 0.3, 0],
            scale: [1, 1.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary/5 blur-[100px] rounded-full"
        />
        <motion.div
          animate={{
            y: [-50, -150],
            opacity: [0, 0.2, 0],
            scale: [1, 2],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
            delay: 2,
          }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full"
        />
      </div>
    </div>
  );
}
