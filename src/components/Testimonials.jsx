import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Clínica San Rafael",
      text: "SolMédica nos ha acompañado con equipos de excelente calidad. Su soporte técnico es impecable.",
    },
    {
      name: "Hospital del Norte",
      text: "Servicio ágil y confiable. Siempre atentos a nuestras necesidades.",
    },
    {
      name: "IPS Vida Salud",
      text: "Los recomiendo por su profesionalismo y cumplimiento.",
    },
  ];

  return (
    <section className="py-16 bg-white px-6">
      <h2 className="text-3xl font-bold text-solBlue text-center mb-10">
        Testimonios
      </h2>

      <div className="max-w-4xl mx-auto space-y-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-solYellow/10 p-6 rounded-xl shadow"
          >
            <p className="text-gray-700 italic">"{t.text}"</p>
            <p className="mt-3 text-solBlue font-semibold">- {t.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
