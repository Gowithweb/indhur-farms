import { motion } from "framer-motion";
import heroImage from "@/assets/hero-bg-premium.png";

const HeroSection = () => {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background image with parallax-like effect */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroImage}
          alt="INDHUR FARMS premium turmeric farm"
          className="w-full h-full object-cover brightness-[0.75] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-background" />
      </motion.div>

      {/* Floating particles - refined */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            y: [-20, 20, -20],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.5
          }}
          className="absolute rounded-full bg-primary/20 backdrop-blur-sm"
          style={{
            width: `${10 + (i % 3) * 10}px`,
            height: `${10 + (i % 3) * 10}px`,
            left: `${(i * 13) % 100}%`,
            top: `${(i * 17) % 100}%`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="inline-block mb-8 rounded-full border border-primary/30 bg-white/10 px-6 py-2 text-sm font-bold text-primary-foreground backdrop-blur-md uppercase tracking-[0.3em]"
          >
            🌾 Pure • Organic • Direct
          </motion.div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold text-white leading-[1.1] mb-8 drop-shadow-2xl">
            <span className="block opacity-90">నేరుగా రైతు నుంచి</span>
            <span className="text-gradient-gold animate-golden-shimmer bg-[length:200%_auto]">మీ ఇంటికి</span>
          </h1>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl mb-12">
            <p className="text-xl md:text-2xl text-white/90 font-display italic mb-4">
              "Directly from Farmer to Your Home"
            </p>
            <p className="text-lg text-primary/80 font-medium tracking-widest uppercase mb-8">
              From Our Soil to Your Soul
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/919030854213"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-secondary px-10 py-4 text-lg font-bold text-white shadow-2xl transition-all hover:bg-secondary/90"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <span className="relative flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-white animate-pulse" />
                  Order on WhatsApp
                </span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                href="#products"
                className="inline-flex items-center justify-center rounded-full border-2 border-white/30 px-10 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all shadow-xl"
              >
                Explore Products
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
