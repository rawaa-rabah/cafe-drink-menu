import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative w-full h-[75vh] md:h-[85vh] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/src/assets/videos/coffee-intro.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-cream/70 text-xs tracking-[0.3em] uppercase mb-4"
          >
            Crafted Fresh Daily
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="font-display font-medium text-4xl md:text-6xl text-cream mb-4 leading-tight"
          >
            Drink Something
            <br />
            You'll Love.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cream/80 text-sm md:text-base mb-8 max-w-md"
          >
            Discover your next favorite drink, crafted with care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/menu"
              className="flex items-center gap-2 bg-cream text-dark text-sm px-6 py-3 rounded-full hover:scale-105 transition-transform duration-300"
            >
              Explore Menu
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/find-my-drink"
              className="flex items-center gap-2 bg-transparent border border-cream text-cream text-sm px-6 py-3 rounded-full hover:bg-cream/10 hover:scale-105 transition-all duration-300"
            >
              <Sparkles size={16} />
              Find My Drink
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Build Your Own */}
      <section className="bg-cream py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-3">
            Make It Yours
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-dark mb-4 leading-tight">
            Build Your Own Drink
          </h2>
          <p className="text-muted text-sm md:text-base mb-8 leading-relaxed max-w-lg mx-auto">
            Choose your base, pick a flavor, and finish it with your
            favorite topping — a drink designed by you, for you.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8 text-xs text-muted">
            <span className="border border-accent/30 rounded-full px-4 py-1.5">1. Base</span>
            <span className="border border-accent/30 rounded-full px-4 py-1.5">2. Flavor</span>
            <span className="border border-accent/30 rounded-full px-4 py-1.5">3. Toppings</span>
          </div>

          <Link
            to="/build-your-own"
            className="inline-flex items-center gap-2 bg-dark text-cream text-sm px-7 py-3.5 rounded-full hover:scale-105 transition-transform duration-300"
          >
            Start Creating
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}