import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import { FiShoppingBag, FiTruck, FiShield, FiCreditCard, FiHeadphones, FiArrowRight, FiStar, FiZap, FiGift, FiAward } from 'react-icons/fi';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const response = await productsAPI.getAll({ limit: 8 });
      setFeaturedProducts(response.data.products || []);
    } catch (error) {
      console.error('Error loading products:', error);
      setFeaturedProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section Premium - Estilo Apple */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="space-y-8 animate-fadeIn">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20">
              <FiZap className="text-yellow-400 w-5 h-5" />
              <span className="text-white font-medium">Ofertas Especiales Disponibles</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-8xl font-black text-white leading-tight">
              Tecnología que
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                Transforma
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Descubre los productos más innovadores con hasta <span className="text-yellow-400 font-bold">50% de descuento</span>. 
              Envío gratis en todas las órdenes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link
                to="/products"
                className="group relative px-12 py-5 bg-white text-slate-900 rounded-2xl font-bold text-lg overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                <span className="relative z-10 flex items-center">
                  Comprar Ahora
                  <FiArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>

              <Link
                to="/products"
                className="px-12 py-5 border-2 border-white/30 text-white rounded-2xl font-bold text-lg hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
              >
                Explorar Catálogo
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-16 max-w-3xl mx-auto">
              {[
                { number: '10K+', label: 'Productos' },
                { number: '50K+', label: 'Clientes' },
                { number: '4.9★', label: 'Rating' }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.number}</div>
                  <div className="text-gray-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Premium */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: FiTruck,
                title: 'Envío Express',
                description: 'Entrega en 24-48 horas',
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                icon: FiShield,
                title: 'Garantía Total',
                description: '2 años de cobertura',
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                icon: FiCreditCard,
                title: 'Pago Seguro',
                description: 'Compra protegida 100%',
                gradient: 'from-green-500 to-emerald-500'
              },
              {
                icon: FiHeadphones,
                title: 'Soporte 24/7',
                description: 'Te ayudamos siempre',
                gradient: 'from-orange-500 to-red-500'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                {/* Gradient Border Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}></div>
                
                {/* Icon */}
                <div className={`relative w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>

                {/* Hover Arrow */}
                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <FiArrowRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fadeIn">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-6">
              <FiStar className="text-purple-600" />
              <span className="text-sm font-bold text-purple-600 uppercase tracking-wide">Productos Destacados</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Lo Más <span className="gradient-text">Popular</span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubre los productos más vendidos y mejor valorados por nuestra comunidad
            </p>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 rounded-3xl h-80 mb-4"></div>
                  <div className="space-y-3">
                    <div className="bg-gray-200 h-4 rounded"></div>
                    <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              
              {/* View All Button */}
              <div className="text-center mt-16">
                <Link
                  to="/products"
                  className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  Ver Todos los Productos
                  <FiArrowRight className="ml-3 w-6 h-6" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section Premium */}
      <section className="relative py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/20 backdrop-blur-lg rounded-full border border-white/30 mb-8">
            <FiGift className="text-yellow-300 w-5 h-5" />
            <span className="text-white font-medium">Oferta por Tiempo Limitado</span>
          </div>

          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
            ¿Listo para la mejor
            <br />
            experiencia de compra?
          </h2>
          
          <p className="text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
            Únete a más de 50,000 clientes satisfechos. Regístrate hoy y obtén <span className="font-bold text-yellow-300">20% de descuento</span> en tu primera compra.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="group px-12 py-5 bg-white text-purple-600 rounded-2xl font-bold text-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              <span className="flex items-center">
                Crear Cuenta Gratis
                <FiArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </span>
            </Link>
            
            <Link
              to="/products"
              className="px-12 py-5 border-2 border-white text-white rounded-2xl font-bold text-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
            >
              Explorar Tienda
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-8 mt-16 text-white/80">
            <div className="flex items-center space-x-2">
              <FiShield className="w-5 h-5" />
              <span className="text-sm font-medium">Compra Segura</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiAward className="w-5 h-5" />
              <span className="text-sm font-medium">Garantizado</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiTruck className="w-5 h-5" />
              <span className="text-sm font-medium">Envío Gratis</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;