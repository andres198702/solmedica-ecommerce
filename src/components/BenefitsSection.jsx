import { motion } from "framer-motion";
import { FaShieldAlt, FaHeartbeat, FaTools } from "react-icons/fa";

export default function BenefitsSection() {
  const items = [
    {
      icon: <FaShieldAlt className="text-solBlue text-4xl" />,
      title: "Equipos Certificados",
      desc: "Cumplimos normas nacionales e internacionales para seguridad del paciente.",
    },
    {
      icon: <FaHeartbeat className="text-solBlue text-4xl" />,
      title: "Soluciones Integrales",
      desc: "Tecnología para diagnóstico, monitoreo y hospitalización.",
    },
    {
      icon: <FaTools className="text-solBlue text-4xl" />,
      title: "Soporte Especializado",
      desc: "Acompañamiento técnico y asesoría biomédica para todo el país.",
    },
  ];

  return (
    <section className="py-16 bg-white px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 text-center">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-xl shadow hover:shadow-lg border"
          >
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-solBlue mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
