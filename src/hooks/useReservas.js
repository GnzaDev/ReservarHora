import { useState, useEffect } from 'react'
import { supabase, TABLES, ESTADOS_RESERVA } from '../config/supabase'

export function useReservas() {
  const [reservas, setReservas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchReservas = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from(TABLES.RESERVAS)
        .select(`
          *,
          servicios (
            id,
            nombre,
            precio
          )
        `)
        .order('fecha_hora', { ascending: false })

      if (error) throw error
      setReservas(data || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReservas()

    // Suscripción en tiempo real para nuevas reservas
    const subscription = supabase
      .channel('reservas_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: TABLES.RESERVAS
        },
        () => {
          fetchReservas()
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const createReserva = async (reservaData) => {
    try {
      const { data, error } = await supabase
        .from(TABLES.RESERVAS)
        .insert([{
          ...reservaData,
          estado: ESTADOS_RESERVA.PENDIENTE
        }])
        .select()

      if (error) throw error
      await fetchReservas()
      return { success: true, data: data[0] }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  const updateEstadoReserva = async (id, nuevoEstado) => {
    try {
      const { data, error } = await supabase
        .from(TABLES.RESERVAS)
        .update({ estado: nuevoEstado })
        .eq('id', id)
        .select()

      if (error) throw error
      await fetchReservas()
      return { success: true, data: data[0] }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  const deleteReserva = async (id) => {
    try {
      const { error } = await supabase
        .from(TABLES.RESERVAS)
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchReservas()
      return { success: true }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  const getReservasPorFecha = (fecha) => {
    return reservas.filter(reserva => {
      const reservaFecha = new Date(reserva.fecha_hora).toDateString()
      return reservaFecha === fecha.toDateString()
    })
  }

  const getReservasPorEstado = (estado) => {
    return reservas.filter(reserva => reserva.estado === estado)
  }

  return {
    reservas,
    loading,
    error,
    createReserva,
    updateEstadoReserva,
    deleteReserva,
    getReservasPorFecha,
    getReservasPorEstado,
    refreshReservas: fetchReservas
  }
}
