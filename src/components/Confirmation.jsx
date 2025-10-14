import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Calendar, Clock, User, CreditCard } from 'lucide-react';

const Confirmation = ({ 
  onBack, 
  onConfirm, 
  onEdit,
  reservationData, // Datos completos de la reserva
  selectedService, 
  selectedDateTime, 
  selectedClient 
}) => {
  
  // Usar reservationData si está disponible, sino usar las props individuales
  const service = reservationData?.service || selectedService;
  const dateTime = reservationData?.dateTime || selectedDateTime;
  const client = reservationData?.client || selectedClient;

  console.log(' Confirmation - Datos recibidos:', { 
    service, 
    dateTime, 
    client,
    reservationData 
  });

  // Función para formatear la fecha
  const formatDate = (date) => {
    if (!date) return 'No seleccionado';
    
    try {
      return date.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      console.error('Error formateando fecha:', error);
      return 'Fecha inválida';
    }
  };

  // Función para formatear el precio
  const formatPrice = (price) => {
    if (!price) return '$0';
    
    try {
      return `$${Number(price).toLocaleString('es-CL')}`;
    } catch (error) {
      console.error('Error formateando precio:', error);
      return '$0';
    }
  };

  // Función para manejar la confirmación
  const handleConfirm = async () => {
    try {
      console.log(' Confirmando reserva con datos:', { service, dateTime, client });
      
      // Validar que todos los datos estén presentes
      if (!service || !dateTime || !client) {
        console.error('❌ Datos incompletos para la reserva:', { service, dateTime, client });
        alert('Error: Datos incompletos para la reserva. Por favor, completa todos los pasos.');
        return;
      }

      // Llamar a la función de confirmación del padre
      if (onConfirm) {
        await onConfirm();
      }
      
    } catch (error) {
      console.error('❌ Error en handleConfirm:', error);
      alert('Error al confirmar la reserva. Por favor, intenta nuevamente.');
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
          <CheckCircle size={24} className="text-purple-400" />
          <span className="text-lg font-medium">Paso 4 de 4</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-center mb-2">
            Confirma tu reserva
          </h1>
          <p className="text-xl text-gray-300 text-center mb-8">
            Revisa los detalles antes de confirmar
          </p>

          {/* Detalles de la reserva */}
          <div className="bg-gray-800 rounded-xl p-6 mb-8">
            <h3 className="text-2xl font-semibold mb-6 flex items-center">
              <CheckCircle size={28} className="text-green-400 mr-3" />
              Detalles de la reserva
            </h3>
            
            <div className="space-y-6">
              {/* Servicio */}
              <div className="flex items-center space-x-4 p-4 bg-gray-700 rounded-lg">
                <div className="p-3 bg-purple-600 rounded-lg">
                  <CreditCard size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <span className="text-gray-400 text-sm">Servicio</span>
                  <p className="font-medium text-lg">
                    {service?.nombre || 'No seleccionado'}
                  </p>
                  {service?.descripcion && (
                    <p className="text-gray-300 text-sm mt-1">
                      {service.descripcion}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Fecha y hora */}
              <div className="flex items-center space-x-4 p-4 bg-gray-700 rounded-lg">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <Calendar size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <span className="text-gray-400 text-sm">Fecha y hora</span>
                  <p className="font-medium text-lg">
                    {dateTime ? (
                      <>
                        {formatDate(dateTime.fecha)}
                        <br />
                        <span className="text-blue-400">
                          <Clock size={16} className="inline mr-2" />
                          {dateTime.hora}
                        </span>
                      </>
                    ) : (
                      'No seleccionado'
                    )}
                  </p>
                </div>
              </div>
              
              {/* Cliente */}
              <div className="flex items-center space-x-4 p-4 bg-gray-700 rounded-lg">
                <div className="p-3 bg-green-600 rounded-lg">
                  <User size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <span className="text-gray-400 text-sm">Cliente</span>
                  <p className="font-medium text-lg">
                    {client?.nombre || 'No ingresado'}
                  </p>
                  {client?.correo && (
                    <p className="text-gray-300 text-sm mt-1">
                      {client.correo}
                    </p>
                  )}
                  {client?.telefono && (
                    <p className="text-gray-300 text-sm">
                      {client.telefono}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Precio */}
              <div className="flex items-center space-x-4 p-4 bg-green-600 rounded-lg">
                <div className="p-3 bg-white rounded-lg">
                  <CreditCard size={24} className="text-green-600" />
                </div>
                <div className="flex-1">
                  <span className="text-white text-sm opacity-90">Precio total</span>
                  <p className="font-bold text-2xl text-white">
                    {formatPrice(service?.precio)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Nota importante */}
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-3">
              <AlertCircle size={24} className="text-blue-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-lg font-semibold text-blue-300 mb-2">
                  Importante
                </h4>
                <p className="text-blue-200">
                  Tu reserva quedará en estado <strong>"pendiente"</strong> hasta que sea confirmada por el profesional. 
                  Recibirás una notificación por correo electrónico cuando sea confirmada.
                </p>
              </div>
            </div>
          </div>

          {/* Botones de navegación */}
          <div className="flex justify-between items-center max-w-2xl mx-auto">
            <button
              onClick={onBack}
              className="px-8 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-lg font-medium transition-colors"
            >
              Atrás
            </button>
            
            <button
              onClick={onEdit}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
            >
              Editar
            </button>
            
            <motion.button
              onClick={handleConfirm}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors shadow-lg"
            >
              Confirmar Reserva
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Confirmation;