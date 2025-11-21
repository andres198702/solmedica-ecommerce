import { motion } from "framer-motion";
import { FaCheckCircle, FaMedkit, FaGlobeAmericas } from "react-icons/fa";

export default function WhyChoose() {
  const reasons = [
    {
      icon: <FaCheckCircle className="text-solTurqDark text-4xl" />,
      title: "Calidad Garantizada",
      desc: "Trabajamos solo con marcas certificadas y confiables.",
    },
    {
      icon: <FaMedkit className="text-solTurqDark text-4xl" />,
      title: "Amplio Portafolio",
      desc: "Soluciones para clínica, hospital, consulta y laboratorio.",
    },
    {
      icon: <FaGlobeAmericas className="text-solTurqDark text-4xl" />,
      title: "Cobertura Nacional",
      desc: "Entregas y soporte técnico en toda Colombia.",
    },
  ];

  return (
    <section className="py-16 bg-white px-6">
      <h2 className="text-3xl font-bold text-solBlue text-center mb-12">
        ¿Por qué elegir SolMédica?
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 text-center">
        {reasons.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-xl border shadow-sm hover:shadow-lg"
          >
            <div className="flex justify-center mb-4">{r.icon}</div>
            <h3 className="text-xl font-semibold text-solBlue">{r.title}</h3>
            <p className="text-gray-600 mt-2">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
