import { motion } from "framer-motion";

export default function Timeline() {
  const steps = [
    {
      year: "2018",
      text: "Iniciamos operaciones ofreciendo equipos biomédicos certificados.",
    },
    {
      year: "2019",
      text: "Expansión de portafolio a más de 50 productos biomédicos.",
    },
    {
      year: "2021",
      text: "Servicio técnico especializado y soporte nacional.",
    },
    {
      year: "2024",
      text: "Más de 500 instalaciones exitosas en IPS y hospitales.",
    },
  ];

  return (
    <section className="py-16 bg-solTurq/10 px-6">
      <h2 className="text-3xl font-bold text-solBlue text-center mb-10">
        Nuestra Historia
      </h2>

      <div className="max-w-5xl mx-auto grid gap-10 relative border-l-4 border-solTurqDark pl-6">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="ml-4"
          >
            <h3 className="text-2xl font-bold text-solBlue">{s.year}</h3>
            <p className="text-gray-700">{s.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
