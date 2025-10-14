import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  RefreshCw,
  Trash2,
  Eye,
  Edit,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useReservasAPI } from '../hooks/useReservasAPI';
import { useAuthAPI } from '../hooks/useAuthAPI';

const ProfessionalDashboard = () => {
  const [activeTab, setActiveTab] = useState('reservas');
  const [selectedReserva, setSelectedReserva] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const { 
    reservas, 
    loading, 
    error, 
    fetchReservas, 
    updateReservaStatus, 
    deleteReserva,
    getStats 
  } = useReservasAPI();

  const { user, signOut } = useAuthAPI();

  // Estadísticas
  const stats = getStats();

  // Función de logout
  const handleLogout = async () => {
    try {
      await signOut();
      // La redirección se manejará automáticamente por el App.jsx
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  // Funciones para el calendario
  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Días del mes anterior para completar la primera semana
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const day = new Date(year, month, -i);
      days.push({ date: day, isCurrentMonth: false, isToday: false });
    }
    
    // Días del mes actual
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isToday = date.toDateString() === new Date().toDateString();
      days.push({ date, isCurrentMonth: true, isToday });
    }
    
    // Días del mes siguiente para completar la última semana
    const remainingDays = 42 - days.length; // 6 semanas x 7 días
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      days.push({ date, isCurrentMonth: false, isToday: false });
    }
    
    return days;
  };

  const getReservasForDate = (date) => {
    return reservas.filter(reserva => {
      const reservaDate = new Date(reserva.fecha_hora);
      return reservaDate.toDateString() === date.toDateString();
    });
  };

  const formatMonthYear = (date) => {
    return date.toLocaleDateString('es-ES', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  // Función para formatear fecha
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Fecha inválida';
    }
  };

  // Función para formatear hora
  const formatTime = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString('es-CL', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Hora inválida';
    }
  };

  // Función para cambiar estado de reserva
  const handleStatusChange = async (reservaId, nuevoEstado) => {
    try {
      const result = await updateReservaStatus(reservaId, nuevoEstado);
      if (result.success) {
        console.log(`✅ Estado de reserva ${reservaId} actualizado a: ${nuevoEstado}`);
      } else {
        alert(`Error al actualizar estado: ${result.error}`);
      }
    } catch (error) {
      console.error('❌ Error al cambiar estado:', error);
      alert('Error al cambiar el estado de la reserva');
    }
  };

  // Función para eliminar reserva
  const handleDeleteReserva = async (reservaId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta reserva?')) {
      try {
        const result = await deleteReserva(reservaId);
        if (result.success) {
          console.log(`✅ Reserva ${reservaId} eliminada`);
        } else {
          alert(`Error al eliminar: ${result.error}`);
        }
      } catch (error) {
        console.error('❌ Error al eliminar:', error);
        alert('Error al eliminar la reserva');
      }
    }
  };

  // Función para mostrar detalles de reserva
  const showReservaDetails = (reserva) => {
    setSelectedReserva(reserva);
    setShowModal(true);
  };

  // Función para obtener el color del estado
  const getStatusColor = (estado) => {
    switch (estado) {
      case 'pendiente': return 'bg-yellow-500';
      case 'confirmada': return 'bg-blue-500';
      case 'cancelada': return 'bg-red-500';
      case 'completada': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  // Función para obtener el icono del estado
  const getStatusIcon = (estado) => {
    switch (estado) {
      case 'pendiente': return <AlertCircle size={16} />;
      case 'confirmada': return <CheckCircle size={16} />;
      case 'cancelada': return <XCircle size={16} />;
      case 'completada': return <CheckCircle size={16} />;
      default: return <AlertCircle size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-purple-400">Panel Profesional</h1>
            <p className="text-gray-300 mt-2">Gestiona tus reservas y servicios</p>
            {user && (
              <p className="text-sm text-gray-400 mt-1">
                Conectado como: {user.nombre} ({user.correo})
              </p>
            )}
          </div>
          
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
          >
            <XCircle className="w-4 h-4" />
            Cerrar Sesión
          </button>
          
          <button
            onClick={fetchReservas}
            disabled={loading}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 rounded-lg transition-colors"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            <span>{loading ? 'Actualizando...' : 'Actualizar'}</span>
          </button>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 rounded-xl p-6 text-center"
          >
            <div className="text-3xl font-bold text-blue-400">{stats.total}</div>
            <div className="text-gray-400">Total Reservas</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-800 rounded-xl p-6 text-center"
          >
            <div className="text-3xl font-bold text-yellow-400">{stats.pendientes}</div>
            <div className="text-gray-400">Pendientes</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-800 rounded-xl p-6 text-center"
          >
            <div className="text-3xl font-bold text-blue-400">{stats.confirmadas}</div>
            <div className="text-gray-400">Confirmadas</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-800 rounded-xl p-6 text-center"
          >
            <div className="text-3xl font-bold text-red-400">{stats.canceladas}</div>
            <div className="text-gray-400">Canceladas</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-800 rounded-xl p-6 text-center"
          >
            <div className="text-3xl font-bold text-green-400">{stats.completadas}</div>
            <div className="text-gray-400">Completadas</div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-gray-800 rounded-xl p-2 mb-8">
          <div className="flex space-x-2">
            {[
              { id: 'reservas', label: 'Reservas', count: stats.total },
              { id: 'calendario', label: 'Calendario', count: 0 },
              { id: 'servicios', label: 'Servicios', count: 0 },
              { id: 'disponibilidad', label: 'Disponibilidad', count: 0 }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Contenido de las tabs */}
        <div className="bg-gray-800 rounded-xl p-6">
          {activeTab === 'reservas' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Gestión de Reservas</h2>
              
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
                  <p className="text-gray-400">Cargando reservas...</p>
                </div>
              ) : error ? (
                <div className="text-center py-12">
                  <div className="text-red-400 text-6xl mb-4">⚠️</div>
                  <p className="text-red-400 mb-4">Error al cargar reservas: {error}</p>
                  <button
                    onClick={fetchReservas}
                    className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg"
                  >
                    Reintentar
                  </button>
                </div>
              ) : reservas.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">📋</div>
                  <p className="text-gray-400 text-lg">No hay reservas disponibles</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700">
                        <th className="text-left py-3 px-4">Cliente</th>
                        <th className="text-left py-3 px-4">Servicio</th>
                        <th className="text-left py-3 px-4">Fecha</th>
                        <th className="text-left py-3 px-4">Hora</th>
                        <th className="text-left py-3 px-4">Estado</th>
                        <th className="text-left py-3 px-4">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservas.map((reserva) => (
                        <motion.tr
                          key={reserva.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors"
                        >
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium">{reserva.nombre_cliente}</div>
                              <div className="text-sm text-gray-400">{reserva.rut}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium">Servicio #{reserva.servicio_id}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Calendar size={16} className="text-gray-400" />
                              <span>{formatDate(reserva.fecha_hora)}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Clock size={16} className="text-gray-400" />
                              <span>{formatTime(reserva.fecha_hora)}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reserva.estado)}`}>
                              {getStatusIcon(reserva.estado)}
                              <span className="capitalize">{reserva.estado}</span>
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => showReservaDetails(reserva)}
                                className="p-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                                title="Ver detalles"
                              >
                                <Eye size={16} />
                              </button>
                              
                              <select
                                value={reserva.estado}
                                onChange={(e) => handleStatusChange(reserva.id, e.target.value)}
                                className="px-2 py-1 bg-gray-700 border border-gray-600 rounded text-sm"
                              >
                                <option value="pendiente">Pendiente</option>
                                <option value="confirmada">Confirmada</option>
                                <option value="cancelada">Cancelada</option>
                                <option value="completada">Completada</option>
                              </select>
                              
                              <button
                                onClick={() => handleDeleteReserva(reserva.id)}
                                className="p-2 bg-red-600 hover:bg-red-500 rounded-lg transition-colors"
                                title="Eliminar"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'calendario' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Vista de Calendario</h2>
              
              {/* Navegación del calendario */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => navigateMonth(-1)}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                
                <h3 className="text-xl font-semibold capitalize">
                  {formatMonthYear(currentDate)}
                </h3>
                
                <button
                  onClick={() => navigateMonth(1)}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Calendario */}
              <div className="bg-gray-700 rounded-lg overflow-hidden">
                {/* Días de la semana */}
                <div className="grid grid-cols-7 bg-gray-600">
                  {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
                    <div key={day} className="p-3 text-center font-semibold text-gray-300">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Días del mes */}
                <div className="grid grid-cols-7">
                  {getDaysInMonth(currentDate).map((day, index) => {
                    const dayReservas = getReservasForDate(day.date);
                    
                    return (
                      <div
                        key={index}
                        className={`min-h-[100px] p-2 border-b border-r border-gray-600 ${
                          day.isCurrentMonth ? 'bg-gray-800' : 'bg-gray-900 text-gray-500'
                        } ${day.isToday ? 'bg-purple-900/30' : ''}`}
                      >
                        <div className={`text-sm font-medium mb-1 ${
                          day.isToday ? 'text-purple-400' : 
                          day.isCurrentMonth ? 'text-white' : 'text-gray-500'
                        }`}>
                          {day.date.getDate()}
                        </div>
                        
                        {/* Reservas del día */}
                        <div className="space-y-1">
                          {dayReservas.slice(0, 2).map(reserva => (
                            <div
                              key={reserva.id}
                              className={`text-xs p-1 rounded truncate ${
                                reserva.estado === 'confirmada' ? 'bg-green-600' :
                                reserva.estado === 'pendiente' ? 'bg-yellow-600' :
                                reserva.estado === 'completada' ? 'bg-blue-600' :
                                'bg-red-600'
                              }`}
                              title={`${reserva.nombre_cliente} - ${new Date(reserva.fecha_hora).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`}
                            >
                              {new Date(reserva.fecha_hora).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })} {reserva.nombre_cliente}
                            </div>
                          ))}
                          
                          {dayReservas.length > 2 && (
                            <div className="text-xs text-gray-400">
                              +{dayReservas.length - 2} más
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Leyenda */}
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-600 rounded"></div>
                  <span>Pendiente</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded"></div>
                  <span>Confirmada</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded"></div>
                  <span>Completada</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded"></div>
                  <span>Cancelada</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'servicios' && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🛠️</div>
              <h3 className="text-xl font-semibold mb-2">Gestión de Servicios</h3>
              <p className="text-gray-400">Próximamente: CRUD de servicios</p>
            </div>
          )}

          {activeTab === 'disponibilidad' && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📅</div>
              <h3 className="text-xl font-semibold mb-2">Gestión de Disponibilidad</h3>
              <p className="text-gray-400">Próximamente: Configuración de horarios</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal de detalles de reserva */}
      {showModal && selectedReserva && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-800 rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
          >
            <h3 className="text-xl font-semibold mb-4">Detalles de la Reserva</h3>
            
            <div className="space-y-4">
              <div>
                <span className="text-gray-400">Cliente:</span>
                <div className="font-medium">{selectedReserva.nombre_cliente}</div>
              </div>
              
              <div>
                <span className="text-gray-400">RUT:</span>
                <div className="font-medium">{selectedReserva.rut}</div>
              </div>
              
              <div>
                <span className="text-gray-400">Correo:</span>
                <div className="font-medium">{selectedReserva.correo_cliente}</div>
              </div>
              
              <div>
                <span className="text-gray-400">Teléfono:</span>
                <div className="font-medium">{selectedReserva.telefono_cliente}</div>
              </div>
              
              <div>
                <span className="text-gray-400">Servicio ID:</span>
                <div className="font-medium">{selectedReserva.servicio_id}</div>
              </div>
              
              <div>
                <span className="text-gray-400">Fecha y Hora:</span>
                <div className="font-medium">
                  {formatDate(selectedReserva.fecha_hora)} a las {formatTime(selectedReserva.fecha_hora)}
                </div>
              </div>
              
              <div>
                <span className="text-gray-400">Estado:</span>
                <div className="font-medium capitalize">{selectedReserva.estado}</div>
              </div>
              
              <div>
                <span className="text-gray-400">Creada:</span>
                <div className="font-medium">{formatDate(selectedReserva.created_at)}</div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors"
              >
                Cerrar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalDashboard;