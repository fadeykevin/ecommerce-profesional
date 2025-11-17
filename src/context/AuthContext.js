import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';
import { toast } from 'react-toastify';

// Crear el contexto
const AuthContext = createContext();

// Hook personalizado para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};

// Proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Verificar si hay un usuario en localStorage al cargar
  useEffect(() => {
    const checkAuth = () => {
      try {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');

        if (token && savedUser) {
          setUser(JSON.parse(savedUser));
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error al verificar autenticación:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Función de registro
  const register = async (userData) => {
    try {
      setLoading(true);
      const data = await authAPI.register(userData);
      
      setUser(data.user);
      setIsAuthenticated(true);
      
      toast.success('¡Registro exitoso! Bienvenido a nuestra tienda 🎉');
      return { success: true, data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al registrarse';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Función de login
  const login = async (credentials) => {
    try {
      setLoading(true);
      const data = await authAPI.login(credentials);
      
      setUser(data.user);
      setIsAuthenticated(true);
      
      toast.success(`¡Bienvenido de nuevo, ${data.user.name}! 👋`);
      return { success: true, data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al iniciar sesión';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Función de logout
  const logout = () => {
    authAPI.logout();
    setUser(null);
    setIsAuthenticated(false);
    toast.info('Sesión cerrada correctamente. ¡Hasta pronto! 👋');
  };

  // Actualizar perfil
  const updateProfile = async (userData) => {
    try {
      setLoading(true);
      const data = await authAPI.updateProfile(userData);
      
      setUser(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      toast.success('Perfil actualizado correctamente ✅');
      return { success: true, data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al actualizar perfil';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Verificar si el usuario es administrador
  const isAdmin = () => {
    return user?.role === 'admin';
  };

  // Valor del contexto
  const value = {
    user,
    loading,
    isAuthenticated,
    register,
    login,
    logout,
    updateProfile,
    isAdmin,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;