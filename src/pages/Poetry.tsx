import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Feather, Sparkles } from "lucide-react";
import { IMAGES } from "@/assets/images";
import { poems } from "@/data/content";
import { PoemCard } from "@/components/PoemCard";
import { Input } from "@/components/ui/input";
import { springPresets, fadeInUp, staggerContainer, staggerItem } from "@/lib/motion";

export default function Poetry() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPoems = useMemo(() => {
    return poems.filter((poem) =>
      poem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      poem.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      poem.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.HAZY_MOOD_1}
            alt="Hazy Atmosphere"
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springPresets.smooth}
          className="relative z-10 text-center px-4"
        >
          <div className="flex items-center justify-center gap-2 mb-4 text-primary">
            <Feather className="w-5 h-5 opacity-70" />
            <span className="font-mono text-xs uppercase tracking-[0.3em]">The Collection</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif italic mb-6 tracking-tight">
            Poetic Fragments
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto font-sans leading-relaxed">
            A collection of verses written in the quiet hours between midnight and dawn. 
            Raw, unfiltered, and drifting like smoke.
          </p>
        </motion.div>
      </section>

      {/* Filter & Search Bar */}
      <section className="container mx-auto px-4 mb-12">
        <div className="max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springPresets.gentle, delay: 0.2 }}
            className="relative group"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              type="text"
              placeholder="Search by mood, tag, or word..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 py-6 bg-card/50 backdrop-blur-sm border-border/50 rounded-full focus:ring-primary/20 transition-all"
            />
          </motion.div>
        </div>
      </section>

      {/* Poems Grid */}
      <main className="container mx-auto px-4">
        {filteredPoems.length > 0 ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
          >
            {filteredPoems.map((poem) => (
              <motion.div key={poem.id} variants={staggerItem}>
                <PoemCard poem={poem} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <Sparkles className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-xl font-serif italic text-muted-foreground">
              The haze is thick, no poems found here.
            </h3>
            <button 
              onClick={() => setSearchQuery("")}
              className="mt-4 text-sm font-mono text-primary hover:underline"
            >
              Clear search
            </button>
          </motion.div>
        )}
      </main>

      {/* Atmospheric Decoration */}
      <div className="fixed bottom-0 left-0 w-full h-32 pointer-events-none bg-gradient-to-t from-background to-transparent z-10" />
    </div>
  );
}
