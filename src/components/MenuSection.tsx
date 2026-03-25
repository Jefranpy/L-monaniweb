import { motion } from "framer-motion";
import menuEntradas from "@/assets/menu-entradas.jpg";
import menuMariscos from "@/assets/menu-mariscos.jpg";
import menuCarne from "@/assets/menu-carne.jpg";
import menuPizza from "@/assets/menu-pizza.jpg";
import menuMofongo from "@/assets/menu-mofongo.jpg";
import platoPasta from "@/assets/plato3.png";
import bebida from "@/assets/bebida1.png";

const WHATSAPP_MENU = "https://wa.me/18094681515?text=Hola%2C%20me%20gustar%C3%ADa%20ver%20el%20men%C3%BA%20completo";

interface MenuItem {
  name: string;
  desc: string;
  img: string;
  badge?: string;
}

const categories: { title: string; items: MenuItem[] }[] = [
  {
    title: "Entradas",
    items: [{ name: "Tostones Rellenos", desc: "Crujientes con queso y pollo", img: menuEntradas }],
  },
  {
    title: "Mariscos",
    items: [{ name: "Langosta al Ajillo", desc: "Con mantequilla de ajo y hierbas", img: menuMariscos }],
  },
  {
    title: "Carnes",
    items: [{ name: "Churrasco Premium", desc: "Corte a la parrilla con chimichurri", img: menuCarne }],
  },
  {
    title: "Pizzas",
    items: [{ name: "Pizza Margherita", desc: "Mozzarella fresca y albahaca", img: menuPizza }],
  },
  {
    title: "Mofongos",
    items: [{ name: "Mofongo con Camarones", desc: "El clásico dominicano con camarones al ajillo", img: menuMofongo, badge: "Popular" }],
  },
  {
    title: "Pastas",
    items: [{ name: "Fettuccine con Pollo", desc: "Salsa cremosa con espinaca", img: platoPasta }],
  },
  {
    title: "Bebidas",
    items: [{ name: "Jugos Tropicales", desc: "Maracuyá, chinola y más", img: bebida }],
  },
];

const MenuSection = () => (
  <section id="menu" className="section-padding" style={{ background: "var(--dark-gradient)" }}>
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm mb-3 font-medium">Nuestra Carta</p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
          Sabor <span className="italic gold-gradient-text">Auténtico</span>
        </h2>
        <div className="gold-divider mb-4" />
        <p className="text-muted-foreground max-w-xl mx-auto">Disfruta lo mejor del Caribe en cada bocado</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((cat, ci) =>
          cat.items.map((item, ii) => (
            <motion.div
              key={`${ci}-${ii}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.08 }}
              className="menu-card group"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {item.badge && (
                  <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    ⭐ {item.badge}
                  </span>
                )}
                <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                  {cat.title}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold mb-1">{item.name}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <a href={WHATSAPP_MENU} target="_blank" rel="noopener noreferrer" className="btn-primary-glow inline-block text-base">
          Ver menú completo por WhatsApp
        </a>
      </motion.div>
    </div>
  </section>
);

export default MenuSection;
