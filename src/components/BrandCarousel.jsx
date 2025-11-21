// src/components/BrandCarousel.jsx
import "./BrandCarousel.css";

export default function BrandCarousel() {
  const logos = [
    "/img/marca1.png",
    "/img/marca2.png",
    "/img/marca3.png",
    "/img/marca4.png",
    "/img/marca5.png",
  ];

  return (
    <section className="py-12 bg-white">
      <h2 className="text-center text-2xl font-bold text-solBlue mb-6">
        Aliados y Marcas Certificadas
      </h2>

      <div className="slider">
        <div className="slide-track">
          {logos.concat(logos).map((src, i) => (
            <div className="slide" key={i}>
              <img src={src} alt="Marca" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
