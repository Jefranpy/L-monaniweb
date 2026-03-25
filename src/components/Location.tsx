import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

const Location = () => (
  <section id="ubicacion" className="section-padding max-w-7xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-14"
    >
      <p className="text-primary tracking-[0.2em] uppercase text-sm mb-3 font-medium">Encuéntranos</p>
      <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
        Tu mesa te <span className="italic gold-gradient-text">espera</span>
      </h2>
      <div className="gold-divider" />
    </motion.div>

    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl overflow-hidden h-[300px] md:h-full min-h-[350px]"
      >
        <iframe
          title="L'Monani Restaurant ubicación"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.5!2d-68.707!3d18.615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM2JzU0LjAiTiA2OMKwNDInMjUuMiJX!5e0!3m2!1ses!2sdo!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col justify-center gap-8"
      >
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <MapPin className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold mb-1">Dirección</h3>
            <p className="text-muted-foreground">Celina Pellier 9, Higüey 23000, República Dominicana</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold mb-1">Horario</h3>
            <p className="text-muted-foreground">Lunes a domingo: 11:30 a.m. - 10:00 p.m.</p>
            <p className="text-muted-foreground/60 text-sm mt-1 italic">Horarios pueden variar en días feriados</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Phone className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold mb-1">Contacto</h3>
            <p className="text-muted-foreground">(809) 468-1515</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=18.615,-68.707"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold text-center"
          >
            Cómo llegar
          </a>
          <a href="tel:+18094681515" className="btn-primary-glow text-center">
            Llamar ahora
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Location;
