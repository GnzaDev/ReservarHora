import { motion } from 'framer-motion'
import { motion as motion2 } from 'framer-motion'
import { useServiciosAPI } from '../hooks/useServiciosAPI'

const ServiceSelection = ({ selectedService, onServiceSelect, onNext }) => {
  const { servicios, loading, error } = useServiciosAPI()

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400 mb-4">Error al cargar servicios: {error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="btn-primary"
        >
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Selecciona tu servicio
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Elige el servicio que deseas reservar
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {servicios.map((servicio) => (
          <motion.div
            key={servicio.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`card cursor-pointer transition-all duration-200 ${
              selectedService?.id === servicio.id
                ? 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'hover:shadow-lg'
            }`}
            onClick={() => onServiceSelect(servicio)}
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {servicio.nombre}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {servicio.descripcion}
              </p>
              <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                ${servicio.precio?.toLocaleString('es-CL')}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {selectedService && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-6">
            <p className="text-green-800 dark:text-green-200 font-medium">
              Servicio seleccionado: <span className="font-bold">{selectedService.nombre}</span>
            </p>
          </div>
          <button
            onClick={onNext}
            className="btn-primary text-lg px-8 py-3"
          >
            Continuar
          </button>
        </motion.div>
      )}
    </motion.div>
  )
}

export default ServiceSelection
