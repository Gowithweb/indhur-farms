import { motion } from "framer-motion";
import founderImg from "@/assets/founder.jpg";

const FounderSection = () => {
  return (
    <section id="founder" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 md:order-1"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-[2rem] transform rotate-3 transition-transform group-hover:rotate-0" />
              <img
                src={founderImg}
                alt="Sanjana Reddy - Founder of INDHUR FARMS"
                className="relative z-10 rounded-[2rem] shadow-2xl w-full max-w-md mx-auto aspect-[4/5] object-cover border-4 border-white"
              />
              <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-2xl shadow-xl hidden lg:block">
                <p className="text-primary font-bold text-xl">Sanjana Reddy</p>
                <p className="text-muted-foreground text-sm uppercase tracking-widest">Founder & Visionary</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-1 md:order-2"
          >
            <span className="inline-block text-secondary font-bold uppercase tracking-[0.3em] mb-4">Our Legacy</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground leading-tight">
              A Vision for <span className="text-gradient-gold">Purity</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                A young woman entrepreneur with a vision — empowering local farmers by connecting them
                directly with families who value pure, organic turmeric. INDHUR FARMS was born from the
                rich soil of Indian farmlands and a deep commitment to quality.
              </p>
              <p>
                Every batch of turmeric is hand-selected, traditionally processed, and delivered with
                the promise of purity. No chemicals. No middlemen. Just golden goodness straight from
                our farms to your heart.
              </p>
            </div>

            <div className="mt-12 p-8 bg-card/30 backdrop-blur-sm rounded-3xl border border-primary/10 relative">
              <span className="absolute -top-6 left-8 text-6xl text-primary/20 font-serif">"</span>
              <p className="italic text-xl text-accent font-medium leading-relaxed relative z-10">
                Empowering Farmers. <span className="text-primary">Nourishing Families.</span>
              </p>
              <div className="mt-4 h-1 w-20 bg-gradient-gold rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
