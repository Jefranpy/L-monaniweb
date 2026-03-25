import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import restauranteImg from "@/assets/restaurante.png";
import plato1 from "@/assets/plato1.png";
import plato2 from "@/assets/plato2.png";
import plato3 from "@/assets/plato3.png";
import bebida1 from "@/assets/bebida1.png";
import heroFood from "@/assets/hero-food.jpg";

const images = [
  { src: heroFood, alt: "Mofongo con camarones" },
  { src: restauranteImg, alt: "Restaurante L'Monani" },
  { src: plato1, alt: "Plato gourmet" },
  { src: plato2, alt: "Cocina caribeña" },
  { src: plato3, alt: "Pasta fresca" },
  { src: bebida1, alt: "Jugo tropical" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="galeria" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm mb-3 font-medium">Galería</p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
          Momentos <span className="italic gold-gradient-text">Únicos</span>
        </h2>
        <div className="gold-divider" />
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`relative overflow-hidden rounded-xl cursor-pointer group ${
              i === 0 ? "col-span-2 row-span-2" : ""
            }`}
            onClick={() => setSelected(i)}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                i === 0 ? "h-64 md:h-[420px]" : "h-40 md:h-[200px]"
              }`}
            />
            <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-300" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
              aria-label="Cerrar"
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
