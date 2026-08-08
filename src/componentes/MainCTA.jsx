import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { API_URL } from "@/config";

const baseSlides = [
  {
    img: "/imagenes/lenceria_files/mujer-joven-transparente-lenceria-posar-contra-estudio-plano-fondo_152904-29804.jpg",
    eyebrow: "Punto G · Lencería",
    title: ["Placer", "sin tabúes"],
    desc: "Lencería y productos sensuales con entrega discreta en toda Colombia.",
    primary: { text: "Ver catálogo", to: "/productos" },
    secondary: { text: "Asesoría personalizada", to: "/contacto" },
    cover: true,
  },
  {
    img: "/imagenes/lenceria_files/cuerpo-mujer-pelirroja-cuerpo-perfecto-posando-lenceria-roja_132310-1913.jpg",
    eyebrow: "Punto G · Premium",
    title: ["Calidad", "premium"],
    desc: "Productos seleccionados para experiencias únicas.",
    primary: { text: "Ver catálogo", to: "/productos" },
    secondary: { text: "Asesoría personalizada", to: "/contacto" },
    cover: true,
  },
  {
    img: "/imagenes/lenceria_files/joven-mujer-hermosa-lenceria-encaje-modelo-sonriente-despreocupado-ropa-interior-pura-estudio_1392377-7431.jpg",
    eyebrow: "Punto G · Envíos",
    title: ["Entrega", "discreta"],
    desc: "Empaques confidenciales y envíos rápidos a todo el país.",
    primary: { text: "Ver catálogo", to: "/productos" },
    secondary: { text: "Asesoría personalizada", to: "/contacto" },
    cover: true,
  },
];

export default function MainCTA() {
  const { addToCart } = useCart();
  const [productSlides, setProductSlides] = useState([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    fetch(`${API_URL}/api/productos?limit=4`)
      .then((res) => res.json())
      .then((data) => {
        const arr = Array.isArray(data) ? data : [];
        setProductSlides(
          arr.map((p) => ({
            img: p.imagen,
            eyebrow: p.categoria_nombre || "Punto G",
            title: p.nombre,
            price: Number(p.precio || 0).toLocaleString(),
            primary: {
              text: "Ver producto",
              to: `/productos/${p.slug || p.id}`,
            },
            producto: p,
            cover: false,
          })),
        );
      })
      .catch(console.error);
  }, []);

  const slides = [...baseSlides, ...productSlides];
  const total = slides.length;

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % total), 6000);
    return () => clearInterval(id);
  }, [total]);

  const slide = slides[active] || baseSlides[0];
  const isProduct = Boolean(slide.producto);

  const metrics = [
    { value: "24–48h", label: "Entrega nacional" },
    { value: "+10k", label: "Clientes felices" },
    { value: "98%", label: "Satisfacción" },
  ];

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section className="relative w-full bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-10 pb-16 md:pt-20 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* ===== CONTENIDO ===== */}
          <div className="lg:col-span-6 relative z-10">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <span className="w-8 h-px bg-brand-600" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
                {slide.eyebrow}
              </span>
            </div>

            <div className="relative min-h-[240px] md:min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="space-y-6 md:space-y-8"
                >
                  {Array.isArray(slide.title) ? (
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-ink">
                      {slide.title[0]}{" "}
                      <span className="serif-accent text-brand-600">
                        {slide.title[1]}
                      </span>
                    </h1>
                  ) : (
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-ink">
                      {slide.title}
                    </h1>
                  )}

                  <p className="text-base md:text-lg text-gray-500 max-w-md leading-relaxed">
                    {slide.desc}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Link
                      to={slide.primary.to}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-colors"
                    >
                      {slide.primary.text}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {isProduct ? (
                      <button
                        onClick={() => addToCart(slide.producto)}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-brand-600 transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Agregar · ${slide.price}
                      </button>
                    ) : (
                      <Link
                        to={slide.secondary.to}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-ink/15 text-ink text-sm font-semibold hover:border-ink/40 hover:bg-white transition-colors"
                      >
                        {slide.secondary.text}
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Métricas editoriales */}
            <div className="flex border-t border-ink/10 mt-8 pt-6 max-w-md">
              {metrics.map((m, i) => (
                <div
                  key={m.label}
                  className={`flex-1 pr-4 ${
                    i < metrics.length - 1 ? "border-r border-ink/10 mr-4" : ""
                  }`}
                >
                  <p className="font-display italic text-2xl text-ink">
                    {m.value}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400 mt-1">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Controles */}
            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Ir al slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === active
                        ? "w-8 bg-brand-600"
                        : "w-3 bg-ink/15 hover:bg-ink/30"
                    }`}
                  />
                ))}
              </div>
              <span className="w-px h-5 bg-ink/10" />
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label="Anterior"
                  className="w-8 h-8 rounded-full border border-ink/15 flex items-center justify-center text-ink hover:border-brand-600 hover:text-brand-600 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Siguiente"
                  className="w-8 h-8 rounded-full border border-ink/15 flex items-center justify-center text-ink hover:border-brand-600 hover:text-brand-600 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ===== IMAGEN ===== */}
          <div className="lg:col-span-6">
            <div className="relative pl-8 md:pl-12 pb-10">
              {/* Marco editorial */}
              <div className="absolute top-6 md:top-8 left-0 md:left-4 right-4 bottom-0 border border-brand-200/70 rounded-[2rem]" />

              <div
                className={`relative rounded-[2rem] overflow-hidden ${
                  isProduct ? "bg-white border border-ink/10" : "bg-white"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active}
                    src={slide.img}
                    alt={
                      Array.isArray(slide.title)
                        ? slide.title.join(" ")
                        : slide.title
                    }
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-full aspect-[4/5] ${
                      isProduct ? "object-contain p-10" : "object-cover"
                    }`}
                    onError={(e) =>
                      (e.currentTarget.src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='750'%3E%3Crect width='600' height='750' fill='%23f4f0ec'/%3E%3C/svg%3E")
                    }
                  />
                </AnimatePresence>

                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-semibold text-ink border border-ink/10">
                  {isProduct
                    ? `$${slide.price} · ${slide.eyebrow}`
                    : slide.eyebrow}
                </div>
              </div>

              {/* Sello flotante */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -top-3 -right-2 md:top-0 md:-right-3 w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-600 text-white flex flex-col items-center justify-center text-center shadow-brand"
              >
                <div className="flex flex-col items-center justify-center animate-float">
                  <span className="text-sm md:text-lg font-extrabold leading-none">
                    100%
                  </span>
                  <span className="text-[8px] md:text-[9px] uppercase tracking-wide leading-tight px-1">
                    Discreto
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
