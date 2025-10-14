# 🚀 Backend PHP - Bookly API

## 📋 Descripción

Backend PHP para el sistema de reservas de estética Bookly. Proporciona una API REST completa para gestionar reservas, servicios y disponibilidad.

## 🏗️ Arquitectura

```
backend/
├── api/                    # Endpoints de la API
│   ├── reservas.php       # Gestión de reservas
│   ├── servicios.php      # Gestión de servicios
│   └── disponibilidad.php # Gestión de horarios
├── config/                 # Configuración
│   ├── database.php       # Conexión a base de datos
│   └── cors.php          # Configuración CORS
├── models/                 # Modelos de datos
│   ├── Reserva.php        # Lógica de reservas
│   ├── Servicio.php       # Lógica de servicios
│   └── Disponibilidad.php # Lógica de horarios
├── utils/                  # Utilidades
├── index.php              # Punto de entrada
└── database-setup-mysql.sql # Script de base de datos
```

## 🛠️ Requisitos

- **PHP**: 7.4 o superior
- **MySQL**: 5.7 o superior
- **Extensiones PHP**: PDO, PDO_MySQL, JSON

## ⚙️ Instalación

### 1. Configurar Base de Datos

```sql
-- Ejecutar el script database-setup-mysql.sql
mysql -u root -p < database-setup-mysql.sql
```

### 2. Configurar Conexión

Editar `config/database.php` con tus credenciales:

```php
private $host = 'localhost';        // Tu servidor MySQL
private $db_name = 'bookly';       // Nombre de la base de datos
private $username = 'root';        // Usuario MySQL
private $password = '';            // Contraseña MySQL
```

### 3. Iniciar Servidor

```bash
# En la carpeta backend
php -S localhost:8000
```

## 📡 Endpoints de la API

### Reservas

- **GET** `/api/reservas` - Obtener todas las reservas
- **GET** `/api/reservas?id=1` - Obtener reserva por ID
- **GET** `/api/reservas?estado=pendiente` - Obtener reservas por estado
- **POST** `/api/reservas` - Crear nueva reserva
- **PUT** `/api/reservas` - Actualizar estado de reserva
- **DELETE** `/api/reservas?id=1` - Eliminar reserva

### Servicios

- **GET** `/api/servicios` - Obtener todos los servicios
- **GET** `/api/servicios?id=1` - Obtener servicio por ID
- **POST** `/api/servicios` - Crear nuevo servicio
- **PUT** `/api/servicios` - Actualizar servicio
- **DELETE** `/api/servicios?id=1` - Eliminar servicio

### Disponibilidad

- **GET** `/api/disponibilidad` - Obtener toda la disponibilidad
- **GET** `/api/disponibilidad?fecha=2024-01-15` - Obtener horarios para una fecha
- **GET** `/api/disponibilidad?dia_semana=1` - Obtener disponibilidad para un día
- **POST** `/api/disponibilidad` - Crear nueva regla de disponibilidad
- **PUT** `/api/disponibilidad` - Actualizar disponibilidad
- **DELETE** `/api/disponibilidad?id=1` - Eliminar disponibilidad

## 🔧 Configuración de Producción

### Apache (.htaccess)

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ index.php [QSA,L]

# CORS
Header always set Access-Control-Allow-Origin "*"
Header always set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
Header always set Access-Control-Allow-Headers "Content-Type, Authorization"
```

### Nginx

```nginx
location / {
    try_files $uri $uri/ /index.php?$query_string;
}

# CORS
add_header Access-Control-Allow-Origin *;
add_header Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS";
add_header Access-Control-Allow-Headers "Content-Type, Authorization";
```

## 🧪 Testing

### Probar la API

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

## 🔒 Seguridad

- **Validación de datos** en todos los endpoints
- **Prepared statements** para prevenir SQL injection
- **CORS configurado** para desarrollo
- **Códigos de estado HTTP** apropiados

## 🚨 Solución de Problemas

### Error de conexión a base de datos
- Verificar credenciales en `config/database.php`
- Confirmar que MySQL esté ejecutándose
- Verificar que la base de datos `bookly` exista

### Error CORS
- Verificar que `config/cors.php` esté incluido
- Confirmar configuración del servidor web

### Error 500
- Revisar logs de PHP
- Verificar permisos de archivos
- Confirmar que todas las extensiones PHP estén habilitadas

## 📚 Recursos Adicionales

- [Documentación PHP](https://www.php.net/docs.php)
- [PDO Tutorial](https://www.php.net/manual/en/book.pdo.php)
- [MySQL Documentation](https://dev.mysql.com/doc/)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**¡El backend está listo para usar!** 🎉
