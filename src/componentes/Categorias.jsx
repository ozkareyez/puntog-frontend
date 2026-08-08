// src/componentes/Categorias.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { API_URL } from "@/config";

const Categorias = () => {
  const [categorias, setCategorias] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/api/categorias`)
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar categorías");
        return res.json();
      })
      .then((data) => setCategorias(data))
      .catch((err) => {
        console.error("Error:", err);
      });
  }, []);

  const handleCategoriaClick = (slug) => {
    navigate(`/productos?categoria=${slug}`);
  };

  const getImageSrc = (imagen) => {
    if (!imagen) return "/imagenes/no-image.png";
    if (imagen.startsWith("http://"))
      return imagen.replace("http://", "https://");
    if (imagen.startsWith("https://")) return imagen;
    if (imagen.startsWith("imagenes/")) return `/${imagen}`;
    return `/imagenes/${imagen}`;
  };

  return (
    <section className="w-full py-14 px-6 bg-gradient-to-b from-cream to-brand-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="section-eyebrow">Categorías</span>
          <h2 className="section-title mt-4 mb-3">
            Explora por <span className="accent">Categoría</span>
          </h2>
          <p className="section-sub">
            Encuentra exactamente lo que buscas
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categorias.map((categoria) => (
            <button
              key={categoria.id}
              onClick={() => handleCategoriaClick(categoria.slug)}
              className="
                group relative bg-white
                border border-brand-100 rounded-2xl p-4 text-center
                shadow-soft transition-all duration-500
                hover:-translate-y-1.5 hover:shadow-xl hover:border-brand-300
                cursor-pointer overflow-hidden
              "
            >
              <div className="absolute inset-0 bg-gradient-to-b from-brand-50/0 to-brand-50/0 group-hover:from-brand-50 group-hover:to-transparent transition-all duration-500" />

              <div className="relative z-10">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    className="w-full h-48 object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                    src={getImageSrc(categoria.imagen)}
                    alt={categoria.nombre}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/95 backdrop-blur-sm text-brand-700 font-semibold text-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                      Ver productos
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-ink mt-4 group-hover:text-brand-700 transition-colors">
                  {categoria.nombre}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categorias;
