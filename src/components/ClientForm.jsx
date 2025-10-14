import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, CreditCard, ArrowRight } from 'lucide-react';

const ClientForm = ({ 
  onNext, 
  onBack, 
  selectedService, 
  selectedDateTime 
}) => {
  // Estado local para el formulario
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    rut: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Función para validar el formulario
  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      newErrors.correo = 'El correo no es válido';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    }

    if (!formData.rut.trim()) {
      newErrors.rut = 'El RUT es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Función para manejar cambios en el formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Función para manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simular validación exitosa
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log(' Formulario enviado con datos:', formData);
      
      // Llamar a onNext con los datos del cliente
      onNext(formData);
      
    } catch (error) {
      console.error('❌ Error al enviar formulario:', error);
      alert('Error al enviar el formulario. Por favor, intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Función para formatear el precio
  const formatPrice = (price) => {
    if (!price) return '$0';
    
    try {
      return `$${Number(price).toLocaleString('es-CL')}`;
    } catch (error) {
      return '$0';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header con navegación */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
        >
          <span>← Volver</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">3</span>
          </div>
          <span className="text-lg font-medium">Datos del Cliente</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Título y descripción */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">
              Datos del Cliente
            </h1>
            <p className="text-xl text-gray-300">
              Completa tus datos para continuar con la reserva
            </p>
          </div>

          {/* Resumen de la reserva */}
          <div className="bg-gray-800 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <CreditCard size={24} className="text-purple-400 mr-3" />
              Resumen de tu reserva
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-700 rounded-lg p-4">
                <span className="text-gray-400 text-sm">Servicio</span>
                <p className="font-medium">
                  {selectedService?.nombre || 'No seleccionado'}
                </p>
              </div>
              
              <div className="bg-gray-700 rounded-lg p-4">
                <span className="text-gray-400 text-sm">Fecha y hora</span>
                <p className="font-medium">
                  {selectedDateTime ? (
                    `${selectedDateTime.fecha.toLocaleDateString('es-ES')} a las ${selectedDateTime.hora}`
                  ) : (
                    'No seleccionado'
                  )}
                </p>
              </div>
              
              <div className="bg-gray-700 rounded-lg p-4">
                <span className="text-gray-400 text-sm">Precio</span>
                <p className="font-medium text-green-400">
                  {formatPrice(selectedService?.precio)}
                </p>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="bg-gray-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-6">Información personal</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nombre */}
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-300 mb-2">
                  <User size={16} className="inline mr-2" />
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    errors.nombre 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  placeholder="Ingresa tu nombre completo"
                />
                {errors.nombre && (
                  <p className="text-red-400 text-sm mt-1">{errors.nombre}</p>
                )}
              </div>

              {/* Correo */}
              <div>
                <label htmlFor="correo" className="block text-sm font-medium text-gray-300 mb-2">
                  <Mail size={16} className="inline mr-2" />
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    errors.correo 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  placeholder="tu@correo.com"
                />
                {errors.correo && (
                  <p className="text-red-400 text-sm mt-1">{errors.correo}</p>
                )}
              </div>

              {/* Teléfono */}
              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-300 mb-2">
                  <Phone size={16} className="inline mr-2" />
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    errors.telefono 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  placeholder="+56 9 1234 5678"
                />
                {errors.telefono && (
                  <p className="text-red-400 text-sm mt-1">{errors.telefono}</p>
                )}
              </div>

              {/* RUT */}
              <div>
                <label htmlFor="rut" className="block text-sm font-medium text-gray-300 mb-2">
                  <CreditCard size={16} className="inline mr-2" />
                  RUT
                </label>
                <input
                  type="text"
                  id="rut"
                  name="rut"
                  value={formData.rut}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-gray-700 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    errors.rut 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  placeholder="12.345.678-9"
                />
                {errors.rut && (
                  <p className="text-red-400 text-sm mt-1">{errors.rut}</p>
                )}
              </div>
            </div>

            {/* Botones */}
            <div className="flex justify-between items-center mt-8">
              <button
                type="button"
                onClick={onBack}
                className="px-8 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-lg font-medium transition-colors"
              >
                Atrás
              </button>
              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-gray-500 text-white rounded-lg font-medium transition-colors shadow-lg flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <span>Continuar</span>
                    <ArrowRight size={20} />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ClientForm;