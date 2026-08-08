import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  User,
  Mail,
  MessageSquare,
  Phone,
  CheckCircle,
  AlertCircle,
  Clock,
  Shield,
  HeadphonesIcon,
} from "lucide-react";
import { API_URL } from "@/config";

export default function ContactForm() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });

  const [loading, setLoading] = useState(false);
  const [, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [formVisible, setFormVisible] = useState(true);

  const asuntos = [
    "Consulta general",
    "Soporte técnico",
    "Asesoría personalizada",
    "Información de envíos",
    "Problemas con pedido",
    "Devoluciones",
    "Facturación",
    "Otro",
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!form.nombre.trim()) newErrors.nombre = "El nombre es requerido";
    if (!form.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email inválido";
    }
    if (!form.asunto) newErrors.asunto = "Selecciona un asunto";
    if (!form.mensaje.trim()) newErrors.mensaje = "El mensaje es requerido";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const enviar = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setErrors({});

    try {
      const res = await fetch(`${API_URL}/api/contacto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!data.ok) throw new Error("Error en el servidor");

      setSubmitted(true);
      setFormVisible(false);
      setForm({ nombre: "", email: "", telefono: "", asunto: "", mensaje: "" });

      setTimeout(() => {
        setFormVisible(true);
        setSubmitted(false);
      }, 5000);
    } catch {
      setErrors({ submit: "Error al enviar el mensaje. Intenta nuevamente." });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const supportFeatures = [
    { icon: <Clock className="w-4 h-4" />, text: "Respuesta en 24h" },
    { icon: <Shield className="w-4 h-4" />, text: "Privacidad garantizada" },
    { icon: <HeadphonesIcon className="w-4 h-4" />, text: "Asesoría experta" },
  ];

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-cream px-4 py-3 text-sm transition-colors focus:outline-none focus:border-brand-500 ${
      hasError ? "border-brand-300" : "border-ink/10"
    }`;

  const labelClass = "block text-[11px] uppercase tracking-[0.18em] text-gray-400 mb-2";

  return (
    <section className="py-16 md:py-24 bg-cream border-t border-ink/10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Cabecera editorial */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-brand-600" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-600">
              Contacto
            </span>
            <span className="w-8 h-px bg-brand-600" />
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink mb-4">
            Estamos aquí para{" "}
            <span className="serif-accent text-brand-600">ayudarte</span>
          </h2>

          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
            Nuestro equipo de expertos está listo para responder todas tus
            preguntas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Info panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-ink/10 p-6 md:p-8 h-full">
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-6">
                Información de contacto
              </h3>

              <div className="space-y-4 mb-8">
                {supportFeatures.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 border-b border-ink/5 pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="text-brand-600 flex-shrink-0">
                      {feature.icon}
                    </span>
                    <span className="text-sm text-gray-600 font-medium">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <h4 className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-4">
                  Otros medios
                </h4>
                <div className="space-y-2.5">
                  <a
                    href="https://wa.me/573183704240"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-brand-600 text-white rounded-full font-medium text-sm flex items-center justify-center gap-2 hover:bg-brand-700 transition-colors"
                  >
                    <MessageSquare size={14} />
                    WhatsApp
                  </a>
                  <a
                    href="mailto:puntogsexshop2024@hotmail.com"
                    className="w-full py-2.5 px-4 border border-ink/15 text-ink rounded-full font-medium text-sm flex items-center justify-center gap-2 hover:border-ink/40 transition-colors"
                  >
                    <Mail size={14} />
                    puntogsexshop2024@hotmail.com
                  </a>
                </div>
              </div>

              <div className="border-t border-ink/10 pt-6">
                <h4 className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-3">
                  Horarios de atención
                </h4>
                <p className="text-sm text-gray-500">
                  Lunes a Viernes: 8am - 6pm
                </p>
                <p className="text-sm text-gray-500">Sábados: 9am - 2pm</p>
              </div>
            </div>
          </div>

          {/* Form panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {formVisible ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="bg-white rounded-2xl border border-ink/10 overflow-hidden">
                    <div className="px-6 md:px-8 pt-6 md:pt-8 pb-4 border-b border-ink/10">
                      <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                        Formulario de contacto
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">
                        Completa los campos y te responderemos
                      </p>
                    </div>

                    <form onSubmit={enviar} className="p-6 md:p-8">
                      {errors.submit && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mb-6 p-4 bg-cream border border-brand-200 rounded-xl flex items-start gap-3"
                        >
                          <AlertCircle className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-brand-700">
                            {errors.submit}
                          </p>
                        </motion.div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                        <div>
                          <label className={labelClass}>Nombre completo *</label>
                          <div className="relative">
                            <input
                              type="text"
                              value={form.nombre}
                              onChange={(e) =>
                                handleChange("nombre", e.target.value)
                              }
                              className={`${inputClass(!!errors.nombre)} pl-9`}
                              placeholder="Ingresa tu nombre"
                            />
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          </div>
                          {errors.nombre && (
                            <p className="mt-1 text-xs text-brand-600">
                              {errors.nombre}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className={labelClass}>Email *</label>
                          <div className="relative">
                            <input
                              type="email"
                              value={form.email}
                              onChange={(e) =>
                                handleChange("email", e.target.value)
                              }
                              className={`${inputClass(!!errors.email)} pl-9`}
                              placeholder="tu@email.com"
                            />
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          </div>
                          {errors.email && (
                            <p className="mt-1 text-xs text-brand-600">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className={labelClass}>
                            Teléfono (opcional)
                          </label>
                          <div className="relative">
                            <input
                              type="tel"
                              value={form.telefono}
                              onChange={(e) =>
                                handleChange("telefono", e.target.value)
                              }
                              className={`${inputClass(false)} pl-9`}
                              placeholder="+57 300 123 4567"
                            />
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Asunto *</label>
                          <select
                            value={form.asunto}
                            onChange={(e) =>
                              handleChange("asunto", e.target.value)
                            }
                            className={inputClass(!!errors.asunto)}
                          >
                            <option value="">Selecciona un asunto</option>
                            {asuntos.map((asunto) => (
                              <option key={asunto} value={asunto}>
                                {asunto}
                              </option>
                            ))}
                          </select>
                          {errors.asunto && (
                            <p className="mt-1 text-xs text-brand-600">
                              {errors.asunto}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mb-6">
                        <label className={labelClass}>Mensaje *</label>
                        <div className="relative">
                          <textarea
                            rows="4"
                            value={form.mensaje}
                            onChange={(e) =>
                              handleChange("mensaje", e.target.value)
                            }
                            className={`${inputClass(!!errors.mensaje)} resize-none`}
                            placeholder="Describe tu consulta..."
                          />
                          <div className="absolute bottom-3 right-4 text-xs text-gray-400">
                            {form.mensaje.length}/1000
                          </div>
                        </div>
                        {errors.mensaje && (
                          <p className="mt-1 text-xs text-brand-600">
                            {errors.mensaje}
                          </p>
                        )}
                      </div>

                      <div className="flex items-start gap-2 p-3 bg-cream rounded-xl mb-6">
                        <Shield className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-gray-500">
                          Tu información está protegida. No compartimos tus
                          datos.
                        </p>
                      </div>

                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Enviar mensaje
                          </>
                        )}
                      </motion.button>
                    </form>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="bg-white rounded-2xl border border-ink/10 overflow-hidden">
                    <div className="p-8 md:p-12 text-center">
                      <div className="w-16 h-16 rounded-full bg-brand-50 border border-brand-100 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-8 h-8 text-brand-600" />
                      </div>
                      <h3 className="text-2xl font-extrabold tracking-tight text-ink mb-3">
                        Mensaje enviado con{" "}
                        <span className="serif-accent text-brand-600">éxito</span>
                      </h3>
                      <p className="text-gray-500 text-sm md:text-base mb-8 max-w-md mx-auto">
                        Nos pondremos en contacto en menos de 24 horas. Revisaremos
                        tu consulta y un especialista te responderá.
                      </p>

                      <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                          onClick={() => {
                            setFormVisible(true);
                            setSubmitted(false);
                          }}
                          className="px-7 py-3 bg-brand-600 text-white font-semibold rounded-full hover:bg-brand-700 transition text-sm"
                        >
                          Enviar otro mensaje
                        </button>
                        <button
                          onClick={() => (window.location.href = "/")}
                          className="px-7 py-3 border border-ink/15 text-ink font-semibold rounded-full hover:border-ink/40 transition text-sm"
                        >
                          Volver al inicio
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
