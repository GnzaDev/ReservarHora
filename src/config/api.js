// Configuración centralizada para la API PHP
export const API_CONFIG = {
  // URL base de la API (cambiar según tu configuración)
  BASE_URL: 'http://localhost:8000',
  
  // Endpoints de la API (rutas directas a archivos PHP)
  ENDPOINTS: {
    RESERVAS: '/api/reservas.php',
    SERVICIOS: '/api/servicios.php',
    DISPONIBILIDAD: '/api/disponibilidad.php',
    AUTH: '/api/auth.php',
  },
  
  // Configuración de headers por defecto
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  
  // Timeout para las peticiones (en milisegundos)
  TIMEOUT: 10000,
  
  // Configuración de reintentos
  RETRY_CONFIG: {
    maxRetries: 3,
    retryDelay: 1000,
  }
};

// Función helper para construir URLs completas
export const buildApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Función helper para manejar errores de la API
export const handleApiError = (error, context = '') => {
  console.error(`API Error in ${context}:`, error);
  
  if (error.response) {
    // Error de respuesta del servidor
    return {
      success: false,
      error: `Error del servidor: ${error.response.status}`,
      details: error.response.data
    };
  } else if (error.request) {
    // Error de red
    return {
      success: false,
      error: 'Error de conexión. Verifica que el backend esté ejecutándose.',
      details: error.message
    };
  } else {
    // Otros errores
    return {
      success: false,
      error: error.message || 'Error desconocido',
      details: error
    };
  }
};

// Función helper para validar respuestas de la API
export const validateApiResponse = (response) => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response;
};

// Función helper para hacer peticiones HTTP con configuración estándar
export const apiRequest = async (url, options = {}) => {
  const config = {
    headers: {
      ...API_CONFIG.DEFAULT_HEADERS,
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    return validateApiResponse(response);
  } catch (error) {
    throw error;
  }
};
