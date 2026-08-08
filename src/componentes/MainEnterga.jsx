import { motion } from "framer-motion";
import {
  Truck,
  Lock,
  CreditCard,
  ShieldCheck,
  Clock,
  Headphones,
  PackageOpen,
  CheckCircle2,
  Star,
  Zap,
  MessageCircle,
  RefreshCcw,
  Heart,
  Target,
  Rocket,
  Gem,
  Shield,
  ArrowRight,
} from "lucide-react";

const MainEntrega = () => {
  const items = [
    {
      icon: Truck,
      title: "Envío Gratis Nacional",
      text: "Compras superiores a $200.000 COP",
      stats: "24-48h",
      features: ["Todo Colombia", "Seguro incluido", "Rastreo en tiempo real"],
    },
    {
      icon: Lock,
      title: "Privacidad Total",
      text: "Empaques 100% discretos y confidenciales",
      stats: "100% seguro",
      features: ["Sin logos", "Empaque neutro", "Datos protegidos"],
    },
    {
      icon: CreditCard,
      title: "Múltiples Medios de Pago",
      text: "Paga como más te convenga",
      stats: "+3 opciones",
      features: ["Contraentrega", "Nequi", "PSE"],
    },
    {
      icon: ShieldCheck,
      title: "Garantía de Calidad",
      text: "Productos certificados y testados",
      stats: "30 días",
      features: ["Calidad premium", "Devolución fácil", "Soporte 24/7"],
    },
    {
      icon: Clock,
      title: "Entrega Rápida",
      text: "Pedidos procesados en máximo 2 horas",
      stats: "2-4 horas",
      features: [
        "Ciudades principales",
        "Horario extendido",
        "Entrega express",
      ],
    },
    {
      icon: Headphones,
      title: "Asesoría Personal",
      text: "Guía experta para tu elección perfecta",
      stats: "24/7",
      features: [
        "WhatsApp directo",
        "Consejos expertos",
        "Respuesta inmediata",
      ],
    },
    {
      icon: RefreshCcw,
      title: "Política de Devolución",
      text: "30 días para cambios o devoluciones",
      stats: "Sin preguntas",
      features: ["Fácil proceso", "Reembolso rápido", "Sin complicaciones"],
    },
    {
      icon: CheckCircle2,
      title: "Satisfacción Garantizada",
      text: "10,000+ clientes felices nos respaldan",
      stats: "98% satisfacción",
      features: [
        "Reseñas verificadas",
        "Clientes recurrentes",
        "Recomendaciones",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section className="relative w-full py-12 md:py-20 px-4 overflow-x-hidden bg-gradient-to-b from-white via-brand-50/40 to-white">
      {/* BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 md:w-96 md:h-96 bg-gradient-to-br from-brand-100/60 to-brand-50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 md:w-96 md:h-96 bg-gradient-to-tr from-brand-100/60 to-brand-50 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16 px-2"
        >
          <span className="inline-flex items-center gap-2 mb-4 md:mb-6">
            <span className="w-8 h-px bg-brand-600" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
              Experiencia
            </span>
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink mb-4 md:mb-6 px-2">
            La mejor experiencia de{" "}
            <span className="serif-accent text-brand-600">compra online</span>
          </h2>

          <p className="section-sub">
            Más que productos, entregamos confianza, discreción y una
            experiencia de compra cuidadosamente diseñada para tu comodidad y
            seguridad.
          </p>
        </motion.div>

        {/* GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 px-2"
        >
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  transition: { type: "spring", stiffness: 300, damping: 25 },
                }}
                className="group relative"
              >
                {/* CARD */}
                <div className="relative h-full bg-white rounded-2xl border border-brand-100 overflow-hidden shadow-soft hover:shadow-xl hover:shadow-brand-100/60 transition-all duration-500">
                  {/* GRADIENT BORDER */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-600 to-brand-700 opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500" />

                  {/* CONTENT */}
                  <div className="p-4 md:p-6 relative z-10">
                    {/* ICON */}
                    <div className="mb-3 md:mb-5 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-brand-700 group-hover:text-white group-hover:border-transparent group-hover:shadow-brand transition-all duration-500">
                      <Icon className="w-6 h-6 md:w-7 md:h-7" />
                    </div>

                    {/* TITLE */}
                    <h3 className="text-base md:text-lg font-bold text-ink mb-2 group-hover:text-brand-700 transition-colors">
                      {item.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-gray-500 mb-3 md:mb-5 text-xs md:text-sm leading-relaxed">
                      {item.text}
                    </p>

                    {/* STATS */}
                    <div className="mb-3 md:mb-5">
                      <span className="inline-flex items-center gap-1 md:gap-2 px-2.5 md:px-3 py-1 md:py-1.5 bg-brand-50 rounded-full text-xs md:text-sm font-bold text-brand-700">
                        {item.stats}
                      </span>
                    </div>

                    {/* FEATURES */}
                    <div className="space-y-1 md:space-y-2">
                      {item.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1 md:gap-2"
                        >
                          <CheckCircle2 className="w-3 h-3 md:w-3.5 md:h-3.5 text-brand-500 flex-shrink-0" />
                          <span className="text-xs text-gray-500">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA BOTTOM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 md:mt-16 px-2"
        >
          <div className="border border-ink/10 rounded-3xl px-6 md:px-10 py-10 md:py-12 text-center bg-white">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink mb-2">
              ¿Listo para una experiencia{" "}
              <span className="serif-accent text-brand-600">diferente</span>?
            </h3>
            <p className="text-gray-500 text-sm md:text-base mb-6">
              Descubre por qué miles confían en nosotros
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="px-7 py-3 bg-brand-600 text-white font-semibold rounded-full hover:bg-brand-700 transition text-sm inline-flex items-center justify-center gap-2">
                Ver catálogo
                <ArrowRight size={16} />
              </button>
              <button className="px-7 py-3 border border-ink/15 text-ink font-semibold rounded-full hover:border-ink/40 transition text-sm">
                Contactar asesor
              </button>
            </div>
          </div>

          {/* TRUST BADGES */}
          <div className="mt-8 md:mt-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8">
              {[
                { icon: Target, title: "100% Discreto", sub: "Envíos confidenciales" },
                { icon: Rocket, title: "Envío Express", sub: "2-4 horas en ciudad" },
                { icon: Gem, title: "Productos Premium", sub: "Calidad certificada" },
                { icon: Shield, title: "Pago Seguro", sub: "Datos encriptados" },
              ].map((badge, i) => {
                const Icon = badge.icon;
                return (
                  <div key={i} className="flex flex-col items-center p-2">
                    <div className="w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-600 mb-2 md:mb-3">
                      <Icon className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <span className="text-xs md:text-sm font-semibold text-ink">
                      {badge.title}
                    </span>
                    <span className="text-[11px] md:text-xs text-gray-500 mt-0.5">
                      {badge.sub}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MainEntrega;
