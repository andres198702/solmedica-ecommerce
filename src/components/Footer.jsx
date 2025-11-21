// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-solBlue text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between text-sm">
        <p>© {new Date().getFullYear()} SolMédica. Todos los derechos reservados.</p>
        <p>Soluciones Médicas y Hospitalarias.</p>
      </div>
    </footer>
  );
}
