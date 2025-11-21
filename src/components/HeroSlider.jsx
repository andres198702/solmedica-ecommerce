// src/components/HeroSlider.jsx
import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    title: "TORRE DE LAPAROSCOPIA",
    desc: "STRYKER 1688",
    img: "/STRYKER-1688.jpg",
  },
  {
    id: 2,
    title: "DESFIBRILADOR COMEN S5",
    desc: "INVIMA 2021EBC-0023576",
    img: "/desfibrilador.jpg",
  },
  {
    id: 3,
    title: "Monitor Multiparámetros",
    desc: "Tecnología confiable para tus pacientes.",
    img: "/monitor.png",
  },
  {
    id: 4,
    title: "Torre Striker",
    desc: "TORRE DE LAPAROSCOPIA STRYKER 1588",
    img: "/torre.png",
  },
  {
    id: 5,
    title: "Cuchilla Stryker Stitch",
    desc: "Hoja de puntada Stryker",
    img: "/cuchilla.png",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      5000
    );
    return () => clearInterval(id);
  }, []);

  const slide = slides[index];

  const whatsappUrl = `https://wa.me/573001234567?text=${encodeURIComponent(
    `Hola, quiero más información sobre el producto: ${slide.title}`
  )}`;

  return (
    <section className="bg-gradient-to-r from-solYellow/10 to-solTurq/10">
      <div className="max-w-7xl mx-auto h-[420px] flex items-center px-6">
        <div className="grid md:grid-cols-2 gap-6 items-center w-full">
          <img
            src={slide.img}
            alt={slide.title}
            className="w-full max-w-md mx-auto rounded-xl shadow-lg"
          />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-solBlue mb-3">
              {slide.title}
            </h1>
            <p className="text-solTurqDark mb-4">{slide.desc}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-solTurqDark text-white px-6 py-2 rounded-lg shadow hover:bg-solBlue"
            >
              Comprar por WhatsApp
            </a>

            {/* Pequeños indicadores */}
            <div className="mt-4 flex gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setIndex(i)}
                  className={`h-2 w-6 rounded-full ${
                    i === index ? "bg-solTurqDark" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
