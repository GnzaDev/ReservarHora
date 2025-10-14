-- Configuración de la base de datos MySQL para Bookly - Sistema de Reservas de Estética

-- Crear base de datos si no existe
CREATE DATABASE IF NOT EXISTS bookly CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Usar la base de datos
USE bookly;

-- Tabla de profesionales
CREATE TABLE IF NOT EXISTS profesional (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    correo VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de servicios
CREATE TABLE IF NOT EXISTS servicios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    creado_por INT,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (creado_por) REFERENCES profesional(id)
);

-- Tabla de disponibilidad
CREATE TABLE IF NOT EXISTS disponibilidad (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dia_semana INT NOT NULL CHECK (dia_semana >= 0 AND dia_semana <= 6), -- 0=Domingo, 1=Lunes, etc.
    hora_inicio DECIMAL(4,2) NOT NULL CHECK (hora_inicio >= 0 AND hora_inicio <= 23.59), -- Formato: 9.00 = 9:00 AM
    hora_fin DECIMAL(4,2) NOT NULL CHECK (hora_fin >= 0 AND hora_fin <= 23.59),
    intervalo_minutos INT DEFAULT 60,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de reservas
CREATE TABLE IF NOT EXISTS reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    servicio_id INT,
    fecha_hora DATETIME NOT NULL,
    rut VARCHAR(20) NOT NULL,
    nombre_cliente VARCHAR(255) NOT NULL,
    correo_cliente VARCHAR(255) NOT NULL,
    telefono_cliente VARCHAR(50) NOT NULL,
    estado ENUM('pendiente', 'confirmada', 'cancelada', 'completada') DEFAULT 'pendiente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (servicio_id) REFERENCES servicios(id) ON DELETE CASCADE
);

-- Índices para mejorar el rendimiento
CREATE INDEX idx_reservas_fecha_hora ON reservas(fecha_hora);
CREATE INDEX idx_reservas_estado ON reservas(estado);
CREATE INDEX idx_reservas_servicio_id ON reservas(servicio_id);
CREATE INDEX idx_disponibilidad_dia_semana ON disponibilidad(dia_semana);
CREATE INDEX idx_servicios_activo ON servicios(activo);

-- Datos iniciales de ejemplo

-- Insertar profesional de ejemplo
INSERT INTO profesional (nombre, correo) VALUES 
('Profesional Demo', 'profesional@demo.cl')
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

-- Insertar servicios de ejemplo
INSERT INTO servicios (nombre, descripcion, precio, creado_por) VALUES 
('Limpieza Facial', 'Limpieza profunda del rostro con productos profesionales', 25000, (SELECT id FROM profesional WHERE correo = 'profesional@demo.cl')),
('Depilación Piernas Completas', 'Depilación completa de ambas piernas con cera profesional', 30000, (SELECT id FROM profesional WHERE correo = 'profesional@demo.cl')),
('Masaje Relajante', 'Masaje relajante de cuerpo completo de 60 minutos', 35000, (SELECT id FROM profesional WHERE correo = 'profesional@demo.cl'))
ON DUPLICATE KEY UPDATE 
    descripcion = VALUES(descripcion),
    precio = VALUES(precio);

-- Insertar disponibilidad de ejemplo (Lunes a Viernes, 9:00 - 18:00)
INSERT INTO disponibilidad (dia_semana, hora_inicio, hora_fin, intervalo_minutos, activo) VALUES 
(1, 9.00, 18.00, 60, true),  -- Lunes
(2, 9.00, 18.00, 60, true),  -- Martes
(3, 9.00, 18.00, 60, true),  -- Miércoles
(4, 9.00, 18.00, 60, true),  -- Jueves
(5, 9.00, 18.00, 60, true)   -- Viernes
ON DUPLICATE KEY UPDATE 
    hora_inicio = VALUES(hora_inicio),
    hora_fin = VALUES(hora_fin),
    intervalo_minutos = VALUES(intervalo_minutos);

-- Comentarios para documentar la estructura
-- Tabla que almacena la información de los profesionales de estética
-- Tabla que almacena los servicios ofrecidos por los profesionales
-- Tabla que almacena los horarios disponibles para cada día de la semana
-- Tabla que almacena las reservas de los clientes

-- Comentarios de columnas
-- disponibilidad.dia_semana: 0=Domingo, 1=Lunes, 2=Martes, 3=Miércoles, 4=Jueves, 5=Viernes, 6=Sábado
-- disponibilidad.hora_inicio: Hora de inicio en formato decimal (ej: 9.00 = 9:00 AM)
-- disponibilidad.hora_fin: Hora de fin en formato decimal (ej: 18.00 = 6:00 PM)
-- disponibilidad.intervalo_minutos: Intervalo en minutos entre cada slot de reserva
-- reservas.estado: Estado de la reserva: pendiente, confirmada, cancelada, completada
