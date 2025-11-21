import { useEffect, useState } from "react";

export default function StatsSection() {
  const stats = [
    { label: "Instalaciones", value: 500 },
    { label: "Clientes", value: 120 },
    { label: "Productos Biomédicos", value: 80 },
    { label: "Años de Experiencia", value: 6 },
  ];

  return (
    <section className="py-16 bg-white px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center">

        {stats.map((s, i) => (
          <CounterCard key={i} label={s.label} value={s.value} />
        ))}

      </div>
    </section>
  );
}

function CounterCard({ label, value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(counter);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [value]);

  return (
    <div className="p-6 rounded-xl shadow bg-solYellow/10">
      <p className="text-4xl font-bold text-solBlue">{count}+</p>
      <p className="text-gray-600 mt-2 text-lg">{label}</p>
    </div>
  );
}
