import { useState, useEffect } from 'react';

import { buildApiUrl, API_CONFIG, handleApiError } from '../config/api';

export const useServiciosAPI = () => {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Obtener todos los servicios
  const fetchServicios = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.SERVICIOS));
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setServicios(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching servicios:', err);
    } finally {
      setLoading(false);
    }
  };

  // Crear nuevo servicio
  const createServicio = async (servicioData) => {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.SERVICIOS), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(servicioData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        // Recargar la lista de servicios
        await fetchServicios();
        return { success: true, data: result };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error('Error creating servicio:', err);
      return { success: false, error: err.message };
    }
  };

  // Actualizar servicio
  const updateServicio = async (id, servicioData) => {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.SERVICIOS), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, ...servicioData }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        // Recargar la lista de servicios
        await fetchServicios();
        return { success: true, data: result };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error('Error updating servicio:', err);
      return { success: false, error: err.message };
    }
  };

  // Eliminar servicio
  const deleteServicio = async (id) => {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.SERVICIOS) + `?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        // Recargar la lista de servicios
        await fetchServicios();
        return { success: true, data: result };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error('Error deleting servicio:', err);
      return { success: false, error: err.message };
    }
  };

  // Cargar servicios al montar el componente
  useEffect(() => {
    fetchServicios();
  }, []);

  return {
    servicios,
    loading,
    error,
    fetchServicios,
    createServicio,
    updateServicio,
    deleteServicio,
  };
};
