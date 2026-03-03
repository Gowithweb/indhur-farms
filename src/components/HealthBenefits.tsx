import { motion } from "framer-motion";
import { Dna, Shield, Leaf, Heart, Brain, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: Dna,
    title: "Rich in Curcumin",
    desc: "The active compound in turmeric with powerful anti-inflammatory and antioxidant properties.",
    emoji: "🧬"
  },
  {
    icon: Shield,
    title: "Boosts Immunity",
    desc: "Traditional Ayurvedic remedy used for centuries to strengthen the body's natural defenses.",
    emoji: "🛡️"
  },
  {
    icon: Leaf,
    title: "Phytonutrients",
    desc: "Packed with plant-based nutrients that support overall health and cellular function.",
    emoji: "🌿"
  },
  {
    icon: Heart,
    title: "Anti-Inflammatory",
    desc: "Natural relief for joints and inflammation — nature's most powerful golden spice.",
    emoji: "💛"
  },
  {
    icon: Brain,
    title: "Brain Health",
    desc: "Supports cognitive function and may help protect against age-related decline.",
    emoji: "🧠"
  },
  {
    icon: Sparkles,
    title: "Skin & Glow",
    desc: "Used in Indian beauty rituals for centuries for radiant, healthy skin.",
    emoji: "✨"
  },
];

const HealthBenefits = () => {
  return (
    <section id="benefits" className="py-20 md:py-32 bg-gradient-warm overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-secondary/80">Premium Quality</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-foreground leading-tight">
            The <span className="text-gradient-gold">Golden Spice</span> of Wellness
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-xl md:text-2xl font-display italic text-accent font-medium leading-relaxed">
              ఇతర రంగురంగుల మొక్కల ఆధారిత ఆహారాల మాదిరిగానే, పసుపులో ఫైటోన్యూట్రియెంట్లు పుష్కలంగా ఉంటాయి.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Like other colorful plant-based foods, turmeric is rich in phytonutrients that support your health.
            </p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative rounded-3xl bg-card/50 backdrop-blur-sm p-8 text-center border border-primary/10 shadow-card transition-all hover:bg-card hover:shadow-warm hover:border-primary/30"
            >
              <div className="absolute -top-4 -right-4 text-4xl transform rotate-12 transition-transform group-hover:rotate-0">
                {b.emoji}
              </div>
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/20 transition-colors group-hover:bg-primary/30">
                <b.icon className="h-10 w-10 text-primary animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4 font-display">{b.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-balance">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthBenefits;

