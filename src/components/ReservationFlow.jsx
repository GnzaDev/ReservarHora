import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceSelection from './ServiceSelection';
import DateTimeSelection from './DateTimeSelection';
import ClientForm from './ClientForm';
import Confirmation from './Confirmation';
import ReservationSuccess from './ReservationSuccess';
import { useReservasAPI } from '../hooks/useReservasAPI';

const ReservationFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [reservationData, setReservationData] = useState({
    service: null,
    dateTime: null,
    client: null
  });

  // Usar el hook de reservas para crear reservas reales
  const { createReserva, loading: creatingReserva } = useReservasAPI();

  const steps = [
    {
      title: 'Seleccionar Servicio',
      component: ServiceSelection
    },
    {
      title: 'Fecha y Hora',
      component: DateTimeSelection
    },
    {
      title: 'Datos del Cliente',
      component: ClientForm
    },
    {
      title: 'Confirmar Reserva',
      component: Confirmation
    }
  ];

  // Función para manejar la selección de servicio
  const handleServiceSelect = (service) => {
    console.log(' Servicio seleccionado:', service);
    setReservationData(prev => ({
      ...prev,
      service: service
    }));
  };

  // Función para manejar el siguiente paso
  const handleNext = (stepData) => {
    console.log(' Paso siguiente con datos:', stepData);
    
    // Actualizar el estado según el paso
    if (currentStep === 0) {
      // Paso 1: Servicio seleccionado (ya se manejó en handleServiceSelect)
      console.log(' Servicio ya guardado, continuando al siguiente paso');
    } else if (currentStep === 1) {
      // Paso 2: Fecha y hora seleccionadas
      setReservationData(prev => ({
        ...prev,
        dateTime: stepData
      }));
      console.log(' Fecha y hora guardadas:', stepData);
    } else if (currentStep === 2) {
      // Paso 3: Datos del cliente
      setReservationData(prev => ({
        ...prev,
        client: stepData
      }));
    }

    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleConfirm = async () => {
    try {
      console.log(' Confirmando reserva con datos:', reservationData);
      
      // Verificar que todos los datos estén presentes
      if (!reservationData.service || !reservationData.dateTime || !reservationData.client) {
        console.error('❌ Datos incompletos para la reserva:', reservationData);
        alert('Error: Datos incompletos para la reserva');
        return;
      }

      // Crear el objeto de reserva para la API
      const reservaData = {
        servicio_id: reservationData.service.id,
        fecha_hora: `${reservationData.dateTime.fecha.toISOString().split('T')[0]} ${reservationData.dateTime.hora}:00`,
        rut: reservationData.client.rut,
        nombre_cliente: reservationData.client.nombre,
        correo_cliente: reservationData.client.correo,
        telefono_cliente: reservationData.client.telefono,
        estado: 'pendiente'
      };

      console.log(' Datos de reserva a enviar a la API:', reservaData);

      // Crear la reserva REAL en la base de datos
      const result = await createReserva(reservaData);
      
      if (result.success) {
        console.log('✅ Reserva creada exitosamente en la BD:', result.data);
        
        // Ir al paso de éxito
        setCurrentStep(4);
      } else {
        console.error('❌ Error al crear reserva en la BD:', result.error);
        alert(`Error al crear la reserva: ${result.error}`);
      }
      
    } catch (error) {
      console.error('❌ Error al crear reserva:', error);
      alert('Error al crear la reserva. Por favor, intenta nuevamente.');
    }
  };

  const renderStep = () => {
    const StepComponent = steps[currentStep]?.component;
    
    if (!StepComponent) return null;

    // Props específicos para cada paso
    if (currentStep === 0) {
      // Paso 1: Selección de servicio
      return (
        <ServiceSelection
          selectedService={reservationData.service}
          onServiceSelect={handleServiceSelect}
          onNext={() => handleNext()}
        />
      );
    } else if (currentStep === 1) {
      // Paso 2: Selección de fecha y hora
      return (
        <DateTimeSelection
          onNext={handleNext}
          onBack={handleBack}
          selectedService={reservationData.service}
        />
      );
    } else if (currentStep === 2) {
      // Paso 3: Formulario de cliente
      return (
        <ClientForm
          onNext={handleNext}
          onBack={handleBack}
          selectedService={reservationData.service}
          selectedDateTime={reservationData.dateTime}
        />
      );
    } else if (currentStep === 3) {
      // Paso 4: Confirmación
      return (
        <Confirmation 
          onBack={handleBack}
          onConfirm={handleConfirm}
          reservationData={reservationData}
          loading={creatingReserva}
        />
      );
    }

    return null;
  };

  // Si es el paso de éxito, mostrar el componente de éxito
  if (currentStep === 4) {
    return (
      <ReservationSuccess 
        onBackToStart={() => setCurrentStep(0)}
        reservationData={reservationData} // Pasar los datos completos
        selectedService={reservationData.service}
        selectedDateTime={reservationData.dateTime}
        selectedClient={reservationData.client}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ReservationFlow;