import { useState, useEffect } from 'react';
import { buildApiUrl, API_CONFIG, handleApiError } from '../config/api';

export const useReservasAPI = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Obtener todas las reservas CON NOMBRES DE SERVICIOS
  const fetchReservas = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('�� Iniciando carga de reservas con servicios...');
      
      // PASO 1: Obtener reservas
      console.log('🔄 Obteniendo reservas...');
      const reservasResponse = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.RESERVAS));
      
      if (!reservasResponse.ok) {
        throw new Error(`Error HTTP: ${reservasResponse.status}`);
      }
      
      const reservasData = await reservasResponse.json();
      console.log('✅ Reservas obtenidas:', reservasData);

      // PASO 2: Obtener servicios
      console.log('🔄 Obteniendo servicios...');
      const serviciosResponse = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.SERVICIOS));
      
      if (!serviciosResponse.ok) {
        throw new Error(`Error HTTP servicios: ${serviciosResponse.status}`);
      }
      
      const serviciosData = await serviciosResponse.json();
      console.log('✅ Servicios obtenidos:', serviciosData);
      
      // PASO 3: Crear mapa de servicios por ID
      const serviciosMap = {};
      serviciosData.forEach(servicio => {
        serviciosMap[servicio.id] = {
          nombre: servicio.nombre,
          descripcion: servicio.descripcion,
          precio: servicio.precio
        };
      });
      
      console.log('��️ Mapa de servicios creado:', serviciosMap);
      
      // PASO 4: Enriquecer reservas con datos del servicio
      const reservasConServicios = reservasData.map(reserva => {
        const servicio = serviciosMap[reserva.servicio_id];
        
        console.log(`🔗 Reserva ${reserva.id}: servicio_id=${reserva.servicio_id}, servicio encontrado=`, servicio);
        
        if (servicio) {
          return {
            ...reserva,
            servicio: {
              nombre: servicio.nombre,
              descripcion: servicio.descripcion,
              precio: servicio.precio
            }
          };
        } else {
          console.warn(`⚠️ Servicio no encontrado para reserva ${reserva.id} con servicio_id ${reserva.servicio_id}`);
          return {
            ...reserva,
            servicio: {
              nombre: 'Servicio no encontrado',
              descripcion: 'No disponible',
              precio: 0
            }
          };
        }
      });
      
      console.log('🎯 Reservas enriquecidas con servicios:', reservasConServicios);
      setReservas(reservasConServicios);
      
    } catch (err) {
      console.error('❌ Error al cargar reservas con servicios:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Crear nueva reserva
  const createReserva = async (reservaData) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('📝 Creando reserva con datos:', reservaData);
      
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.RESERVAS), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reservaData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('✅ Reserva creada exitosamente:', result);
      
      // Recargar la lista de reservas
      await fetchReservas();
      
      return { success: true, data: result };
    } catch (err) {
      console.error('❌ Error creating reserva:', err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Actualizar estado de reserva
  const updateReservaStatus = async (id, nuevoEstado) => {
    try {
      console.log(`🔄 Actualizando reserva ${id} a estado: ${nuevoEstado}`);
      
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.RESERVAS), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          id: id, 
          estado: nuevoEstado 
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        console.log('✅ Estado de reserva actualizado:', result);
        await fetchReservas(); // Recargar reservas
        return { success: true, data: result };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error('❌ Error updating reserva status:', err);
      return { success: false, error: err.message };
    }
  };

  // Eliminar reserva
  const deleteReserva = async (id) => {
    try {
      console.log(`��️ Eliminando reserva ${id}`);
      
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.RESERVAS) + `?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        console.log('✅ Reserva eliminada:', result);
        await fetchReservas(); // Recargar reservas
        return { success: true, data: result };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error('❌ Error deleting reserva:', err);
      return { success: false, error: err.message };
    }
  };

  // Obtener reservas por estado
  const getReservasByStatus = (estado) => {
    return reservas.filter(reserva => reserva.estado === estado);
  };

  // Obtener estadísticas
  const getStats = () => {
    const total = reservas.length;
    const pendientes = getReservasByStatus('pendiente').length;
    const confirmadas = getReservasByStatus('confirmada').length;
    const canceladas = getReservasByStatus('cancelada').length;
    const completadas = getReservasByStatus('completada').length;

    // Calcular ingresos totales
    const ingresos = reservas.reduce((total, reserva) => {
      if (reserva.estado === 'completada' && reserva.servicio?.precio) {
        return total + Number(reserva.servicio.precio);
      }
      return total;
    }, 0);

    return {
      total,
      pendientes,
      confirmadas,
      canceladas,
      completadas,
      ingresos
    };
  };

  // Cargar reservas al montar el componente
  useEffect(() => {
    fetchReservas();
  }, []);

  return {
    reservas,
    loading,
    error,
    fetchReservas,
    createReserva,
    updateReservaStatus,
    deleteReserva,
    getReservasByStatus,
    getStats,
  };
};