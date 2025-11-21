// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Productos de ejemplo
const products = [
  {
    id: 1,
    name: "Camilla Hospitalaria",
    category: "Equipos médicos",
    subcategory: "Camillas",
    price: 2500000,
    description: "Camilla multipropósito para servicios de urgencias y hospitalización.",
    image: "/img/camilla.jpg",
    whatsappNumber: "573001234567",
  },
  {
    id: 2,
    name: "Silla de Ruedas Estándar",
    category: "Equipos médicos",
    subcategory: "Sillas de ruedas",
    price: 950000,
    description: "Silla plegable, estructura liviana, ideal para uso intrahospitalario.",
    image: "/img/silla-ruedas.jpg",
    whatsappNumber: "573001234567",
  },
  {
    id: 3,
    name: "Kit de Cánulas Nasales",
    category: "Insumos hospitalarios",
    subcategory: "Cánulas y accesorios",
    price: 65000,
    description: "Cánulas de alto flujo, diferentes tamaños.",
    image: "/img/canulas.jpg",
    whatsappNumber: "573001234567",
  },
  {
    id: 4,
    name: "Monitor Multiparámetros",
    category: "Equipos médicos",
    subcategory: "Monitores",
    price: 7800000,
    description: "Monitor completo para UCI y hospitalización.",
    image: "/img/monitor.jpg",
    whatsappNumber: "573001234567",
  },
  {
    id: 5,
    name: "Banquito Médico Regulable",
    category: "Dotación",
    subcategory: "Mobiliario",
    price: 320000,
    description: "Banquito ergonómico, ideal para consultorios.",
    image: "/img/banquito.jpg",
    whatsappNumber: "573001234567",
  },
];

// 🔹 Endpoint: obtener productos (con filtro opcional)
app.get("/api/products", (req, res) => {
  const { category, subcategory } = req.query;

  let result = [...products];

  if (category) {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (subcategory) {
    result = result.filter(
      (p) => p.subcategory.toLowerCase() === subcategory.toLowerCase()
    );
  }

  res.json(result);
});

// 🔹 Endpoint: categorías únicas
app.get("/api/categories", (req, res) => {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json(categories);
});

// 🔹 Subcategorías por categoría
app.get("/api/subcategories", (req, res) => {
  const { category } = req.query;
  if (!category) return res.json([]);

  const subs = [
    ...new Set(
      products
        .filter((p) => p.category.toLowerCase() === category.toLowerCase())
        .map((p) => p.subcategory)
    ),
  ];
  res.json(subs);
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Backend SolMédica corriendo en http://localhost:${PORT}`);
});
