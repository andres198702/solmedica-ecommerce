// src/pages/About.jsx
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">

      {/* Fondo suave */}
      <div className="bg-gradient-to-br from-solYellow/10 via-white to-solTurq/10 p-8 rounded-2xl shadow-lg">

        {/* Título animado */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-solBlue mb-6 text-center"
        >
          Quiénes Somos
        </motion.h2>

        {/* Párrafo animado */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-gray-700 leading-relaxed text-lg space-y-4"
        >
          <span className="block mb-4">
            Nuestro compromiso es ofrecer soluciones integrales en tecnología médica,
            garantizando equipos certificados, acompañamiento técnico especializado y una
            atención cercana que asegura que cada cliente reciba el producto ideal según
            sus necesidades.
          </span>

          <span className="block mb-4">
            Contamos con un portafolio amplio que incluye equipos para diagnóstico,
            monitoreo, hospitalización, laboratorio y cuidado clínico, respaldados por
            proveedores nacionales e internacionales con altos estándares de calidad.
          </span>

          <span className="block mb-4">
            Creemos en la importancia de la innovación, la seguridad del paciente y el
            avance tecnológico en el sector salud; por eso trabajamos continuamente para
            brindar herramientas que apoyen la labor médica y mejoren los resultados
            clínicos.
          </span>

          <span className="block font-semibold text-solBlue text-xl text-center mt-6">
            En SolMedica no solo vendemos equipos biomédicos:
            construimos confianza, tecnología y soluciones que transforman la atención en salud.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
