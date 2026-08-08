import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL } from "@/config";
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Share2,
  Star,
  Truck,
  Shield,
  Tag,
  Check,
  Ruler,
  Palette,
  Package,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const ProductoDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Estados
  const [producto, setProducto] = useState(null);
  const [productosRecomendados, setProductosRecomendados] = useState([]);
  const [imagenSeleccionada, setImagenSeleccionada] = useState(0);
  const [cantidad, setCantidad] = useState(1);
  const [esFavorito, setEsFavorito] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Cargar producto
  useEffect(() => {
    const cargarProducto = async () => {
      if (!id) {
        setError("No se especificó ID de producto");
        setCargando(false);
        return;
      }

      try {
        setCargando(true);
        setError(null);

        // 1. Cargar producto (slug o id numérico)
        const esIdNumerico = /^\d+$/.test(id);
        const resProducto = await fetch(
          `${API_URL}/api/productos${esIdNumerico ? `/${id}` : `/slug/${id}`}`,
        );

        if (!resProducto.ok) {
          throw new Error(
            `Error ${resProducto.status}: Producto no encontrado`,
          );
        }

        const dataProducto = await resProducto.json();
        const productoData = dataProducto.producto || dataProducto;

        if (!productoData) throw new Error("Producto no encontrado");

        // Formatear producto
        const productoFormateado = {
          id: productoData.id,
          nombre: productoData.nombre,
          categoria: productoData.categoria || productoData.categoria_nombre,
          categoria_id: productoData.categoria_id,
          precio: parseFloat(productoData.precio),
          precio_antes: productoData.precio_antes
            ? parseFloat(productoData.precio_antes)
            : null,
          descuento: productoData.descuento
            ? parseInt(productoData.descuento)
            : null,
          es_oferta: productoData.es_oferta || 0,
          descripcion: productoData.descripcion,
          talla: productoData.talla,
          color: productoData.color,
          // IMÁGENES: puede venir en 'imagenes' (array) o en imagen_cloud1/2/3
          imagenes: [
            ...(Array.isArray(productoData.imagenes)
              ? productoData.imagenes
              : []),
            productoData.imagen_cloud1,
            productoData.imagen_cloud2,
            productoData.imagen_cloud3,
          ]
            .filter((img) => img && img.trim() !== "")
            .filter((img, i, arr) => arr.indexOf(img) === i),
          imagen_principal: productoData.imagen,
          stock: productoData.stock || 10,
          rating: productoData.rating || 4.0,
          reviews: productoData.reviews || 0,
          slug: productoData.slug,
        };

        setProducto(productoFormateado);

        // 2. Cargar productos recomendados (10 aleatorios de misma categoría)
        if (productoFormateado.categoria_id) {
          try {
            const resRecomendados = await fetch(
              `${API_URL}/api/productos?categoria_id=${productoFormateado.categoria_id}&limit=20`,
            );

            if (resRecomendados.ok) {
              const dataRecomendados = await resRecomendados.json();
              const productosRec = Array.isArray(dataRecomendados)
                ? dataRecomendados
                : dataRecomendados.productos || dataRecomendados.data || [];

              // Filtrar el producto actual y aleatorizar
              const filtrados = productosRec
                .filter((p) => p.id !== productoFormateado.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 10);

              setProductosRecomendados(filtrados);
            }
          } catch (errorRec) {
            console.warn("No se pudieron cargar recomendados:", errorRec);
            setProductosRecomendados([]);
          }
        }
      } catch (error) {
        console.error("Error cargando producto:", error);
        setError(error.message || "Error al cargar el producto");
      } finally {
        setCargando(false);
      }
    };

    cargarProducto();
  }, [id]);

  // Helper para imágenes
  const getImageSrc = (imagen) => {
    if (!imagen)
      return "https://via.placeholder.com/600x600/FF6B6B/FFFFFF?text=Imagen+No+Disponible";
    if (imagen.startsWith("http://"))
      return imagen.replace("http://", "https://");
    if (imagen.startsWith("https://")) return imagen;
    return `${API_URL}/${imagen}`;
  };

  // Manejadores
  const agregarAlCarrito = () => {
    if (!producto) return;

    const itemCarrito = {
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: cantidad,
      imagen: producto.imagenes[0],
      talla: producto.talla,
      color: producto.color,
    };

    console.log("Producto al carrito:", itemCarrito);
    alert(`✅ ${producto.nombre} x${cantidad} agregado al carrito`);
  };

  const toggleFavorito = () => {
    setEsFavorito(!esFavorito);
    alert(!esFavorito ? "❤️ Agregado a favoritos" : "💔 Removido de favoritos");
  };

  const compartirProducto = () => {
    if (navigator.share) {
      navigator.share({
        title: producto.nombre,
        text: `Mira este producto: ${producto.nombre} - $${producto.precio.toLocaleString()}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("🔗 Enlace copiado al portapapeles");
    }
  };

  // Estados de carga
  if (cargando) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-brand-600 mx-auto mb-6"></div>
          <p className="text-gray-700 text-lg">Cargando producto...</p>
        </div>
      </div>
    );
  }

  if (error || !producto) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg max-w-md">
          <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">❌</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Producto no encontrado
          </h2>
          <p className="text-gray-600 mb-8">
            {error || "El producto que buscas no existe."}
          </p>
          <button
            onClick={() => navigate("/productos")}
            className="px-8 py-3 bg-brand-600 text-white rounded-lg hover:bg-brand-700 font-medium transition-all"
          >
            <ArrowLeft className="inline w-5 h-5 mr-2" />
            Volver a productos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* MENÚ VOLVER */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/productos")}
            className="flex items-center text-brand-600 hover:text-brand-800 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver a Productos
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* PRODUCTO PRINCIPAL */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* GALERÍA DE IMÁGENES - HASTA 3 FOTOS */}
          <div>
            {/* Imagen principal */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 flex items-center justify-center">
                {producto.imagenes.length > 0 ? (
                  <>
                    <img
                      src={getImageSrc(producto.imagenes[imagenSeleccionada])}
                      alt={producto.nombre}
                      className="w-full h-full object-contain max-h-[500px]"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://via.placeholder.com/600x600/FF6B6B/FFFFFF?text=Imagen+No+Cargada";
                      }}
                    />

                    {/* Controles de navegación si hay más de 1 imagen */}
                    {producto.imagenes.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setImagenSeleccionada((prev) =>
                              prev === 0
                                ? producto.imagenes.length - 1
                                : prev - 1,
                            )
                          }
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 
                            bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg 
                            text-brand-600 hover:bg-white transition-all"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                          onClick={() =>
                            setImagenSeleccionada((prev) =>
                              prev === producto.imagenes.length - 1
                                ? 0
                                : prev + 1,
                            )
                          }
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 
                            bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg 
                            text-brand-600 hover:bg-white transition-all"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <div className="text-center text-gray-400">
                    <div className="text-6xl mb-4">📷</div>
                    <p>Imagen no disponible</p>
                  </div>
                )}
              </div>
            </div>

            {/* MINIATURAS - Muestra 1, 2 o 3 fotos */}
            {producto.imagenes.length > 1 && (
              <div className="flex justify-center gap-4">
                {producto.imagenes.map((imagen, index) => (
                  <button
                    key={index}
                    onClick={() => setImagenSeleccionada(index)}
                    className={`w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden border-2 transition-all ${
                      imagenSeleccionada === index
                        ? "border-brand-600 scale-105 shadow-lg shadow-brand"
                        : "border-gray-300 hover:border-brand-400"
                    }`}
                  >
                    <img
                      src={getImageSrc(imagen)}
                      alt={`Vista ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* INFORMACIÓN DEL PRODUCTO */}
          <div className="space-y-6">
            {/* Categoría y nombre */}
            <div>
              <span className="inline-flex items-center gap-2 text-sm text-brand-600 bg-brand-50 px-4 py-2 rounded-full mb-3">
                <Tag className="w-4 h-4" />
                {producto.categoria || "Categoría"}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {producto.nombre}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(producto.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-300 text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {producto.rating.toFixed(1)} ({producto.reviews} reseñas)
                </span>
              </div>
            </div>

            {/* PRECIO */}
            <div className="py-6 border-y border-gray-200">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-4xl font-bold text-brand-600">
                  ${producto.precio.toLocaleString()}
                </span>

                {/* Precio anterior si hay oferta */}
                {producto.precio_antes &&
                  producto.precio_antes > producto.precio && (
                    <>
                      <span className="text-2xl text-gray-400 line-through">
                        ${producto.precio_antes.toLocaleString()}
                      </span>
                      <span className="bg-brand-100 text-brand-600 px-4 py-1.5 rounded-full font-bold text-sm">
                        {producto.descuento ||
                          Math.round(
                            (1 - producto.precio / producto.precio_antes) * 100,
                          )}
                        % OFF
                      </span>
                    </>
                  )}

                {/* Badge oferta */}
                {producto.es_oferta === 1 && (
                  <span className="bg-gradient-to-r from-brand-500 to-brand-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                    🔥 OFERTA ESPECIAL
                  </span>
                )}
              </div>
            </div>

            {/* DESCRIPCIÓN */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Descripción del producto
              </h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {producto.descripcion ||
                  "Este producto no tiene descripción disponible."}
              </p>
            </div>

            {/* ESPECIFICACIONES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Talla */}
              {producto.talla && (
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200">
                  <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center">
                    <Ruler className="w-6 h-6 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Talla disponible</p>
                    <p className="font-medium text-gray-900">
                      {producto.talla}
                    </p>
                  </div>
                </div>
              )}

              {/* Color */}
              {producto.color && (
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200">
                  <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center">
                    <Palette className="w-6 h-6 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Color</p>
                    <p className="font-medium text-gray-900">
                      {producto.color}
                    </p>
                  </div>
                </div>
              )}

              {/* Envío */}
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <Truck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Envío</p>
                  <p className="font-medium text-gray-900">
                    Gratis en órdenes +$20,000
                  </p>
                </div>
              </div>

              {/* Garantía */}
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Garantía</p>
                  <p className="font-medium text-gray-900">
                    30 días de devolución
                  </p>
                </div>
              </div>
            </div>

            {/* CONTROLES DE COMPRA */}
            <div className="pt-6">
              {/* Cantidad */}
              <div className="mb-6">
                <p className="text-gray-700 mb-3 font-medium">Cantidad</p>
                <div className="flex items-center w-fit border border-gray-300 rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                    className="w-12 h-12 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    −
                  </button>
                  <span className="w-16 text-center font-bold text-xl">
                    {cantidad}
                  </span>
                  <button
                    onClick={() => setCantidad(cantidad + 1)}
                    className="w-12 h-12 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Botón principal */}
              <button
                onClick={agregarAlCarrito}
                className="w-full bg-gradient-to-r from-brand-600 to-brand-700 
                  text-white py-4 rounded-xl font-bold text-lg 
                  hover:from-brand-700 hover:to-brand-800 transition-all 
                  flex items-center justify-center gap-3 mb-4
                  shadow-lg shadow-brand hover:shadow-xl hover:shadow-brand"
              >
                <ShoppingCart className="w-6 h-6" />
                Agregar al Carrito
              </button>

              {/* Botones secundarios */}
              <div className="flex gap-3">
                <button
                  onClick={toggleFavorito}
                  className={`flex-1 py-3 rounded-lg border font-medium flex items-center justify-center gap-2 transition-all ${
                    esFavorito
                      ? "bg-brand-50 border-brand-300 text-brand-600"
                      : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${esFavorito ? "fill-brand-600" : ""}`}
                  />
                  {esFavorito ? "En favoritos" : "Agregar a favoritos"}
                </button>

                <button
                  onClick={compartirProducto}
                  className="flex-1 py-3 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 flex items-center justify-center gap-2 transition-all"
                >
                  <Share2 className="w-5 h-5" />
                  Compartir
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECCIÓN: TE PUEDE INTERESAR - 10 PRODUCTOS ALEATORIOS */}
        {productosRecomendados.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Te puede interesar
                </h2>
                <p className="text-gray-600 mt-2">
                  Productos similares de la misma categoría
                </p>
              </div>
              {producto.categoria_id && (
                <button
                  onClick={() =>
                    navigate(`/productos?categoria=${producto.categoria_id}`)
                  }
                  className="text-brand-600 hover:text-brand-800 font-medium transition-colors"
                >
                  Ver todos →
                </button>
              )}
            </div>

            {/* Grid de 10 productos aleatorios */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {productosRecomendados.map((productoRec) => (
                <div
                  key={productoRec.id}
                  onClick={() =>
                    navigate(`/productos/${productoRec.slug || productoRec.id}`)
                  }
                  className="group bg-white rounded-lg border border-gray-200 
                    overflow-hidden hover:border-brand-400 hover:shadow-lg 
                    transition-all cursor-pointer"
                >
                  {/* Imagen */}
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={getImageSrc(productoRec.imagen || productoRec.imagen_cloud1)}
                      alt={productoRec.nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://via.placeholder.com/300x300/FF6B6B/FFFFFF?text=Producto";
                      }}
                    />
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900 truncate group-hover:text-brand-600 transition-colors">
                      {productoRec.nombre}
                    </h3>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-bold text-brand-600">
                        ${parseFloat(productoRec.precio || 0).toLocaleString()}
                      </span>
                      {productoRec.es_oferta === 1 && (
                        <span className="bg-brand-100 text-brand-600 text-xs px-2 py-1 rounded">
                          Oferta
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductoDetalle;
