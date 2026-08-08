import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { API_URL } from "@/config";

const FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='450' viewBox='0 0 600 450'%3E%3Crect width='600' height='450' fill='%23f4f0ec'/%3E%3Ctext x='300' y='225' font-family='Georgia' font-size='24' fill='%23a09a94' text-anchor='middle'%3EPunto G%3C/text%3E%3C/svg%3E";

export default function CategoriasHome() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/productos?limit=500`)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const mapa = {};
        data.forEach((p) => {
          const nombre = p.categoria_nombre || p.categoria || "General";
          if (!mapa[nombre]) {
            mapa[nombre] = {
              nombre,
              slug: p.categoria_slug || p.categoria || nombre.toLowerCase(),
              count: 0,
              imagen: p.imagen,
            };
          }
          mapa[nombre].count += 1;
        });
        setCategorias(Object.values(mapa));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-brand-600" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
                Categorías
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink">
              Explora por{" "}
              <span className="serif-accent text-brand-600">tipo</span>
            </h2>
          </div>
          <Link
            to="/productos"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand-600 transition-colors"
          >
            Ver catálogo completo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-cream rounded-2xl h-56 md:h-72"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {categorias.map((cat, idx) => (
              <Link
                key={cat.slug}
                to={`/productos?categoria=${cat.slug}`}
                className={`group relative rounded-2xl overflow-hidden border border-ink/10 bg-cream ${
                  idx === 0 ? "lg:row-span-2 lg:h-full" : ""
                }`}
              >
                <div className="relative aspect-square lg:aspect-[3/4] overflow-hidden bg-cream">
                  <img
                    src={cat.imagen}
                    alt={cat.nombre}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => (e.currentTarget.src = FALLBACK)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/80">
                      {cat.count} productos
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                        {cat.nombre}
                      </h3>
                      <ArrowRight className="w-5 h-5 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <Link
          to="/productos"
          className="mt-8 md:hidden inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
        >
          Ver catálogo completo
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
