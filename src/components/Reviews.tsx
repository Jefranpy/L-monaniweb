import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "María G.", text: "Excelente atención y comida deliciosa. El mofongo con camarones es espectacular.", stars: 5 },
  { name: "Carlos R.", text: "Ambiente agradable y mariscos frescos. Uno de los mejores en Higüey.", stars: 5 },
  { name: "Ana P.", text: "La pasta estaba increíble y el servicio muy atento. Volveremos seguro.", stars: 5 },
  { name: "José M.", text: "Gran ambiente, buena música y platos muy bien presentados. Recomendado.", stars: 4 },
];

const Reviews = () => (
  <section id="opiniones" className="section-padding" style={{ background: "var(--dark-gradient)" }}>
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm mb-3 font-medium">Opiniones</p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
          Lo que dicen <span className="italic gold-gradient-text">nuestros clientes</span>
        </h2>
        <div className="gold-divider mb-6" />
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-6 h-6 ${i < 5 ? "text-primary fill-primary" : "text-muted"}`} />
            ))}
          </div>
          <span className="text-2xl font-heading font-bold gold-gradient-text">4.6/5</span>
        </div>
        <p className="text-muted-foreground text-sm">+600 opiniones en Google</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex mb-3">
              {[...Array(5)].map((_, si) => (
                <Star key={si} className={`w-4 h-4 ${si < r.stars ? "text-primary fill-primary" : "text-muted"}`} />
              ))}
            </div>
            <p className="text-foreground/80 text-sm leading-relaxed mb-4 italic">"{r.text}"</p>
            <p className="text-primary font-semibold text-sm">— {r.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
