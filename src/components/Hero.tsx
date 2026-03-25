import { motion } from "framer-motion";
import heroImg from "@/assets/hero-food.jpg";

const WHATSAPP_URL = "https://wa.me/18094681515?text=Hola%2C%20quiero%20hacer%20una%20reserva%20en%20L'Monani%20Restaurant";

const Hero = () => (
  <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img
      src={heroImg}
      alt="Mofongo con camarones - L'Monani Restaurant"
      width={1920}
      height={1080}
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-primary tracking-[0.3em] uppercase text-sm md:text-base mb-4 font-body font-medium"
      >
        Higüey, República Dominicana
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold mb-4 leading-tight"
      >
        Sabor Caribeño que{" "}
        <span className="gold-gradient-text italic">Enamora</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="text-foreground/70 text-base md:text-xl mb-10 max-w-2xl mx-auto font-body"
      >
        Carnes, mariscos y cocina dominicana en el corazón de Higüey
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary-glow text-base md:text-lg">
          Reservar por WhatsApp
        </a>
        <a href="#menu" className="btn-outline-gold text-base md:text-lg">
          Ver Menú
        </a>
      </motion.div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex justify-center pt-2">
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-1.5 h-1.5 bg-primary rounded-full"
        />
      </div>
    </motion.div>
  </section>
);

export default Hero;
