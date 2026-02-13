import { motion } from "framer-motion";
import { IMAGES } from "@/assets/images";
import { cn } from "@/lib/index";
import { Mail, Github, Instagram, Heart } from "lucide-react";
import { SiX } from "react-icons/si";

export default function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Atmospheric Background Smoke */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <img 
          src={IMAGES.HAZY_MOOD_2} 
          alt=""
          className="w-full h-full object-cover mix-blend-overlay grayscale"
        />
      </div>

      <div className="container mx-auto px-6 py-24 relative z-10">
        <motion.div 
          className="max-w-3xl mx-auto"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Header Section */}
          <motion.header variants={fadeInUp} className="mb-20 text-center">
            <h1 className="text-5xl md:text-7xl font-serif italic mb-6 tracking-tighter text-primary">
              The Fog & The Ink
            </h1>
            <div className="h-px w-24 bg-primary/30 mx-auto mb-6" />
            <p className="text-xl font-mono text-muted-foreground uppercase tracking-widest">
              A Digital Journal of Catharsis
            </p>
          </motion.header>

          {/* Main Story Content */}
          <motion.section variants={fadeInUp} className="prose prose-invert max-w-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
              <div className="space-y-6">
                <p className="text-lg leading-relaxed font-serif">
                  I started this site because the thoughts in my head were getting too loud to ignore. 
                  There's a specific kind of clarity that only comes at 3 AM, when the air is thick with smoke 
                  and the world outside has finally gone quiet.
                </p>
                <p className="text-lg leading-relaxed font-serif">
                  This isn't just poetry. It's a raw archive of what it feels like to be human when the filters are off. 
                  It's the space where the 'stoned' haze meets the sharp, painful edge of vulnerability.
                </p>
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
                <img 
                  src={IMAGES.VULNERABLE_3} 
                  alt="Vulnerability"
                  className="w-full h-full object-cover grayscale opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
            </div>

            <div className="bg-secondary/30 backdrop-blur-xl border border-primary/10 rounded-3xl p-8 md:p-12 mb-20">
              <h2 className="text-3xl font-serif italic mb-6 text-primary-foreground/90">
                The Philosophy of Haze
              </h2>
              <p className="text-lg font-serif mb-6 leading-relaxed">
                Why write while high? Because it breaks down the walls. It stops the overthinking, the self-editing, 
                and the performance of 'being okay.' In the haze, the heart speaks without checking with the brain first. 
                The words here are unpolished, often messy, and entirely real.
              </p>
              <div className="font-mono text-sm text-primary/70">
                // Vulnerability is the only currency worth anything here.
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
              <div className="relative aspect-video rounded-2xl overflow-hidden order-2 md:order-1">
                <img 
                  src={IMAGES.WRITING_2} 
                  alt="Writing Session"
                  className="w-full h-full object-cover grayscale opacity-60"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
              </div>
              <div className="space-y-6 order-1 md:order-2">
                <p className="text-lg leading-relaxed font-serif">
                  If you've ever felt like a stranger in your own skin, or if you find yourself 
                  staring at the ceiling wondering if anyone else feels the same weight—this is for you.
                </p>
                <p className="text-lg leading-relaxed font-serif">
                  I'm just a writer, a dreamer, and someone who spends too much time in their own head. 
                  Thanks for stepping into my fog for a moment.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Social / Contact */}
          <motion.footer variants={fadeInUp} className="pt-12 border-t border-border/50 text-center">
            <div className="flex justify-center gap-8 mb-8">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <SiX size={22} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail size={24} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={24} />
              </a>
            </div>
            <p className="text-sm font-mono text-muted-foreground/60">
              Handcrafted with <Heart size={12} className="inline text-destructive mx-1" /> in the Haze. © 2026
            </p>
          </motion.footer>
        </motion.div>
      </div>

      {/* Decorative Smoke Element */}
      <motion.div 
        className="fixed bottom-0 right-0 w-[50vw] h-[50vh] bg-primary/5 rounded-full blur-[120px] -z-10"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}
