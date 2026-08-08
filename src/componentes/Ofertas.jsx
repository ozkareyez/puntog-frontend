import { ShoppingCart, Tag, Clock, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "@/config";

const Ofertas = ({ addToCart }) => {
  const [ofertas, setOfertas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleImgError = (e) => {
    e.target.src = "/imagenes/no-image.png";
  };

  useEffect(() => {
    fetch(`${API_URL}/api/productos?es_oferta=true`)
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar ofertas");
        return res.json();
      })
      .then((data) => {
        setOfertas(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 max-w-7xl mx-auto">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-100 rounded-2xl h-48 mb-3" />
            <div className="h-3 bg-gray-100 rounded mb-2" />
            <div className="h-3 bg-gray-100 rounded w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  if (ofertas.length === 0) return null;

  return (
    <section className="w-full py-16 px-4 bg-gradient-to-b from-white to-brand-50/40">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <div className="text-center mb-12">
          <span className="section-eyebrow">
            <Tag size={14} />
            Ofertas Especiales
          </span>

          <h2 className="section-title mt-4">
            Descuentos <span className="accent">Imperdibles</span>
          </h2>
          <p className="section-sub mt-3">
            Aprovecha precios especiales por tiempo limitado
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {ofertas.map((producto) => {
            const precio = Number(producto?.precio || 0);
            const precioAntes = Number(producto?.precio_antes || precio);
            const ahorro = Math.max(precioAntes - precio, 0);

            return (
              <div
                key={producto?.id}
                className="
                  group
                  bg-white
                  border border-brand-100
                  rounded-2xl
                  overflow-hidden
                  shadow-soft
                  transition
                  hover:-translate-y-1
                  hover:shadow-xl
                  hover:border-brand-300
                  relative
                "
              >
                {/* BADGE DESCUENTO */}
                {producto?.descuento && (
                  <div className="absolute top-3 left-3 z-10">
                    <div className="bg-gradient-to-br from-brand-600 to-brand-700 text-white font-bold px-3 py-2 rounded-xl shadow-brand">
                      <p className="text-lg leading-none">
                        {producto.descuento}%
                      </p>
                      <p className="text-[10px] text-center">OFF</p>
                    </div>
                  </div>
                )}

                {/* TIMER */}
                <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm border border-brand-100 text-gray-500 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Clock size={12} className="text-brand-600" />
                  <span>Últimas unidades</span>
                </div>

                {/* IMAGEN */}
                <div
                  className="relative w-full h-48 sm:h-64 overflow-hidden bg-cream cursor-pointer"
                  onClick={() => navigate(`/productos/${producto?.slug || producto?.id}`)}
                >
                  <img
                    src={producto?.imagen}
                    alt={producto?.nombre}
                    onError={handleImgError}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* INFO */}
                <div className="p-4 text-center">
                  <h3 className="text-ink text-sm sm:text-base font-semibold line-clamp-2 mb-3">
                    {producto?.nombre}
                  </h3>

                  {/* PRECIOS */}
                  <div className="space-y-1 mb-4">
                    {precioAntes > precio && (
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-gray-400 text-sm line-through">
                          ${precioAntes.toLocaleString()}
                        </span>
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                          Ahorras ${ahorro.toLocaleString()}
                        </span>
                      </div>
                    )}

                    <p className="text-brand-600 text-2xl font-extrabold">
                      ${precio.toLocaleString()}
                    </p>
                  </div>

                  {/* BOTÓN */}
                  <button
                    onClick={() => {
                      if (addToCart) addToCart(producto);
                      else navigate(`/productos/${producto?.slug || producto?.id}`);
                    }}
                    className="
                      w-full
                      py-2.5
                      rounded-xl
                      bg-gradient-to-r from-brand-600 to-brand-700
                      text-white
                      font-semibold
                      hover:from-brand-700 hover:to-brand-800
                      transition
                      shadow-brand
                      hover:shadow-lg
                      flex
                      items-center
                      justify-center
                      gap-2
                    "
                  >
                    <ShoppingCart size={16} />
                    Agregar al carrito
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => navigate("/productos?filtro=ofertas")}
            className="btn-outline"
          >
            Ver todas las ofertas
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Ofertas;
