import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    emoji: "🌱",
    title: "Grown on Our Farm",
    desc: "Turmeric is cultivated naturally on our own farm in Telangana, using traditional methods without chemicals.",
  },
  {
    num: "02",
    emoji: "☀️",
    title: "Sun Dried & Cured",
    desc: "Freshly harvested turmeric is sun-dried for weeks, preserving maximum curcumin and aroma.",
  },
  {
    num: "03",
    emoji: "🔄",
    title: "Cleaned & Processed",
    desc: "Carefully cleaned and stone-ground (for powder) using traditional methods, retaining all natural oils.",
  },
  {
    num: "04",
    emoji: "📦",
    title: "Packed with Care",
    desc: "Hygienically packed in airtight packaging to preserve freshness from farm to your doorstep.",
  },
  {
    num: "05",
    emoji: "🚚",
    title: "Delivered Worldwide",
    desc: "Shipped directly to your home — no middlemen, no markup. Pure turmeric at the best price.",
  },
];

const FarmToHome = () => {
  return (
    <section id="process" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">🚜 Farm to Home</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">
            Our Journey of <span className="text-gradient-gold">Purity</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Every step is handled with care to bring you the most authentic turmeric.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Step {step.num}</p>
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>

                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-card shadow-card border-2 border-primary/30">
                  <span className="text-2xl">{step.emoji}</span>
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FarmToHome;
