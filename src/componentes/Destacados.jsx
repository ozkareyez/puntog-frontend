import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { API_URL } from "@/config";

export default function Destacados() {
  const { addToCart } = useCart();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/productos?limit=8`)
      .then((res) => res.json())
      .then((data) => setProductos(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-cream py-16 md:py-24 border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-brand-600" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
                Selección
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink">
              Los favoritos de{" "}
              <span className="serif-accent text-brand-600">la semana</span>
            </h2>
          </div>
          <Link
            to="/productos"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand-600 transition-colors"
          >
            Ver todos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white rounded-xl h-64" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {productos.map((producto) => {
              const precio = Number(producto.precio || 0);
              const precioAntes = Number(producto.precio_antes || 0);
              const esOferta = Boolean(producto.es_oferta);

              return (
                <div
                  key={producto.id}
                  className="group relative bg-white rounded-xl overflow-hidden border border-ink/10 hover:border-brand-300 transition-colors flex flex-col"
                >
                  <Link
                    to={`/productos/${producto.slug || producto.id}`}
                    className="relative aspect-square bg-cream overflow-hidden block"
                  >
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      loading="lazy"
                      className="w-full h-full object-contain p-5 transition-transform duration-700 group-hover:scale-105"
                      onError={(e) =>
                        (e.target.src = "/imagenes/no-image.png")
                      }
                    />

                    {esOferta && precioAntes > 0 && (
                      <span className="absolute top-3 left-3 px-2 py-0.5 bg-brand-600 text-white text-[11px] font-bold rounded-full">
                        -{Math.round((1 - precio / precioAntes) * 100)}%
                      </span>
                    )}
                  </Link>

                  <div className="p-4 flex flex-col flex-1">
                    <Link
                      to={`/productos/${producto.slug || producto.id}`}
                      className="text-sm font-medium text-ink leading-snug line-clamp-2 h-10 hover:text-brand-600 transition-colors"
                    >
                      {producto.nombre}
                    </Link>

                    <div className="mt-3 flex items-end justify-between gap-2 pt-3 border-t border-ink/10">
                      <div>
                        {esOferta && precioAntes > 0 && (
                          <p className="text-[11px] text-gray-400 line-through">
                            ${precioAntes.toLocaleString()}
                          </p>
                        )}
                        <p className="font-display italic font-semibold text-lg leading-none text-brand-600">
                          ${precio.toLocaleString()}
                        </p>
                      </div>
                      <button
                        onClick={() => addToCart(producto)}
                        className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center hover:bg-brand-700 transition-colors"
                        aria-label="Agregar al carrito"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/productos"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-colors"
          >
            Ver catálogo completo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
