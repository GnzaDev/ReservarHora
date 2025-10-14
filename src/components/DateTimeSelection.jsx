import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { useDisponibilidadAPI } from '../hooks/useDisponibilidadAPI';

const DateTimeSelection = ({ onNext, onBack, selectedService }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [availableTimes, setAvailableTimes] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const { getHorariosDisponibles, isDiaDisponible } = useDisponibilidadAPI();

  // Función para manejar la selección de fecha
  const handleDateSelect = async (date) => {
    console.log(' Fecha seleccionada:', date);
    setSelectedDate(date);
    setSelectedTime(null); // Resetear hora seleccionada
    
    try {
      setLoading(true);
      const horarios = await getHorariosDisponibles(date);
      console.log('⏰ Horarios disponibles:', horarios);
      setAvailableTimes(horarios);
    } catch (error) {
      console.error('❌ Error al obtener horarios:', error);
      setAvailableTimes([]);
    } finally {
      setLoading(false);
    }
  };

  // Función para manejar la selección de hora
  const handleTimeSelect = (time) => {
    console.log('⏰ Hora seleccionada:', time);
    setSelectedTime(time);
  };

  // Función para continuar al siguiente paso
  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      console.log(' Continuando con:', { selectedDate, selectedTime });
      onNext({
        fecha: selectedDate,
        hora: selectedTime
      });
    }
  };

  // Verificar si se puede continuar
  const canContinue = selectedDate && selectedTime;

  // Navegación del calendario
  const goToPreviousMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
  };

  // Generar días del mes
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Agregar días del mes anterior para completar la primera semana
    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevMonthLastDay = new Date(year, month, 0);
      const day = prevMonthLastDay.getDate() - startingDayOfWeek + i + 1;
      days.push({ day, isCurrentMonth: false, date: new Date(year, month - 1, day) });
    }
    
    // Agregar días del mes actual
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      days.push({ day, isCurrentMonth: true, date });
    }
    
    // Completar la última semana si es necesario
    const remainingDays = 42 - days.length; // 6 semanas * 7 días
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      days.push({ day, isCurrentMonth: false, date });
    }
    
    return days;
  };

  // Verificar si una fecha está disponible
  const isDateAvailable = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Solo fechas futuras
    if (date < today) return false;
    
    // Solo días hábiles (Lunes a Viernes)
    const dayOfWeek = date.getDay();
    return dayOfWeek >= 1 && dayOfWeek <= 5;
  };

  // Verificar si una fecha está seleccionada
  const isDateSelected = (date) => {
    if (!selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const days = getDaysInMonth(currentDate);
  const monthNames = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header con navegación */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
        >
          <ChevronLeft size={20} />
          <span>Volver al inicio</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <Calendar size={24} className="text-purple-400" />
          <span className="text-lg font-medium">Paso 2 de 4</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">
          Selecciona fecha y hora
        </h1>
        <p className="text-xl text-gray-300 text-center mb-8">
          Elige el día y horario que prefieras
        </p>

        {/* Calendario */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          {/* Navegación del mes */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={goToPreviousMonth}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            
            <h2 className="text-2xl font-semibold capitalize">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            
            <button
              onClick={goToNextMonth}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Días de la semana */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
              <div key={day} className="text-center text-gray-400 font-medium py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Días del mes */}
          <div className="grid grid-cols-7 gap-1">
            {days.map(({ day, isCurrentMonth, date }, index) => {
              const available = isDateAvailable(date);
              const selected = isDateSelected(date);
              
              return (
                <button
                  key={index}
                  onClick={() => available && handleDateSelect(date)}
                  disabled={!available}
                  className={`
                    p-3 rounded-lg text-center transition-all
                    ${!available 
                      ? 'text-gray-600 cursor-not-allowed' 
                      : available && selected
                        ? 'bg-purple-600 text-white shadow-lg scale-105'
                        : 'hover:bg-gray-700 text-gray-200 hover:scale-105'
                    }
                    ${!isCurrentMonth ? 'text-gray-600' : ''}
                  `}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mostrar horarios disponibles si hay fecha seleccionada */}
        {selectedDate && (
          <div className="bg-gray-800 rounded-xl p-6 mb-8">
            <h3 className="text-2xl font-semibold mb-4 text-center">
              Horarios disponibles para {selectedDate.toLocaleDateString('es-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
                <p className="mt-4 text-gray-400">Cargando horarios disponibles...</p>
              </div>
            ) : availableTimes.length > 0 ? (
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-2xl mx-auto">
                {availableTimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    className={`p-4 rounded-lg text-lg font-medium transition-all ${
                      selectedTime === time
                        ? 'bg-purple-600 text-white shadow-lg scale-105'
                        : 'bg-gray-700 hover:bg-gray-600 text-gray-200 hover:scale-105'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400 text-lg">
                  No hay horarios disponibles para este día
                </p>
              </div>
            )}
          </div>
        )}

        {/* Botones de navegación */}
        <div className="flex justify-between items-center max-w-2xl mx-auto">
          <button
            onClick={onBack}
            className="px-8 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-lg font-medium transition-colors"
          >
            Atrás
          </button>
          
          {/* Botón de continuar - SOLO visible si se puede continuar */}
          {canContinue && (
            <button
              onClick={handleContinue}
              className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors shadow-lg"
            >
              Continuar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateTimeSelection;