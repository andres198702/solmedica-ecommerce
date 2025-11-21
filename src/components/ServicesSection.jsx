import { motion } from "framer-motion";
import { FaTools, FaHeartbeat, FaStethoscope, FaTruck } from "react-icons/fa";

export default function ServicesSection() {
  const services = [
    {
      icon: <FaTools size={40} className="text-solTurqDark" />,
      title: "Mantenimiento Biomédico",
      desc: "Correctivo, preventivo y calibración de equipos médicos.",
    },
    {
      icon: <FaHeartbeat size={40} className="text-solTurqDark" />,
      title: "Venta de Equipos Biomédicos",
      desc: "Camillas, monitores, desfibriladores, insumos hospitalarios.",
    },
    {
      icon: <FaStethoscope size={40} className="text-solTurqDark" />,
      title: "Asesoría Especializada",
      desc: "Acompañamiento técnico y recomendación de equipos.",
    },
    {
      icon: <FaTruck size={40} className="text-solTurqDark" />,
      title: "Envíos a Todo el País",
      desc: "Despachos seguros y rápidos a Colombia.",
    },
  ];

  return (
    <section className="py-16 bg-solYellow/10 px-6">
      <h2 className="text-3xl font-bold text-solBlue text-center mb-12">
        Nuestros Servicios
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-xl bg-white shadow hover:shadow-lg text-center"
          >
            <div className="flex justify-center mb-4">{s.icon}</div>
            <h3 className="font-semibold text-solBlue text-xl mb-2">
              {s.title}
            </h3>
            <p className="text-gray-600">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
