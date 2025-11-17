import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag } from 'react-icons/fi';

const Cart = () => {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    getSubtotal,
    getTax,
    getShipping,
    getTotal,
  } = useCart();

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Formatear precio
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      closeCart();
      navigate('/login', { state: { from: '/checkout' } });
    } else {
      closeCart();
      navigate('/checkout');
    }
  };

  // Imagen por defecto
  const defaultImage = 'https://via.placeholder.com/100x100.png?text=Producto';

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay oscuro */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={closeCart}
      />

      {/* Panel del Carrito */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FiShoppingBag className="text-2xl" />
            <h2 className="text-xl font-bold">Mi Carrito</h2>
          </div>
          <button
            onClick={closeCart}
            className="text-white hover:text-gray-200 transition"
          >
            <FiX className="text-2xl" />
          </button>
        </div>

        {/* Contenido del Carrito */}
        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <FiShoppingBag className="text-gray-300 text-6xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Tu carrito está vacío
            </h3>
            <p className="text-gray-500 mb-6">
              ¡Agrega productos para comenzar tu compra!
            </p>
            <Link
              to="/products"
              onClick={closeCart}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Ver Productos
            </Link>
          </div>
        ) : (
          <>
            {/* Lista de Productos */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-gray-50 rounded-lg p-3 flex items-center space-x-3 shadow-sm"
                >
                  {/* Imagen */}
                  <img
                    src={item.image || defaultImage}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = defaultImage;
                    }}
                  />

                  {/* Información */}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
                      {item.name}
                    </h4>
                    <p className="text-blue-600 font-bold text-sm mb-2">
                      {formatPrice(item.price)}
                    </p>

                    {/* Controles de Cantidad */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => decrementQuantity(item._id)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 w-7 h-7 rounded-full flex items-center justify-center transition"
                      >
                        <FiMinus className="text-sm" />
                      </button>
                      
                      <span className="font-semibold text-gray-900 w-8 text-center">
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => incrementQuantity(item._id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white w-7 h-7 rounded-full flex items-center justify-center transition"
                      >
                        <FiPlus className="text-sm" />
                      </button>
                      
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="ml-auto text-red-500 hover:text-red-700 transition"
                      >
                        <FiTrash2 className="text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Resumen y Checkout */}
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              {/* Desglose de Precios */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal:</span>
                  <span>{formatPrice(getSubtotal())}</span>
                </div>
                
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Impuestos (16%):</span>
                  <span>{formatPrice(getTax())}</span>
                </div>
                
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Envío:</span>
                  <span>{getShipping() === 0 ? 'GRATIS' : formatPrice(getShipping())}</span>
                </div>
                
                <div className="border-t border-gray-300 pt-2 mt-2">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total:</span>
                    <span className="text-blue-600">{formatPrice(getTotal())}</span>
                  </div>
                </div>
              </div>

              {/* Botón de Checkout */}
              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
              >
                {isAuthenticated ? 'Proceder al Pago' : 'Ingresar para Comprar'}
              </button>

              {/* Mensaje de envío gratis */}
              {getSubtotal() < 50 && (
                <p className="text-xs text-center text-gray-500 mt-2">
                  ¡Agrega {formatPrice(50 - getSubtotal())} más para envío gratis!
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;