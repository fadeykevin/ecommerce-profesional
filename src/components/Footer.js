import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiHeart } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg">
                <FiShoppingCart className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-white">E-Shop</span>
                <div className="text-xs text-gray-400 -mt-1">Tu tienda online</div>
              </div>
            </Link>
            
            <p className="text-gray-400 leading-relaxed">
              Los mejores productos de tecnología y electrónica con envío gratuito y garantía de calidad.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-3">
              {[
                { icon: FiFacebook, color: 'hover:bg-blue-600', url: 'https://facebook.com' },
                { icon: FiTwitter, color: 'hover:bg-sky-500', url: 'https://twitter.com' },
                { icon: FiInstagram, color: 'hover:bg-pink-600', url: 'https://instagram.com' },
                { icon: FiLinkedin, color: 'hover:bg-blue-700', url: 'https://linkedin.com' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 ${social.color} hover:text-white transition-all transform hover:scale-110`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Enlaces Rápidos
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Inicio', path: '/' },
                { name: 'Productos', path: '/products' },
                { name: 'Sobre Nosotros', path: '/about' },
                { name: 'Contacto', path: '/contact' },
                { name: 'Blog', path: '/blog' }
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white hover:translate-x-2 inline-block transition-all duration-300"
                  >
                    → {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Atención al Cliente
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {[
                'Mi Cuenta',
                'Historial de Pedidos',
                'Lista de Deseos',
                'Seguimiento de Envío',
                'Devoluciones',
                'Ayuda & FAQ'
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white hover:translate-x-2 inline-block transition-all duration-300"
                  >
                    → {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Contacto
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-medium">Dirección</div>
                  <div className="text-gray-400 text-sm">123 Calle Principal, Santiago, Chile</div>
                </div>
              </li>
              
              <li className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FiPhone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-medium">Teléfono</div>
                  <div className="text-gray-400 text-sm">+56 9 1234 5678</div>
                </div>
              </li>
              
              <li className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FiMail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-medium">Email</div>
                  <div className="text-gray-400 text-sm">info@eshop.com</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-white font-bold text-2xl mb-3">
              Suscríbete a nuestro Newsletter
            </h3>
            <p className="text-gray-400 mb-6">
              Recibe las mejores ofertas y novedades directamente en tu correo
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-600 transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all"
              >
                Suscribirse
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} E-Shop. Todos los derechos reservados.
            </div>
            
            <div className="flex items-center text-gray-400 text-sm">
              Hecho con <FiHeart className="mx-2 text-red-500 animate-pulse" /> por E-Shop Team
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Términos de Servicio
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-gray-950 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-4 text-gray-500 text-xs">
            <span>Métodos de pago aceptados:</span>
            <div className="flex items-center space-x-3">
              {['VISA', 'Mastercard', 'PayPal', 'American Express'].map((method, index) => (
                <div key={index} className="px-3 py-1 bg-gray-900 rounded border border-gray-800 text-gray-400 font-medium">
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;