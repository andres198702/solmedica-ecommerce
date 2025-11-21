export default function CTASection() {
  return (
    <section className="py-20 bg-solTurqDark text-white text-center px-6">
      <h2 className="text-4xl font-bold mb-4">
        ¿Necesitas equipos o insumos médicos?
      </h2>
      <p className="text-lg mb-6">
        Te asesoramos y te cotizamos con los mejores precios del mercado.
      </p>
      <a
        href="https://wa.me/573001234567?text=Hola,%20quiero%20una%20cotización"
        target="_blank"
        className="inline-block bg-white text-solTurqDark px-8 py-3 text-lg rounded-lg shadow hover:bg-gray-100"
      >
        Cotizar por WhatsApp
      </a>
    </section>
  );
}
