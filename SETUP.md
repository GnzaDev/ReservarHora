# 🚀 Configuración Rápida de Bookly

## ⚡ Configuración en 5 minutos

### 1. Crear proyecto en Supabase
- Ve a [supabase.com](https://supabase.com)
- Crea un nuevo proyecto
- Anota la **URL** y **anon key**

### 2. Configurar base de datos
- En tu proyecto Supabase, ve a **SQL Editor**
- Copia y pega todo el contenido de `database-setup.sql`
- Ejecuta el script completo

### 3. Crear usuario de prueba
- Ve a **Authentication > Users**
- Crea un usuario:
  - Email: `profesional@demo.cl`
  - Password: `123456`

### 4. Configurar variables de entorno
Crea `.env.local` en la raíz del proyecto:
```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 5. Ejecutar Frontend
```bash
npm install
npm run dev
```

## 🆕 **NUEVO: Backend PHP (Opcional)**

### **Opción A: Solo Frontend (Recomendado para empezar)**
- Usa Supabase como backend
- Más rápido de configurar
- Ideal para MVP y desarrollo

### **Opción B: Backend PHP + Frontend**
- Mayor control sobre la lógica de negocio
- Mejor para aplicaciones complejas
- Requiere servidor PHP + MySQL

## 🔧 **Configuración del Backend PHP**

### **1. Requisitos del Sistema**
- **PHP**: 7.4 o superior
- **MySQL**: 5.7 o superior
- **Extensiones**: PDO, PDO_MySQL, JSON

### **2. Configurar Base de Datos MySQL**
```bash
# Ejecutar script de configuración
mysql -u root -p < backend/database-setup-mysql.sql
```

### **3. Configurar Conexión**
Editar `backend/config/database.php`:
```php
private $host = 'localhost';        // Tu servidor MySQL
private $db_name = 'bookly';       // Nombre de la base de datos
private $username = 'root';        // Usuario MySQL
private $password = '';            // Contraseña MySQL
```

### **4. Iniciar Servidor PHP**
```bash
cd backend
php -S localhost:8000
```

### **5. Modificar Frontend para usar PHP**
Editar `src/hooks/useReservas.js`:
```javascript
const API_BASE = 'http://localhost:8000/api';
// Cambiar todas las llamadas de Supabase a la API PHP
```

## 🔑 **Credenciales de Prueba**

**Panel Profesional:**
- Usuario: `profesional@demo.cl`
- Contraseña: `123456`

## 📱 **URLs de Acceso**

### **Frontend (React)**
- **Cliente**: `http://localhost:5173/` (Landing + Reservas)
- **Profesional**: `http://localhost:5173/profesional` (Login)
- **Dashboard**: `http://localhost:5173/dashboard` (Panel admin)

### **Backend (PHP)**
- **API Base**: `http://localhost:8000/`
- **Reservas**: `http://localhost:8000/api/reservas`
- **Servicios**: `http://localhost:8000/api/servicios`
- **Disponibilidad**: `http://localhost:8000/api/disponibilidad`

## 🎯 **Prueba Rápida**

### **1. Como Cliente (Frontend)**
- Ve a la página principal
- Haz clic en "Reservar Ahora"
- Completa el flujo de reserva

### **2. Como Profesional (Frontend)**
- Ve a `/profesional`
- Inicia sesión con las credenciales
- Gestiona las reservas desde el dashboard

### **3. Probar Backend PHP (Opcional)**
```bash
# Verificar que el backend esté funcionando
curl http://localhost:8000/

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

### **Error: "Invalid API key"**
- Verifica que la anon key esté correcta en `.env.local`
- Confirma que el proyecto esté activo

### **Error: "Table doesn't exist"**
- Ejecuta el script SQL completo en Supabase
- Verifica que las tablas se hayan creado

### **Error: "Authentication failed"**
- Confirma que el usuario esté creado en Supabase
- Verifica que Email auth esté habilitado

### **Error Backend PHP: "Connection failed"**
- Verifica credenciales en `backend/config/database.php`
- Confirma que MySQL esté ejecutándose
- Verifica que la base de datos `bookly` exista

### **Error CORS en Backend PHP**
- Verifica que `backend/config/cors.php` esté incluido
- Confirma configuración del servidor web

## 📚 **Documentación Adicional**

- **Frontend**: Ver `README.md` principal
- **Backend PHP**: Ver `backend/README.md`
- **Base de Datos**: Ver `database-setup.sql` y `backend/database-setup-mysql.sql`

## 🚀 **Despliegue**

### **Frontend (Vercel/Netlify)**
```bash
npm run build
# Subir carpeta dist/ a tu hosting
```

### **Backend PHP (Hosting tradicional)**
- Subir carpeta `backend/` a tu servidor
- Configurar base de datos MySQL
- Configurar dominio y SSL

---

## 🎯 **Recomendación de Uso**

### **Para Desarrollo/MVP:**
✅ Usar solo **Frontend + Supabase**  
✅ Configuración rápida (5 minutos)  
✅ Ideal para prototipos  

### **Para Producción/Cliente:**
✅ Usar **Frontend + Backend PHP**  
✅ Mayor control y personalización  
✅ Mejor para escalabilidad  

---

**¡Listo! Tu sistema de reservas está funcionando** 🎉

**Elige tu opción preferida y sigue las instrucciones correspondientes.**
