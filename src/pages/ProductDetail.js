import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productsAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiHeart, FiShare2, FiPackage, FiTruck, FiShield, FiArrowLeft } from 'react-icons/fi';
import { AiOutlineTag } from 'react-icons/ai';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const data = await productsAPI.getById(id);
      setProduct(data);
      
      // Obtener productos relacionados (misma categoría)
      const allProducts = await productsAPI.getAll();
      const related = allProducts
        .filter(p => p.category === data.category && p._id !== data._id)
        .slice(0, 4);
      setRelatedProducts(related);
    } catch (error) {
      console.error('Error al cargar producto:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity });
    }
  };

  const isInCart = cart.some(item => item._id === product?._id);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-gray-200 rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Producto no encontrado</h2>
          <Link to="/products" className="text-blue-600 hover:text-blue-700">
            Volver a productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center text-sm text-gray-600">
          <Link to="/" className="hover:text-blue-600">Inicio</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-blue-600">Productos</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        {/* Botón volver */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <FiArrowLeft className="mr-2" />
          Volver
        </button>

        {/* Contenido principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Imágenes del producto */}
          <div>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-4">
              <img
                src={product.image || 'https://via.placeholder.com/600x600?text=Producto'}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>
            {/* Miniaturas (si tuvieras múltiples imágenes) */}
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`bg-white rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={product.image || 'https://via.placeholder.com/150?text=Img'}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Información del producto */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* Categoría */}
            <div className="flex items-center text-sm text-blue-600 mb-2">
              <AiOutlineTag className="mr-1" />
              {product.category}
            </div>

            {/* Nombre */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

            {/* Precio */}
            <div className="mb-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                ${product.price?.toLocaleString('es-CL')} CLP
              </div>
              <p className="text-sm text-gray-500">Impuestos incluidos</p>
            </div>

            {/* Descripción */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Stock */}
            <div className="mb-6">
              <div className="flex items-center">
                <FiPackage className={`mr-2 ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className={`font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {product.stock > 0 ? `${product.stock} unidades disponibles` : 'Agotado'}
                </span>
              </div>
            </div>

            {/* Cantidad y Agregar al carrito */}
            {product.stock > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cantidad
                </label>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-6 py-2 font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm text-gray-500">
                    Máximo: {product.stock}
                  </span>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors flex items-center justify-center ${
                    isInCart
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <FiShoppingCart className="mr-2" />
                  {isInCart ? 'Producto en el carrito' : 'Agregar al carrito'}
                </button>
              </div>
            )}

            {/* Botones adicionales */}
            <div className="flex space-x-3 mb-6">
              <button className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center">
                <FiHeart className="mr-2" />
                Favoritos
              </button>
              <button className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center">
                <FiShare2 className="mr-2" />
                Compartir
              </button>
            </div>

            {/* Características */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Características</h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <FiTruck className="text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Envío gratis</p>
                    <p className="text-sm text-gray-600">En compras superiores a $50.000</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FiShield className="text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Compra segura</p>
                    <p className="text-sm text-gray-600">Protección del comprador incluida</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FiPackage className="text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Devoluciones</p>
                    <p className="text-sm text-gray-600">30 días para devoluciones gratuitas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Productos relacionados */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Productos relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct._id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;