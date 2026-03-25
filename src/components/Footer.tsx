import { Instagram, Phone, MessageCircle } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 px-4">
    <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-start">
      <div>
        <h3 className="font-heading text-2xl gold-gradient-text font-bold mb-3">L'Monani</h3>
        <p className="text-muted-foreground text-sm">Sabor caribeño que enamora.<br />Higüey, República Dominicana.</p>
      </div>

      <div>
        <h4 className="font-heading text-lg font-semibold mb-3">Enlaces</h4>
        <div className="flex flex-col gap-2">
          {["Inicio", "Menú", "Ubicación"].map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace("ú", "u")}`} className="text-muted-foreground hover:text-primary transition-colors text-sm">
              {l}
            </a>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading text-lg font-semibold mb-3">Contacto</h4>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <a href="tel:+18094681515" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Phone className="w-4 h-4" /> (809) 468-1515
          </a>
          <a href="https://wa.me/18094681515" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Instagram className="w-4 h-4" /> Instagram
          </a>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-border text-center">
      <p className="text-muted-foreground/50 text-xs">© {new Date().getFullYear()} L'Monani Restaurant. Todos los derechos reservados.</p>
    </div>
  </footer>
);

export default Footer;
