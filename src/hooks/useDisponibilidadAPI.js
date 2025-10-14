import { useState, useEffect, useCallback, useRef } from 'react';
import { buildApiUrl, API_CONFIG, handleApiError } from '../config/api';

export const useDisponibilidadAPI = () => {
  const [disponibilidad, setDisponibilidad] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Cache para horarios por fecha
  const horariosCache = useRef(new Map());
  
  // Debounce timer
  const debounceTimer = useRef(null);

  // Obtener toda la disponibilidad
  const fetchDisponibilidad = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.DISPONIBILIDAD));
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setDisponibilidad(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching disponibilidad:', err);
    } finally {
      setLoading(false);
    }
  };

  // Crear nueva regla de disponibilidad
  const createDisponibilidad = async (disponibilidadData) => {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.DISPONIBILIDAD), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(disponibilidadData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        // Recargar la lista de disponibilidad
        await fetchDisponibilidad();
        return { success: true, data: result };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error('Error creating disponibilidad:', err);
      return { success: false, error: err.message };
    }
  };

  // Actualizar disponibilidad
  const updateDisponibilidad = async (id, disponibilidadData) => {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.DISPONIBILIDAD), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, ...disponibilidadData }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        // Recargar la lista de disponibilidad
        await fetchDisponibilidad();
        return { success: true, data: result };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error('Error updating disponibilidad:', err);
      return { success: false, error: err.message };
    }
  };

  // Eliminar disponibilidad
  const deleteDisponibilidad = async (id) => {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.DISPONIBILIDAD) + `?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        // Recargar la lista de disponibilidad
        await fetchDisponibilidad();
        return { success: true, data: result };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error('Error deleting disponibilidad:', err);
      return { success: false, error: err.message };
    }
  };

  // Obtener horarios disponibles para una fecha específica - CON CACHE Y DEBOUNCING
  const getHorariosDisponibles = useCallback(async (fecha) => {
    try {
      // Verificar cache primero
      if (horariosCache.current.has(fecha)) {
        console.log('Usando cache para fecha:', fecha);
        return horariosCache.current.get(fecha);
      }
      
      // Limpiar timer anterior
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      
      // Crear nueva petición con debouncing
      return new Promise((resolve, reject) => {
        debounceTimer.current = setTimeout(async () => {
          try {
            console.log('Fetching horarios for date:', fecha);
            
            const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.DISPONIBILIDAD) + `?fecha=${encodeURIComponent(fecha)}`);
            
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Guardar en cache
            horariosCache.current.set(fecha, data);
            console.log('Horarios guardados en cache para fecha:', fecha);
            
            resolve(data);
          } catch (err) {
            console.error('Error fetching horarios disponibles:', err);
            reject(err);
          }
        }, 300); // 300ms de debouncing
      });
      
    } catch (err) {
      console.error('Error en getHorariosDisponibles:', err);
      return [];
    }
  }, []);

  // Obtener disponibilidad para un día específico
  const getDisponibilidadByDay = async (diaSemana) => {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.DISPONIBILIDAD) + `?dia_semana=${diaSemana}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (err) {
      console.error('Error fetching disponibilidad by day:', err);
      return null;
    }
  };

  // Verificar si un día está disponible - CON CACHE
  const isDiaDisponible = useCallback(async (fecha) => {
    try {
      const horarios = await getHorariosDisponibles(fecha);
      return horarios && horarios.length > 0;
    } catch (err) {
      console.error('Error en isDiaDisponible:', err);
      return false;
    }
  }, [getHorariosDisponibles]);

  // Limpiar cache cuando se desmonte el componente
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  // Cargar disponibilidad al montar el componente
  useEffect(() => {
    fetchDisponibilidad();
  }, []);

  return {
    disponibilidad,
    loading,
    error,
    fetchDisponibilidad,
    createDisponibilidad,
    updateDisponibilidad,
    deleteDisponibilidad,
    getHorariosDisponibles,
    getDisponibilidadByDay,
    isDiaDisponible,
  };
};