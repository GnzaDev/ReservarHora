# Bookly - Sistema de Reservas de Estética

Un sistema completo de reservas de servicios de estética construido con React, TailwindCSS y Supabase. Permite a los clientes reservar servicios sin necesidad de registro, mientras que los profesionales tienen acceso a un panel de administración completo.

## 🚀 Características

### Para Clientes
- **Reserva sin login**: Los clientes pueden reservar servicios sin crear cuenta
- **Flujo de reserva intuitivo**: Proceso paso a paso con indicador de progreso
- **Selección de servicios**: Catálogo visual de servicios disponibles
- **Calendario interactivo**: Selección de fecha y hora con slots disponibles
- **Formulario de contacto**: Captura de datos del cliente (RUT, nombre, correo, teléfono)
- **Confirmación en tiempo real**: Notificación inmediata de la reserva

### Para Profesionales
- **Panel de administración**: Dashboard completo con estadísticas
- **Gestión de reservas**: Ver, confirmar, rechazar y completar reservas
- **CRUD de servicios**: Crear, editar y eliminar servicios
- **Configuración de disponibilidad**: Definir horarios y días disponibles
- **Notificaciones en tiempo real**: Supabase Realtime para nuevas reservas
- **Estadísticas**: Métricas de reservas, ingresos y estado de servicios

## 🛠️ Stack Tecnológico

- **Frontend**: React 19 + Vite
- **Styling**: TailwindCSS + CSS Components
- **Animaciones**: Framer Motion
- **Backend**: Supabase (Database + Auth + Realtime)
- **Routing**: React Router DOM
- **Iconos**: Lucide React
- **Fechas**: date-fns

## 📋 Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Cuenta en Supabase

## 🚀 Instalación

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd Bookly
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar Supabase

#### Crear proyecto en Supabase
1. Ve a [supabase.com](https://supabase.com)
2. Crea un nuevo proyecto
3. Anota la URL y la anon key

#### Configurar base de datos
1. Ve a la sección SQL Editor en tu proyecto
2. Copia y ejecuta el contenido del archivo `database-setup.sql`
3. Esto creará todas las tablas, políticas de seguridad y datos de ejemplo

#### Configurar autenticación
1. Ve a Authentication > Settings
2. Habilita Email auth
3. Crea un usuario de prueba:
   - Email: `profesional@demo.cl`
   - Password: `123456`

### 4. Configurar variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 5. Ejecutar el proyecto
```bash
npm run dev
```

El proyecto estará disponible en `http://localhost:5173`

## 🗄️ Estructura de la Base de Datos

### Tablas Principales

#### `profesional`
- Información de los profesionales de estética
- Autenticación vía Supabase Auth

#### `servicios`
- Catálogo de servicios ofrecidos
- Precios y descripciones
- Relación con el profesional creador

#### `disponibilidad`
- Horarios disponibles por día de la semana
- Configuración de slots de tiempo
- Control de días activos/inactivos

#### `reservas`
- Registro de todas las reservas
- Estados: pendiente, confirmada, cancelada, completada
- Datos del cliente y servicio seleccionado

### Políticas de Seguridad (RLS)
- **Servicios**: Lectura pública, escritura solo para profesionales
- **Disponibilidad**: Lectura pública, gestión profesional
- **Reservas**: Creación pública, gestión profesional
- **Profesional**: Acceso solo a datos propios

## 🎯 Flujo de Uso

### Cliente
1. **Landing Page**: Explora servicios y hace clic en "Reservar Ahora"
2. **Selección de Servicio**: Elige el servicio deseado
3. **Fecha y Hora**: Selecciona día y horario disponible
4. **Datos de Contacto**: Completa formulario con información personal
5. **Confirmación**: Revisa detalles y confirma la reserva
6. **Éxito**: Recibe confirmación y número de reserva

### Profesional
1. **Login**: Accede con credenciales de Supabase
2. **Dashboard**: Ve estadísticas y reservas pendientes
3. **Gestión de Reservas**: Confirma, rechaza o completa reservas
4. **Administración**: Gestiona servicios y disponibilidad
5. **Notificaciones**: Recibe alertas en tiempo real

## 🔧 Configuración Avanzada

### Personalización de Estilos
Los estilos se pueden personalizar editando:
- `tailwind.config.js` - Configuración de TailwindCSS
- `src/index.css` - Estilos personalizados y componentes

### Configuración de Supabase
- **Realtime**: Configurado para notificaciones de reservas
- **Storage**: Preparado para futuras funcionalidades
- **Edge Functions**: Base para integraciones avanzadas

## 🚀 Despliegue

### Build para producción
```bash
npm run build
```

### Despliegue en Vercel/Netlify
1. Conecta tu repositorio
2. Configura las variables de entorno
3. Deploy automático en cada push

## 🔮 Futuras Funcionalidades

- **Sistema de pagos**: Integración con Stripe/PayPal
- **Notificaciones por email**: Confirmaciones automáticas
- **App móvil**: React Native o PWA
- **Múltiples profesionales**: Sistema multi-tenant
- **Calendario de Google**: Sincronización con calendarios externos
- **Sistema de fidelización**: Puntos y descuentos
- **Reportes avanzados**: Analytics y métricas detalladas

## 🐛 Solución de Problemas

### Error de conexión a Supabase
- Verifica las variables de entorno
- Confirma que el proyecto esté activo
- Revisa las políticas RLS

### Problemas de autenticación
- Verifica que el usuario esté creado en Supabase
- Confirma que Email auth esté habilitado
- Revisa los logs de autenticación

### Errores de base de datos
- Ejecuta el script SQL completo
- Verifica que las tablas se hayan creado correctamente
- Revisa las políticas de seguridad

## 📝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🤝 Soporte

Si tienes preguntas o necesitas ayuda:
- Abre un issue en GitHub
- Contacta al equipo de desarrollo
- Revisa la documentación de Supabase

## 🙏 Agradecimientos

- [Supabase](https://supabase.com) por el backend as a service
- [TailwindCSS](https://tailwindcss.com) por el framework de CSS
- [Framer Motion](https://www.framer.com/motion/) por las animaciones
- [React](https://react.dev) por el framework de frontend

---

**Desarrollado con ❤️ para revolucionar la gestión de reservas de estética**
