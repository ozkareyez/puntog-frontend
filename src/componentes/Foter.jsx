import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Mail,
  Shield,
  Truck,
  Lock,
  Heart,
  Phone,
  MapPin,
  Send,
} from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert("¡Gracias por suscribirte a nuestro newsletter!");
    setEmail("");
  };

  const navLinks = [
    { to: "/productos", label: "Productos" },
    { to: "/nosotros", label: "Sobre Nosotros" },
    { to: "/contacto", label: "Contacto" },
  ];

  const legalLinks = [
    { to: "/politica-de-privacidad", label: "Política de Privacidad" },
    { to: "/terminos-y-condiciones", label: "Términos y Condiciones" },
    { to: "/cambios-y-devoluciones", label: "Cambios y Devoluciones" },
    { to: "/politica-de-cookies", label: "Política de Cookies" },
    { to: "/uso-responsable", label: "Uso Responsable +18" },
    { to: "/garantias", label: "Garantías y Servicio" },
    { to: "/politicas-envios", label: "Política de Envíos" },
    { to: "/pagos", label: "Métodos de Pago" },
  ];

  const contactItems = [
    { icon: Phone, label: "Atención 24/7", value: "+57 318 370 4240" },
    {
      icon: Mail,
      label: "Email",
      value: "puntogsexshop2024@hotmail.com",
    },
    { icon: MapPin, label: "Ubicación", value: "Cali, Colombia" },
  ];

  const certs = [
    { icon: Lock, title: "Compra Segura", text: "Datos encriptados SSL" },
    { icon: Truck, title: "Envíos Discretos", text: "Todo Colombia" },
    { icon: Shield, title: "Privacidad", text: "Embalaje neutro" },
    { icon: Heart, title: "Calidad Premium", text: "Productos certificados" },
  ];

  return (
    <footer className="bg-white border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14 mb-12">
          {/* Marca + newsletter */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/imagenes/logonalga.png"
                alt="Punto G"
                className="h-11 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.src =
                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='40' viewBox='0 0 100 40'%3E%3Crect width='100' height='40' rx='8' fill='%23e11d48'/%3E%3Ctext x='50' y='22' font-family='Arial' font-size='14' fill='white' text-anchor='middle'%3EPUNTO G%3C/text%3E%3C/svg%3E";
                }}
              />
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                  Punto<span className="text-brand-600">G</span>
                </h2>
                <p className="text-xs text-brand-600 font-medium tracking-wide">
                  Sex Shop Premium
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed mb-8">
              Tu tienda erótica de confianza. Productos sensuales, lencería y
              juguetes diseñados para elevar el placer. Envíos 100% discretos y
              seguros en todo Colombia.
            </p>

            <div>
              <h4 className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-4">
                Newsletter
              </h4>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Tu email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-cream border border-ink/10 rounded-full focus:outline-none focus:border-brand-500 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-brand-600 text-white rounded-full hover:bg-brand-700 transition-colors font-medium text-sm flex items-center gap-2"
                >
                  <Send size={14} />
                  Suscribir
                </button>
              </form>
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-5">
              Navegación
            </h3>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-gray-500 hover:text-brand-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Información legal */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-5">
              Información Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-gray-500 hover:text-brand-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto + redes */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-5">
              Contacto
            </h3>

            <div className="space-y-4 mb-8">
              {contactItems.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon
                    className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="font-medium text-ink text-sm">{item.label}</p>
                    <p className="text-gray-500 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <h4 className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-4">
              Síguenos
            </h4>
            <div className="flex gap-3">
              {[
                {
                  href: "https://www.instagram.com/puntog_24",
                  icon: <Instagram size={18} />,
                  label: "Instagram",
                },
                {
                  href: "https://www.facebook.com/profile.php?id=61564262671078",
                  icon: <Facebook size={18} />,
                  label: "Facebook",
                },
                {
                  href: "mailto:puntogsexshop2024@hotmail.com",
                  icon: <Mail size={18} />,
                  label: "Email",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-ink/15 text-gray-500 flex items-center justify-center hover:border-brand-600 hover:text-brand-600 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Certificaciones */}
        <div className="border-t border-ink/10 py-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certs.map((c) => (
              <div key={c.title} className="flex items-center gap-3">
                <c.icon className="w-5 h-5 text-brand-600 flex-shrink-0" />
                <div>
                  <p className="font-medium text-ink text-sm">{c.title}</p>
                  <p className="text-gray-400 text-xs">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sección inferior */}
        <div className="border-t border-ink/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()}{" "}
                <span className="font-semibold text-ink">
                  Punto G Sex Shop
                </span>{" "}
                — Todos los derechos reservados. Adultos +18
              </p>
              <p className="text-gray-400 text-xs mt-2">
                Este sitio está destinado exclusivamente a mayores de edad. El
                contenido puede incluir material para adultos.
              </p>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-3">
              <span className="text-xs text-gray-500">
                Métodos de pago:
              </span>
              {["Nequi", "PSE", "Efectivo"].map((method) => (
                <span
                  key={method}
                  className="px-3 py-1 border border-ink/10 rounded-full text-xs text-gray-600"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
