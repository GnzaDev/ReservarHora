import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, Clock, User, CreditCard, Home } from 'lucide-react';

const ReservationSuccess = ({ 
  onBackToStart, 
  reservationData, // Recibir los datos de la reserva
  selectedService, // Fallback si reservationData no está disponible
  selectedDateTime,
  selectedClient
}) => {
  
  // Usar reservationData si está disponible, sino usar las props individuales
  const service = reservationData?.service || selectedService;
  const dateTime = reservationData?.dateTime || selectedDateTime;
  const client = reservationData?.client || selectedClient;

  console.log('✅ ReservationSuccess - Datos recibidos:', { 
    service, 
    dateTime, 
    client,
    reservationData 
  });

  // Función para formatear la fecha
  const formatDate = (date) => {
    if (!date) return 'No disponible';
    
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

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Icono de éxito */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-32 h-32 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle size={64} className="text-white" />
          </motion.div>

          {/* Título de éxito */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-bold mb-4 text-green-400"
          >
            ¡Reserva Confirmada!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-300 mb-12"
          >
            Tu reserva ha sido creada exitosamente. Recibirás una confirmación por correo electrónico.
          </motion.p>

          {/* Detalles de la reserva */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gray-800 rounded-xl p-8 mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Detalles de tu reserva
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {/* Servicio */}
              <div className="flex items-center space-x-3 p-4 bg-gray-700 rounded-lg">
                <div className="p-2 bg-purple-600 rounded-lg">
                  <CreditCard size={20} className="text-white" />
                </div>
                <div className="text-left">
                  <span className="text-gray-400 text-sm">Servicio</span>
                  <p className="font-medium">
                    {service?.nombre || 'No disponible'}
                  </p>
                </div>
              </div>
              
              {/* Fecha y hora */}
              <div className="flex items-center space-x-3 p-4 bg-gray-700 rounded-lg">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Calendar size={20} className="text-white" />
                </div>
                <div className="text-left">
                  <span className="text-gray-400 text-sm">Fecha y hora</span>
                  <p className="font-medium">
                    {dateTime ? (
                      <>
                        {formatDate(dateTime.fecha)}
                        <br />
                        <span className="text-blue-400 text-sm">
                          <Clock size={14} className="inline mr-1" />
                          {dateTime.hora}
                        </span>
                      </>
                    ) : (
                      'No disponible'
                    )}
                  </p>
                </div>
              </div>
              
              {/* Cliente */}
              <div className="flex items-center space-x-3 p-4 bg-gray-700 rounded-lg">
                <div className="p-2 bg-green-600 rounded-lg">
                  <User size={20} className="text-white" />
                </div>
                <div className="text-left">
                  <span className="text-gray-400 text-sm">Cliente</span>
                  <p className="font-medium">
                    {client?.nombre || 'No disponible'}
                  </p>
                </div>
              </div>
              
              {/* Precio */}
              <div className="flex items-center space-x-3 p-4 bg-green-600 rounded-lg">
                <div className="p-2 bg-white rounded-lg">
                  <CreditCard size={20} className="text-green-600" />
                </div>
                <div className="text-left">
                  <span className="text-white text-sm opacity-90">Precio total</span>
                  <p className="font-bold text-white">
                    {formatPrice(service?.precio)}
                  </p>
                </div>
              </div>
              
              {/* UUID de la reserva */}
              {reservationData?.uuid && (
                <div className="flex items-center space-x-3 p-4 bg-gray-700 rounded-lg md:col-span-2 lg:col-span-1">
                  <div className="p-2 bg-orange-600 rounded-lg">
                    <Calendar size={20} className="text-white" />
                  </div>
                  <div className="text-left">
                    <span className="text-gray-400 text-sm">ID de Reserva</span>
                    <p className="font-mono text-xs text-orange-400 break-all">
                      {reservationData.uuid}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Información adicional */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6 mb-12 max-w-2xl mx-auto"
          >
            <h3 className="text-lg font-semibold text-blue-300 mb-3">
              ¿Qué sigue?
            </h3>
            <ul className="text-blue-200 text-left space-y-2">
              <li>• Recibirás un correo de confirmación en los próximos minutos</li>
              <li>• El profesional revisará tu reserva y la confirmará</li>
              <li>• Te notificaremos cuando la reserva sea confirmada</li>
              <li>• Llega 10 minutos antes de tu cita</li>
            </ul>
          </motion.div>

          {/* Botón para volver al inicio */}
          <motion.button
            onClick={onBackToStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="px-12 py-4 bg-purple-600 hover:bg-purple-500 text-white text-xl font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/25 flex items-center space-x-3 mx-auto"
          >
            <Home size={24} />
            <span>Volver al Inicio</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default ReservationSuccess;