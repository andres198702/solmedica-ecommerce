import { motion } from "framer-motion";

export default function FeaturedProducts() {
  const products = [
    {
      img: "/img/camilla.jpg",
      title: "Camillas Hospitalarias",
      desc: "Robustas, seguras y listas para urgencias y hospitalización.",
    },
    {
      img: "/img/silla-ruedas.jpg",
      title: "Sillas de Ruedas",
      desc: "Livianas, plegables y de alta resistencia.",
    },
    {
      img: "/img/monitor.jpg",
      title: "Monitores Multiparámetros",
      desc: "Tecnología confiable para monitoreo crítico.",
    },
  ];

  return (
    <section className="py-16 bg-solYellow/10 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-solBlue mb-10 text-center">
          Productos Destacados
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden"
            >
              <img src={p.img} alt={p.title} className="h-48 w-full object-cover" />

              <div className="p-6">
                <h3 className="text-xl font-semibold text-solBlue">{p.title}</h3>
                <p className="text-gray-600 mt-2">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
