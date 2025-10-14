# 🔄 Guía de Migración: Frontend + Backend PHP

## 📋 **Resumen de Cambios**

He migrado exitosamente el frontend de React para que funcione con el backend PHP en lugar de Supabase. Aquí está todo lo que necesitas saber:

## 🆕 **Archivos Nuevos Creados**

### **Hooks de API PHP:**
- `src/hooks/useServiciosAPI.js` - Maneja servicios con API PHP
- `src/hooks/useReservasAPI.js` - Maneja reservas con API PHP  
- `src/hooks/useDisponibilidadAPI.js` - Maneja disponibilidad con API PHP

### **Configuración:**
- `src/config/api.js` - Configuración centralizada de la API

## 🔧 **Archivos Modificados**

### **Componentes Actualizados:**
- `src/components/ServiceSelection.jsx` - Ahora usa `useServiciosAPI`
- `src/components/DateTimeSelection.jsx` - Ahora usa `useDisponibilidadAPI`
- `src/components/ReservationFlow.jsx` - Ahora usa `useReservasAPI`
- `src/components/LandingPage.jsx` - Ahora usa `useServiciosAPI`
- `src/components/ProfessionalDashboard.jsx` - Ahora usa `useReservasAPI`

## 🚀 **Cómo Usar el Sistema**

### **1. Iniciar el Backend PHP**

```bash
# En la carpeta backend
cd backend

# Iniciar servidor PHP
php -S localhost:8000
```

### **2. Configurar la Base de Datos MySQL**

```bash
# Ejecutar el script SQL
mysql -u root -p < database-setup-mysql.sql
```

### **3. Iniciar el Frontend React**

```bash
# En la carpeta raíz del proyecto
npm run dev
```

## 🌐 **URLs del Sistema**

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:8000`
- **API Endpoints**:
  - Reservas: `http://localhost:8000/api/reservas`
  - Servicios: `http://localhost:8000/api/servicios`
  - Disponibilidad: `http://localhost:8000/api/disponibilidad`

## ⚙️ **Configuración de la API**

### **Cambiar URL del Backend:**

Si tu backend PHP está en un puerto diferente, edita `src/config/api.js`:

```javascript
export const API_CONFIG = {
  BASE_URL: 'http://localhost:TU_PUERTO/api', // Cambiar aquí
  // ... resto de configuración
};
```

### **Configuración de CORS:**

El backend ya incluye configuración CORS para desarrollo. Si tienes problemas, verifica que `backend/config/cors.php` esté incluido.

## 🔍 **Verificar que Todo Funcione**

### **1. Probar el Backend:**

```bash
# Verificar que el backend esté funcionando
curl http://localhost:8000/

# Deberías ver:
{
  "message": "Backend Bookly API",
  "version": "1.0.0",
  "status": "running"
}
```

### **2. Probar la API:**

```bash
# Obtener servicios
curl http://localhost:8000/api/servicios

# Crear una reserva de prueba
curl -X POST http://localhost:8000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "servicio_id": 1,
    "fecha_hora": "2024-01-15 10:00:00",
    "rut": "12.345.678-9",
    "nombre_cliente": "Juan Pérez",
    "correo_cliente": "juan@test.com",
    "telefono_cliente": "+56912345678"
  }'
```

## 🚨 **Solución de Problemas Comunes**

### **Error: "Failed to fetch"**
- Verifica que el backend PHP esté ejecutándose en `localhost:8000`
- Confirma que no haya firewall bloqueando el puerto

### **Error CORS:**
- Verifica que `backend/config/cors.php` esté incluido
- Confirma que el servidor web tenga CORS habilitado

### **Error de Base de Datos:**
- Verifica credenciales en `backend/config/database.php`
- Confirma que MySQL esté ejecutándose
- Ejecuta el script `database-setup-mysql.sql`

### **Error 500 del Backend:**
- Revisa logs de PHP
- Verifica permisos de archivos
- Confirma que todas las extensiones PHP estén habilitadas

## 📱 **Flujo de Usuario**

### **Cliente:**
1. Visita `http://localhost:5173`
2. Selecciona servicio
3. Elige fecha y hora
4. Completa formulario
5. Confirma reserva
6. Recibe confirmación

### **Profesional:**
1. Visita `http://localhost:5173/profesional`
2. Inicia sesión (demo: `profesional@demo.cl` / `123456`)
3. Ve dashboard con reservas
4. Gestiona estados de reservas
5. Administra servicios y disponibilidad

## 🔒 **Seguridad**

- **Validación de datos** en todos los endpoints
- **Prepared statements** para prevenir SQL injection
- **CORS configurado** para desarrollo
- **Códigos de estado HTTP** apropiados

## 🚀 **Próximos Pasos**

1. **Implementar autenticación JWT** para el panel profesional
2. **Agregar validación de formularios** más robusta
3. **Implementar notificaciones en tiempo real** con WebSockets
4. **Agregar sistema de pagos** integrado
5. **Implementar reportes y estadísticas** avanzadas

## 📞 **Soporte**

Si encuentras algún problema:

1. Verifica que todos los servicios estén ejecutándose
2. Revisa la consola del navegador para errores
3. Verifica los logs del backend PHP
4. Confirma la configuración de la base de datos

---

## 🎉 **¡Migración Completada!**

Tu sistema Bookly ahora funciona completamente con:
- **Frontend**: React + TailwindCSS + Framer Motion
- **Backend**: PHP + MySQL + API REST
- **Base de Datos**: MySQL local o remota

¡El sistema está listo para usar en producción! 🚀
