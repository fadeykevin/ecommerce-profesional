import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI, ordersAPI } from '../../services/api';
import { FiPackage, FiShoppingCart, FiDollarSign, FiUsers, FiTrendingUp, FiEye } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Obtener productos
      const products = await productsAPI.getAll();
      
      // Obtener órdenes
      const orders = await ordersAPI.getAll();
      
      // Calcular estadísticas
      const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);
      const pendingOrders = orders.filter(order => order.status === 'pending').length;
      
      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalRevenue,
        pendingOrders,
      });

      // Órdenes recientes (últimas 5)
      const sortedOrders = orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setRecentOrders(sortedOrders.slice(0, 5));

      // Productos más vendidos
      const productSales = {};
      orders.forEach(order => {
        order.items.forEach(item => {
          const productId = item.product._id || item.product;
          if (productSales[productId]) {
            productSales[productId].quantity += item.quantity;
          } else {
            productSales[productId] = {
              name: item.product.name || 'Producto',
              quantity: item.quantity,
            };
          }
        });
      });

      const topProductsArray = Object.values(productSales)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);
      
      setTopProducts(topProductsArray);
    } catch (error) {
      console.error('Error al cargar datos del dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pendiente';
      case 'processing':
        return 'Procesando';
      case 'shipped':
        return 'Enviado';
      case 'delivered':
        return 'Entregado';
      case 'cancelled':
        return 'Cancelado';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Panel de Administración</h1>
          <p className="text-gray-600 mt-2">Bienvenido al dashboard de tu e-commerce</p>
        </div>

        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Productos */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Productos</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalProducts}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <FiPackage className="text-2xl text-blue-600" />
              </div>
            </div>
            <Link to="/admin/products" className="text-sm text-blue-600 hover:text-blue-700 mt-4 inline-block">
              Ver productos →
            </Link>
          </div>

          {/* Total Órdenes */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Órdenes</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalOrders}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <FiShoppingCart className="text-2xl text-green-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              {stats.pendingOrders} pendientes
            </p>
          </div>

          {/* Ingresos Totales */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Ingresos Totales</p>
                <p className="text-3xl font-bold text-gray-900">
                  ${stats.totalRevenue.toLocaleString('es-CL')}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <FiDollarSign className="text-2xl text-purple-600" />
              </div>
            </div>
            <p className="text-sm text-green-600 mt-4 flex items-center">
              <FiTrendingUp className="mr-1" />
              +12% vs mes anterior
            </p>
          </div>

          {/* Órdenes Pendientes */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Órdenes Pendientes</p>
                <p className="text-3xl font-bold text-gray-900">{stats.pendingOrders}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <FiUsers className="text-2xl text-yellow-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Requieren atención
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Órdenes Recientes */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Órdenes Recientes</h2>
              <Link to="/admin/orders" className="text-sm text-blue-600 hover:text-blue-700">
                Ver todas →
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No hay órdenes recientes</p>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order._id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium text-gray-900">
                          Orden #{order._id.slice(-8).toUpperCase()}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString('es-CL')}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600">
                        {order.items.length} producto(s)
                      </p>
                      <p className="font-semibold text-gray-900">
                        ${order.totalPrice.toLocaleString('es-CL')} CLP
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Productos Más Vendidos */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Productos Más Vendidos</h2>
              <Link to="/admin/products" className="text-sm text-blue-600 hover:text-blue-700">
                Ver todos →
              </Link>
            </div>

            {topProducts.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No hay datos de ventas</p>
            ) : (
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.quantity} vendidos</p>
                      </div>
                    </div>
                    <FiEye className="text-gray-400" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/admin/products"
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-6 hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
          >
            <FiPackage className="text-3xl mb-3" />
            <h3 className="text-lg font-bold mb-2">Gestionar Productos</h3>
            <p className="text-blue-100 text-sm">Crear, editar o eliminar productos</p>
          </Link>

          <Link
            to="/admin/orders"
            className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg p-6 hover:from-green-700 hover:to-green-800 transition-all shadow-lg"
          >
            <FiShoppingCart className="text-3xl mb-3" />
            <h3 className="text-lg font-bold mb-2">Ver Órdenes</h3>
            <p className="text-green-100 text-sm">Administrar todas las órdenes</p>
          </Link>

          <Link
            to="/products"
            className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg p-6 hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg"
          >
            <FiEye className="text-3xl mb-3" />
            <h3 className="text-lg font-bold mb-2">Ver Tienda</h3>
            <p className="text-purple-100 text-sm">Vista de cliente</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;