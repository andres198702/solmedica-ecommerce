// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const goToCategory = (category) => {
    navigate(`/productos?category=${encodeURIComponent(category)}`);
  };

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">
        {/* Logo (usa tu imagen real, puedes copiar la del sistema) */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="SolMédica"
            className="h-16"
          />
        </div>

        <ul className="hidden md:flex gap-8 text-solBlue font-semibold">
          <li>
            <Link to="/" className="hover:text-solTurqDark">
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/quienes-somos" className="hover:text-solTurqDark">
              Quiénes Somos
            </Link>
          </li>

          {/* Dropdown Productos */}
          <li className="group relative cursor-pointer">
            <span className="hover:text-solTurqDark">Productos</span>
            <div className="absolute left-0 mt-2 hidden group-hover:block bg-white shadow-xl rounded-md p-3 w-56">
              <button
                onClick={() => goToCategory("Equipos médicos")}
                className="block w-full text-left hover:text-solTurqDark py-1"
              >
                Equipos médicos
              </button>
              <button
                onClick={() => goToCategory("Insumos hospitalarios")}
                className="block w-full text-left hover:text-solTurqDark py-1"
              >
                Insumos hospitalarios
              </button>
              <button
                onClick={() => goToCategory("Dotación")}
                className="block w-full text-left hover:text-solTurqDark py-1"
              >
                Dotación
              </button>
            </div>
          </li>

          <li>
            <Link to="/contacto" className="hover:text-solTurqDark">
              Contáctanos
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
