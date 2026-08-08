import { useState, useEffect } from "react";
import {
  ShoppingCart,
  Menu,
  X,
  Search,
  Truck,
  Instagram,
  Facebook,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cart, setShowCart } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.cantidad, 0);

  const navItems = [
    { name: "Inicio", path: "/" },
    { name: "Productos", path: "/productos" },
    { name: "Ofertas", path: "/productos?oferta=true&filtro=ofertas" },
    { name: "Contacto", path: "/contacto" },
  ];

  const socialLinks = {
    instagram: "https://instagram.com/puntog_24",
    facebook: "https://www.facebook.com/profile.php?id=61564262671078",
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="bg-brand-600 text-white text-[11px] md:text-xs tracking-wide py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2">
          <Truck size={12} className="text-brand-100 flex-shrink-0" />
          <span className="truncate">
            Envío gratis en compras +$200.000 &nbsp;·&nbsp; Despachos a
            Colombia
          </span>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header
        className={`sticky top-0 z-50 bg-cream/85 backdrop-blur-xl border-b border-ink/10 transition-shadow ${
          scrolled ? "shadow-[0_1px_0_rgba(28,25,23,0.06)]" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <img
              src="/imagenes/logonalga.png"
              alt="Punto G"
              className="h-9 md:h-10 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='10' fill='%23e11d48'/%3E%3Ctext x='20' y='26' font-family='Georgia' font-size='16' fill='white' text-anchor='middle'%3EG%3C/text%3E%3C/svg%3E";
              }}
            />
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-ink">
              Punto<span className="text-brand-600">G</span>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium tracking-wide transition-colors ${
                    isActive ? "text-brand-600" : "text-gray-600 hover:text-ink"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-px bg-brand-600" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="hidden md:flex p-2.5 rounded-full text-gray-600 hover:text-brand-600 transition-colors"
              aria-label="Buscar productos"
            >
              <Search size={18} />
            </button>

            <button
              onClick={() => setShowCart(true)}
              className="p-2.5 rounded-full relative text-gray-700 hover:text-brand-600 transition-colors"
              aria-label="Carrito de compras"
            >
              <ShoppingCart size={19} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2.5 rounded-full text-gray-700 hover:text-brand-600 transition-colors"
              aria-label="Abrir menú"
            >
              <Menu size={21} />
            </button>
          </div>
        </div>

        {/* SEARCH (DESKTOP) */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-ink/10 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar productos..."
                    className="w-full pl-10 pr-4 py-2.5 bg-cream rounded-full border border-ink/10 focus:outline-none focus:border-brand-500 text-sm"
                    autoFocus
                  />
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={16}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", ease: "easeOut", duration: 0.25 }}
              className="fixed top-0 left-0 h-full w-[290px] max-w-[85%] bg-cream z-50 overflow-y-auto border-r border-ink/10"
            >
              <div className="h-16 px-4 border-b border-ink/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/imagenes/logonalga.png"
                    alt="Punto G"
                    className="h-9 w-auto object-contain"
                    onError={(e) => {
                      e.currentTarget.src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='10' fill='%23e11d48'/%3E%3Ctext x='20' y='26' font-family='Georgia' font-size='16' fill='white' text-anchor='middle'%3EG%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  <span className="text-xl font-extrabold tracking-tight text-ink">
                    Punto<span className="text-brand-600">G</span>
                  </span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-full text-gray-500 hover:text-brand-600 transition"
                  aria-label="Cerrar menú"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-4 border-b border-ink/10">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar..."
                    className="w-full pl-9 pr-3 py-2 bg-white rounded-full border border-ink/10 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:border-brand-500"
                  />
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={15}
                  />
                </div>
              </div>

              <nav className="px-4 py-2">
                {navItems.map((item, i) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3.5 text-sm font-medium border-b border-ink/5 transition-colors ${
                        isActive ? "text-brand-600" : "text-gray-700"
                      }`
                    }
                  >
                    <span>{item.name}</span>
                    <span className="font-display italic text-xs text-gray-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </NavLink>
                ))}
              </nav>

              <div className="px-4 py-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-3">
                  Síguenos
                </p>
                <div className="flex gap-2">
                  <a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-ink/10 text-gray-600 text-xs hover:text-brand-600 hover:border-ink/30 transition-colors"
                  >
                    <Instagram size={14} /> Instagram
                  </a>
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-ink/10 text-gray-600 text-xs hover:text-brand-600 hover:border-ink/30 transition-colors"
                  >
                    <Facebook size={14} /> Facebook
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
