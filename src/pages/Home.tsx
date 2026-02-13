import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Feather, Wind, Coffee } from "lucide-react";
import { Link } from "react-router-dom";
import { IMAGES } from "@/assets/images";
import { ROUTE_PATHS } from "@/lib/index";
import { poems, thoughts } from "@/data/content";
import { PoemCard } from "@/components/PoemCard";
import { ThoughtCard } from "@/components/ThoughtCard";
import { Button } from "@/components/ui/button";

const Home = () => {
  const latestPoems = poems.slice(0, 2);
  const latestThoughts = thoughts.slice(0, 3);

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.SMOKE_BG_4}
            alt="Smoke Haze"
            className="w-full h-full object-cover opacity-40 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto"
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary/80 mb-6 block">
              Established 2026 — Midnight Archives
            </span>
            <h1 className="font-serif italic text-5xl md:text-7xl lg:text-8xl mb-8 leading-[1.1] text-foreground">
              Wals Writes <br />
              <span className="text-muted-foreground/40">in the Haze.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-sans max-w-xl mx-auto mb-10 leading-relaxed">
              A digital journal of unsolicited thoughts, vulnerable poetry, and
              the words that only surface when the air is thick with smoke.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
              >
                <Link to={ROUTE_PATHS.POETRY}>
                  Read Poetry <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="rounded-full px-8 text-foreground/80 hover:text-foreground hover:bg-white/5 transition-all"
              >
                <Link to={ROUTE_PATHS.THOUGHTS}>Stream of Consciousness</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
            Scroll to inhale
          </span>
        </motion.div>
      </section>

      {/* Latest Poetry Section */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-primary mb-4">
              <Feather size={20} />
              <span className="font-mono text-sm tracking-widest uppercase">The Verse</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl italic mb-4">Latest Fragments</h2>
            <p className="text-muted-foreground">
              Structured vulnerability captured in moments of quiet clarity. 
              These are the rhythms of a restless mind.
            </p>
          </div>
          <Link
            to={ROUTE_PATHS.POETRY}
            className="group flex items-center gap-2 text-sm font-mono uppercase tracking-widest hover:text-primary transition-colors"
          >
            View Archive
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {latestPoems.map((poem, idx) => (
            <motion.div
              key={poem.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
            >
              <PoemCard poem={poem} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Atmospheric Break */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.WRITING_3}
            alt="Atmospheric Writing"
            className="w-full h-full object-cover grayscale opacity-10"
          />
        </div>
        <div className="container relative z-10 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Wind className="mx-auto text-primary/30 mb-8" size={40} strokeWidth={1} />
            <blockquote className="font-serif text-2xl md:text-3xl italic leading-relaxed text-foreground/80">
              "The air is heavy, the mind is light, and the words are finally beginning to weigh enough to stay on the page."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Thoughts Section */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-primary mb-4">
              <Coffee size={20} />
              <span className="font-mono text-sm tracking-widest uppercase">The Stream</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl italic mb-4">Unsolicited Thoughts</h2>
            <p className="text-muted-foreground">
              Raw, unedited, and often high. The digital equivalent of scribbling on the back of a receipt at 4 AM.
            </p>
          </div>
          <Link
            to={ROUTE_PATHS.THOUGHTS}
            className="group flex items-center gap-2 text-sm font-mono uppercase tracking-widest hover:text-primary transition-colors"
          >
            Dive Deeper
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestThoughts.map((thought, idx) => (
            <motion.div
              key={thought.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
            >
              <ThoughtCard thought={thought} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Vulnerable Footer Teaser */}
      <section className="container mx-auto px-4 mt-12">
        <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-[2rem] p-12 md:p-20 overflow-hidden relative group">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px] group-hover:bg-primary/10 transition-colors duration-1000" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h3 className="font-serif text-3xl md:text-4xl mb-6">
                About the <span className="italic">Ghost</span> Behind the Pen
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                I don't write because I have something to say. I write because I have something to breathe. 
                This space is a collection of my most honest failures and accidental beauties.
              </p>
              <Button asChild variant="outline" className="rounded-full px-8 hover:bg-primary/10">
                <Link to={ROUTE_PATHS.ABOUT}>Read My Story</Link>
              </Button>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/5 shadow-2xl grayscale contrast-125">
                <img 
                  src={IMAGES.VULNERABLE_1} 
                  alt="Vulnerability"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[3000ms]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
