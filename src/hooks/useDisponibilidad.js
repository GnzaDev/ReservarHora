import { useState, useEffect } from 'react'
import { supabase, TABLES } from '../config/supabase'

export function useDisponibilidad() {
  const [disponibilidad, setDisponibilidad] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDisponibilidad = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from(TABLES.DISPONIBILIDAD)
        .select('*')
        .order('dia_semana')

      if (error) throw error
      setDisponibilidad(data || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDisponibilidad()
  }, [])

  const createDisponibilidad = async (disponibilidadData) => {
    try {
      const { data, error } = await supabase
        .from(TABLES.DISPONIBILIDAD)
        .insert([disponibilidadData])
        .select()

      if (error) throw error
      await fetchDisponibilidad()
      return { success: true, data: data[0] }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  const updateDisponibilidad = async (id, disponibilidadData) => {
    try {
      const { data, error } = await supabase
        .from(TABLES.DISPONIBILIDAD)
        .update(disponibilidadData)
        .eq('id', id)
        .select()

      if (error) throw error
      await fetchDisponibilidad()
      return { success: true, data: data[0] }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  const deleteDisponibilidad = async (id) => {
    try {
      const { error } = await supabase
        .from(TABLES.DISPONIBILIDAD)
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchDisponibilidad()
      return { success: true }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  const getHorariosDisponibles = (fecha) => {
    const diaSemana = fecha.getDay() // 0 = Domingo, 1 = Lunes, etc.
    const diaDisponibilidad = disponibilidad.find(d => d.dia_semana === diaSemana)
    
    if (!diaDisponibilidad || !diaDisponibilidad.activo) {
      return []
    }

    const horarios = []
    const horaInicio = parseInt(diaDisponibilidad.hora_inicio)
    const horaFin = parseInt(diaDisponibilidad.hora_fin)
    const intervalo = parseInt(diaDisponibilidad.intervalo_minutos || 60)

    for (let hora = horaInicio; hora < horaFin; hora += intervalo / 60) {
      const horaFormateada = `${Math.floor(hora).toString().padStart(2, '0')}:${((hora % 1) * 60).toString().padStart(2, '0')}`
      horarios.push(horaFormateada)
    }

    return horarios
  }

  const isDiaDisponible = (fecha) => {
    const diaSemana = fecha.getDay()
    const diaDisponibilidad = disponibilidad.find(d => d.dia_semana === diaSemana)
    return diaDisponibilidad?.activo || false
  }

  return {
    disponibilidad,
    loading,
    error,
    createDisponibilidad,
    updateDisponibilidad,
    deleteDisponibilidad,
    getHorariosDisponibles,
    isDiaDisponible,
    refreshDisponibilidad: fetchDisponibilidad
  }
}
