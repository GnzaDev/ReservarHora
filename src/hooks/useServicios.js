import { useState, useEffect } from 'react'
import { supabase, TABLES } from '../config/supabase'

export function useServicios() {
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchServicios = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from(TABLES.SERVICIOS)
        .select('*')
        .order('nombre')

      if (error) throw error
      setServicios(data || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchServicios()
  }, [])

  const createServicio = async (servicioData) => {
    try {
      const { data, error } = await supabase
        .from(TABLES.SERVICIOS)
        .insert([servicioData])
        .select()

      if (error) throw error
      await fetchServicios()
      return { success: true, data: data[0] }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  const updateServicio = async (id, servicioData) => {
    try {
      const { data, error } = await supabase
        .from(TABLES.SERVICIOS)
        .update(servicioData)
        .eq('id', id)
        .select()

      if (error) throw error
      await fetchServicios()
      return { success: true, data: data[0] }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  const deleteServicio = async (id) => {
    try {
      const { error } = await supabase
        .from(TABLES.SERVICIOS)
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchServicios()
      return { success: true }
    } catch (error) {
      setError(error.message)
      return { success: false, error: error.message }
    }
  }

  return {
    servicios,
    loading,
    error,
    createServicio,
    updateServicio,
    deleteServicio,
    refreshServicios: fetchServicios
  }
}
