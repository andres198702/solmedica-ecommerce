// src/components/ProductCard.jsx
export default function ProductCard({ product }) {
  const whatsappUrl = `https://wa.me/${product.whatsappNumber}?text=${encodeURIComponent(
    `Hola, quiero más información sobre el producto: ${product.name}`
  )}`;

  return (
    <div className="border rounded-xl shadow-sm p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded-lg mb-3"
      />
      <h3 className="font-semibold text-solBlue text-lg">
        {product.name}
      </h3>
      <p className="text-sm text-gray-600 flex-1 mt-1">
        {product.description}
      </p>
      <p className="mt-2 font-bold text-solTurqDark">
        ${product.price.toLocaleString("es-CO")}
      </p>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 text-center bg-solTurqDark text-white py-2 rounded-lg hover:bg-solBlue"
      >
        Comprar por WhatsApp
      </a>
    </div>
  );
}
