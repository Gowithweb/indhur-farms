import { motion } from "framer-motion";
import farming1 from "@/assets/farming-1.png";
import farming2 from "@/assets/farming-2.jpg";
import farming3 from "@/assets/farming-3.jpg";
import farming4 from "@/assets/farming-4.png";
import farming5 from "@/assets/farming-5.jpg";
import god1 from "@/assets/god-1.jpg";
import god2 from "@/assets/god-2.jpg";
import insta1 from "@/assets/insta-1.jpg";
import insta2 from "@/assets/insta-2.jpg";

const images = [
  { src: farming1, alt: "Turmeric farming", span: "col-span-2 row-span-2" },
  { src: farming2, alt: "Fresh turmeric harvest", span: "" },
  { src: god1, alt: "Traditional blessings", span: "" },
  { src: farming3, alt: "Turmeric roots", span: "" },
  { src: insta1, alt: "INDHUR FARMS products", span: "" },
  { src: farming4, alt: "Farm landscape", span: "col-span-2" },
  { src: god2, alt: "Cultural heritage", span: "" },
  { src: farming5, alt: "Turmeric processing", span: "" },
  { src: insta2, alt: "INDHUR FARMS Instagram", span: "" },
];

const GallerySection = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Gallery</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">
            From Our <span className="text-gradient-gold">Farm</span> & Life
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-6xl mx-auto">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`overflow-hidden rounded-xl ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 min-h-[150px]"
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <a
            href="https://www.instagram.com/indhur.farms/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-6 py-3 text-sm font-semibold text-foreground transition-transform hover:scale-105 shadow-card"
          >
            📸 Follow us on Instagram — @indhur.farms
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
