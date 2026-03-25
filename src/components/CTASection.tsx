import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_ORDER = "https://wa.me/18094681515?text=Hola%2C%20quiero%20hacer%20un%20pedido";
const WHATSAPP_RESERVE = "https://wa.me/18094681515?text=Hola%2C%20quiero%20reservar%20una%20mesa";

const CTASection = () => (
  <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: "var(--cta-gradient)" }}>
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-secondary blur-[100px]" />
    </div>

    <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <MessageCircle className="w-14 h-14 text-primary mx-auto mb-6" />
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
          Ordena o reserva en <span className="italic gold-gradient-text">segundos</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-10">
          Reserva en segundos · Disfruta lo mejor del Caribe
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={WHATSAPP_ORDER} target="_blank" rel="noopener noreferrer" className="btn-primary-glow text-lg flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Pedir por WhatsApp
          </a>
          <a href={WHATSAPP_RESERVE} target="_blank" rel="noopener noreferrer" className="btn-outline-gold text-lg">
            Reservar mesa
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
