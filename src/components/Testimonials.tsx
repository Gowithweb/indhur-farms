import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Hyderabad",
    text: "The quality of turmeric is outstanding! You can immediately tell the difference from store-bought. My family loves it.",
    stars: 5,
  },
  {
    name: "Rajesh Kumar",
    location: "Bangalore",
    text: "Pure, fresh and aromatic. INDHUR FARMS turmeric has become a staple in our kitchen. Highly recommended!",
    stars: 5,
  },
  {
    name: "Lakshmi Devi",
    location: "Chennai",
    text: "నేను ఈ పసుపును చాలా ఇష్టపడతాను. నాణ్యత అద్భుతంగా ఉంది. మా కుటుంబం మొత్తం ఇష్టపడుతుంది!",
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">
            What Our <span className="text-gradient-gold">Customers</span> Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-2xl bg-card p-6 shadow-card"
            >
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4 italic">"{t.text}"</p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
