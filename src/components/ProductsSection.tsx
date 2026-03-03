import { motion } from "framer-motion";
import turmericFingers from "@/assets/turmeric-fingers.jpg";
import turmericPowder from "@/assets/turmeric-powder.jpg";

const products = [
  {
    name: "Pasupu Kommulu",
    subtitle: "Dry Turmeric Fingers",
    telugu: "పసుపు కొమ్ములు",
    image: turmericFingers,
    description:
      "Hand-picked, sun-dried turmeric fingers with high curcumin content. Perfect for traditional use and home grinding.",
  },
  {
    name: "Turmeric Powder",
    subtitle: "Premium Ground Turmeric",
    telugu: "పసుపు పొడి",
    image: turmericPowder,
    description:
      "Stone-ground from our finest turmeric roots. Rich golden color, bold flavor, and maximum health benefits.",
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Our Products</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">
            Pure <span className="text-gradient-gold">Golden Goodness</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group rounded-2xl bg-card shadow-card overflow-hidden transition-transform hover:scale-[1.02]"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-sm text-primary font-semibold mb-1">{product.telugu}</p>
                <h3 className="text-2xl font-bold text-foreground mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{product.subtitle}</p>
                <p className="text-muted-foreground leading-relaxed mb-5">{product.description}</p>
                <a
                  href="https://wa.me/919030854213"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-2.5 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-105"
                >
                  🟢 Order Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
