// src/pages/Products.jsx
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [subcategoryFilter, setSubcategoryFilter] = useState("");
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);

  const query = useQuery();

  useEffect(() => {
    const catFromUrl = query.get("category");
    if (catFromUrl) setCategoryFilter(catFromUrl);
  }, []);

  // Cargar categorías
  useEffect(() => {
    fetch("http://localhost:4000/api/categories")
      .then((r) => r.json())
      .then(setCategories)
      .catch(console.error);
  }, []);

  // Cargar subcategorías según categoría
  useEffect(() => {
    if (!categoryFilter) {
      setSubcategories([]);
      setSubcategoryFilter("");
      return;
    }
    fetch(
      `http://localhost:4000/api/subcategories?category=${encodeURIComponent(
        categoryFilter
      )}`
    )
      .then((r) => r.json())
      .then(setSubcategories)
      .catch(console.error);
  }, [categoryFilter]);

  // Cargar productos
  useEffect(() => {
    const params = new URLSearchParams();
    if (categoryFilter) params.append("category", categoryFilter);
    if (subcategoryFilter) params.append("subcategory", subcategoryFilter);

    fetch(
      `http://localhost:4000/api/products${
        params.toString() ? `?${params.toString()}` : ""
      }`
    )
      .then((r) => r.json())
      .then(setProducts)
      .catch(console.error);
  }, [categoryFilter, subcategoryFilter]);

  return (
    <section className="max-w-7xl mx-auto px-6 pb-10">
      <h2 className="text-2xl font-bold text-solBlue mb-4 mt-4">
        Productos SolMédica
      </h2>

      {/* Filtros */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={subcategoryFilter}
          onChange={(e) => setSubcategoryFilter(e.target.value)}
          disabled={!subcategories.length}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Todas las subcategorías</option>
          {subcategories.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Grid de productos */}
      {products.length === 0 ? (
        <p>No hay productos para los filtros seleccionados.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
