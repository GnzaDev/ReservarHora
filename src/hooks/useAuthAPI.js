import { useState, useEffect } from 'react';
import { buildApiUrl, API_CONFIG } from '../config/api';

export const useAuthAPI = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Verificar si hay un token guardado al cargar
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Función de login
  const signIn = async (email, password) => {
    console.log('🔐 Intentando login con:', email);
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.AUTH), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log('📡 Respuesta del servidor:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Error de autenticación');
      }

      if (data.success) {
        console.log('✅ Login exitoso, guardando datos...');
        // Guardar token y datos del usuario
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user_data', JSON.stringify(data.user));
        setUser(data.user);
        
        return { success: true, data: data.user };
      } else {
        throw new Error(data.message || 'Error de autenticación');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Función de logout
  const signOut = async () => {
    try {
      // Limpiar datos locales
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      setUser(null);
      
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Función para verificar el token
  const verifyToken = async () => {
    const token = localStorage.getItem('auth_token');
    
    if (!token) {
      return false;
    }

    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.AUTH), {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setUser(data.user);
        localStorage.setItem('user_data', JSON.stringify(data.user));
        return true;
      } else {
        // Token inválido, limpiar datos
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
        setUser(null);
        return false;
      }
    } catch (err) {
      console.error('Error verificando token:', err);
      return false;
    }
  };

  return {
    user,
    loading,
    error,
    signIn,
    signOut,
    verifyToken,
    isAuthenticated: !!user,
  };
};
