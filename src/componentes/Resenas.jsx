import { useState, useEffect } from "react";
import {
  Star,
  StarHalf,
  ThumbsUp,
  User,
  CheckCircle,
  Shield,
  Truck,
  Package,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Resenas() {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    nombre: "",
    rating: 5,
    comentario: "",
    producto: "",
  });

  const initialReviews = [
    {
      id: 1,
      nombre: "María G.",
      rating: 5,
      fecha: "2024-03-15",
      comentario:
        "Excelente producto, calidad premium y entrega súper discreta. Volveré a comprar sin duda.",
      producto: "Masajeador Premium",
      verificado: true,
      likes: 24,
      respuesta:
        "¡Gracias por tu confianza María! Nos alegra que estés satisfecha con tu compra.",
      destacado: true,
    },
    {
      id: 2,
      nombre: "Carlos R.",
      rating: 4,
      fecha: "2024-03-10",
      comentario:
        "Buen producto, llegó rápido. El embalaje era completamente privado como prometen.",
      producto: "Aceite Sensual",
      verificado: true,
      likes: 18,
      destacado: false,
    },
    {
      id: 3,
      nombre: "Ana M.",
      rating: 5,
      fecha: "2024-03-05",
      comentario:
        "La atención al cliente es excepcional. Me asesoraron perfectamente y el producto superó expectativas.",
      producto: "Kit Iniciación",
      verificado: true,
      likes: 32,
      respuesta:
        "Nos encanta leer comentarios como el tuyo, Ana. ¡Disfruta tu experiencia!",
      destacado: true,
    },
    {
      id: 4,
      nombre: "Javier L.",
      rating: 5,
      fecha: "2024-02-28",
      comentario:
        "Discreción 100% garantizada. Producto de alta calidad y envío rápido. Muy recomendado.",
      producto: "Vibrador Silencioso",
      verificado: true,
      likes: 29,
      destacado: false,
    },
    {
      id: 5,
      nombre: "Sofía P.",
      rating: 4,
      fecha: "2024-02-20",
      comentario:
        "Buen servicio, aunque el envío tardó un poco más de lo esperado. El producto funciona perfectamente.",
      producto: "Juego de Ataduras",
      verificado: false,
      likes: 15,
      destacado: false,
    },
    {
      id: 6,
      nombre: "Luis M.",
      rating: 5,
      fecha: "2024-02-15",
      comentario:
        "La mejor compra que he hecho. Calidad, privacidad y atención excelentes. 10/10",
      producto: "Set Erótico",
      verificado: true,
      likes: 41,
      respuesta:
        "¡Muchas gracias Luis! Nos enorgullece ofrecerte la mejor experiencia.",
      destacado: true,
    },
  ];

  useEffect(() => {
    setReviews(initialReviews);
  }, []);

  const stats = {
    total: reviews.length,
    promedio:
      reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length,
    cincoEstrellas: reviews.filter((rev) => rev.rating === 5).length,
    verificadoCount: reviews.filter((rev) => rev.verificado).length,
  };

  const filteredReviews =
    filter === "all"
      ? reviews
      : filter === "destacadas"
      ? reviews.filter((rev) => rev.destacado)
      : reviews.filter((rev) => rev.rating === parseInt(filter));

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const reviewToAdd = {
      id: reviews.length + 1,
      nombre: newReview.nombre || "Cliente Anónimo",
      rating: newReview.rating,
      fecha: new Date().toISOString().split("T")[0],
      comentario: newReview.comentario,
      producto: newReview.producto || "Producto en general",
      verificado: false,
      likes: 0,
      destacado: false,
    };

    setReviews([reviewToAdd, ...reviews]);
    setNewReview({ nombre: "", rating: 5, comentario: "", producto: "" });
    setShowReviewForm(false);
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => {
          const starValue = i + 1;
          if (rating >= starValue) {
            return (
              <Star
                key={i}
                className="w-3.5 h-3.5 fill-brand-500 text-brand-500"
              />
            );
          } else if (rating >= starValue - 0.5) {
            return (
              <StarHalf
                key={i}
                className="w-3.5 h-3.5 fill-brand-500 text-brand-500"
              />
            );
          }
          return <Star key={i} className="w-3.5 h-3.5 text-gray-300" />;
        })}
      </div>
    );
  };

  const statItems = [
    {
      label: "Puntuación",
      value: stats.promedio.toFixed(1),
      extra: renderStars(stats.promedio),
    },
    { label: "Reseñas", value: stats.total },
    { label: "5 estrellas", value: stats.cincoEstrellas },
    { label: "Verificadas", value: stats.verificadoCount },
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Cabecera editorial */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-brand-600" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
              Clientes
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink">
            Lo que dicen{" "}
            <span className="serif-accent text-brand-600">nuestros clientes</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mt-3">
            Miles de clientes confían en Punto G para sus experiencias íntimas.
            Descubre por qué somos la elección preferida.
          </p>
        </div>

        {/* Métricas hairline */}
        <div className="flex border-y border-ink/10 py-5 mb-12">
          {statItems.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex-1 px-3 md:px-6 ${
                idx < statItems.length - 1 ? "border-r border-ink/10" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl md:text-3xl font-display italic text-ink">
                  {stat.value}
                </span>
                {stat.extra}
              </div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-gray-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-6 justify-center mb-10">
          {[
            { key: "all", label: "Todas" },
            { key: "5", label: "5 estrellas" },
            { key: "destacadas", label: "Destacadas" },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`relative py-1 text-sm font-medium tracking-wide transition-colors ${
                filter === f.key
                  ? "text-brand-600"
                  : "text-gray-500 hover:text-ink"
              }`}
            >
              {f.label}
              {filter === f.key && (
                <span className="absolute inset-x-0 -bottom-0.5 h-px bg-brand-600" />
              )}
            </button>
          ))}
        </div>

        {/* Grid de reseñas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          <AnimatePresence>
            {filteredReviews.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`bg-white rounded-xl overflow-hidden border ${
                  review.destacado ? "border-brand-200" : "border-ink/10"
                }`}
              >
                <div className="p-6">
                  {/* Cabecera */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-cream border border-ink/10 flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-500" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-ink">
                            {review.nombre}
                          </p>
                          {review.verificado && (
                            <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                          )}
                          {review.destacado && (
                            <span className="text-[10px] uppercase tracking-widest text-brand-600">
                              · Destacada
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400">
                          {review.fecha}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {renderStars(review.rating)}
                      <p className="text-[11px] text-gray-400 mt-1">
                        {review.producto}
                      </p>
                    </div>
                  </div>

                  {/* Comentario */}
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {review.comentario}
                  </p>

                  {/* Respuesta del negocio */}
                  {review.respuesta && (
                    <div className="mt-4 pl-4 border-l border-ink/10">
                      <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-1">
                        Respuesta de Punto G
                      </p>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {review.respuesta}
                      </p>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-ink/10">
                    <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-600 transition-colors">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      Útil ({review.likes})
                    </button>
                    <span className="flex items-center gap-1 text-[11px] text-gray-400">
                      <Shield className="w-3 h-3" />
                      Compra verificada
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA + beneficios */}
        <div className="text-center">
          <div className="border border-ink/10 rounded-3xl px-6 md:px-10 py-10 md:py-12 bg-white mb-12">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink mb-3">
              ¿Ya compraste en{" "}
              <span className="serif-accent text-brand-600">Punto G</span>?
            </h3>
            <p className="text-gray-500 text-sm md:text-base mb-6 max-w-xl mx-auto">
              Comparte tu experiencia y ayuda a otros a decidir. Tu privacidad
              está garantizada.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => setShowReviewForm(true)}
                className="px-7 py-3 bg-brand-600 text-white font-semibold rounded-full hover:bg-brand-700 transition text-sm"
              >
                Escribir una reseña
              </button>
              <button className="px-7 py-3 border border-ink/15 text-ink font-semibold rounded-full hover:border-ink/40 transition text-sm">
                Ver todas
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Reseñas verificadas",
                text: "Solo reseñas de compras reales verificadas",
              },
              {
                icon: Package,
                title: "Privacidad total",
                text: "Nombres modificados para proteger tu identidad",
              },
              {
                icon: Truck,
                title: "Entrega discreta",
                text: "Empaques confidenciales en cada pedido",
              },
            ].map((b) => (
              <div key={b.title} className="flex items-start gap-3 text-left">
                <b.icon className="w-5 h-5 text-brand-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-ink text-sm">{b.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal para nueva reseña */}
      <AnimatePresence>
        {showReviewForm && (
          <>
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => setShowReviewForm(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-x-4 top-4 md:inset-0 md:flex md:items-center md:justify-center z-50"
            >
              <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="px-6 md:px-8 pt-6 md:pt-8 pb-4 flex items-start justify-between border-b border-ink/10">
                  <div>
                    <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-ink">
                      Escribe tu reseña
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Tu opinión nos ayuda a mejorar
                    </p>
                  </div>
                  <button
                    onClick={() => setShowReviewForm(false)}
                    className="w-9 h-9 rounded-full border border-ink/10 flex items-center justify-center text-gray-500 hover:text-ink hover:border-ink/30 transition-colors"
                    aria-label="Cerrar"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSubmitReview} className="p-6 md:p-8">
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-2">
                        Tu nombre (opcional)
                      </label>
                      <input
                        type="text"
                        value={newReview.nombre}
                        onChange={(e) =>
                          setNewReview({ ...newReview, nombre: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-cream border border-ink/10 rounded-xl focus:outline-none focus:border-brand-500 text-sm"
                        placeholder="Puedes usar un seudónimo"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-ink mb-2">
                        Producto (opcional)
                      </label>
                      <input
                        type="text"
                        value={newReview.producto}
                        onChange={(e) =>
                          setNewReview({
                            ...newReview,
                            producto: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-cream border border-ink/10 rounded-xl focus:outline-none focus:border-brand-500 text-sm"
                        placeholder="¿Qué producto compraste?"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-ink mb-2">
                        Calificación
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              setNewReview({ ...newReview, rating: star })
                            }
                            className="focus:outline-none"
                            aria-label={`${star} estrellas`}
                          >
                            <Star
                              className={
                                star <= newReview.rating
                                  ? "w-7 h-7 fill-brand-500 text-brand-500"
                                  : "w-7 h-7 text-gray-300"
                              }
                            />
                          </button>
                        ))}
                        <span className="ml-2 text-gray-500 font-medium text-sm">
                          {newReview.rating} estrellas
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-ink mb-2">
                        Tu experiencia
                      </label>
                      <textarea
                        value={newReview.comentario}
                        onChange={(e) =>
                          setNewReview({
                            ...newReview,
                            comentario: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-cream border border-ink/10 rounded-xl focus:outline-none focus:border-brand-500 text-sm h-32"
                        placeholder="Comparte tu experiencia con el producto, envío, atención al cliente..."
                        required
                      />
                    </div>

                    <div className="bg-cream border border-ink/10 p-4 rounded-xl">
                      <div className="flex items-start gap-3">
                        <Shield className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-gray-500 leading-relaxed">
                          Los nombres se muestran modificados. Nunca
                          compartiremos tu información personal.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="flex-1 px-6 py-3 border border-ink/15 text-gray-600 font-medium rounded-full hover:border-ink/40 transition-colors text-sm"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 px-6 py-3 bg-brand-600 text-white font-medium rounded-full hover:bg-brand-700 transition-colors text-sm"
                      >
                        Publicar reseña
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
