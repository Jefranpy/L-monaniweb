import { motion } from "framer-motion";
import { Utensils, Clock, Heart } from "lucide-react";
import restauranteImg from "@/assets/restaurante.png";

const features = [
  { icon: Utensils, text: "Cocina dominicana & caribeña" },
  { icon: Heart, text: "Ambiente acogedor y moderno" },
  { icon: Clock, text: "Abierto todos los días" },
];

const About = () => (
  <section id="nosotros" className="section-padding max-w-7xl mx-auto">
    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="rounded-2xl overflow-hidden">
          <img
            src={restauranteImg}
            alt="L'Monani Restaurant - Higüey"
            loading="lazy"
            className="w-full h-[400px] md:h-[500px] object-cover"
          />
        </div>
        <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-primary/30 rounded-2xl" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm mb-3 font-body font-medium">Sobre Nosotros</p>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
          Un espacio para <span className="italic gold-gradient-text">disfrutar</span>
        </h2>
        <div className="gold-divider !mx-0 mb-6" />
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
          L'Monani Restaurant es un espacio gastronómico en Higüey donde la cocina dominicana y caribeña
          se fusiona con carnes, mariscos y pizzas en un ambiente acogedor y moderno. Cada plato es una
          celebración del sabor auténtico del Caribe.
        </p>

        <div className="flex flex-col gap-4">
          {features.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-foreground/80">{text}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default About;
