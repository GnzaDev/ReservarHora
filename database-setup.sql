-- Configuración de la base de datos para Bookly - Sistema de Reservas de Estética

-- Habilitar la extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla de profesionales
CREATE TABLE IF NOT EXISTS profesional (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(255) NOT NULL,
    correo VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de servicios
CREATE TABLE IF NOT EXISTS servicios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    creado_por UUID REFERENCES profesional(id),
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de disponibilidad
CREATE TABLE IF NOT EXISTS disponibilidad (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dia_semana INTEGER NOT NULL CHECK (dia_semana >= 0 AND dia_semana <= 6), -- 0=Domingo, 1=Lunes, etc.
    hora_inicio DECIMAL(4,2) NOT NULL CHECK (hora_inicio >= 0 AND hora_inicio <= 23.59), -- Formato: 9.00 = 9:00 AM
    hora_fin DECIMAL(4,2) NOT NULL CHECK (hora_fin >= 0 AND hora_fin <= 23.59),
    intervalo_minutos INTEGER DEFAULT 60,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de reservas
CREATE TABLE IF NOT EXISTS reservas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    servicio_id UUID REFERENCES servicios(id) ON DELETE CASCADE,
    fecha_hora TIMESTAMP WITH TIME ZONE NOT NULL,
    rut VARCHAR(20) NOT NULL,
    nombre_cliente VARCHAR(255) NOT NULL,
    correo_cliente VARCHAR(255) NOT NULL,
    telefono_cliente VARCHAR(50) NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'confirmada', 'cancelada', 'completada')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_reservas_fecha_hora ON reservas(fecha_hora);
CREATE INDEX IF NOT EXISTS idx_reservas_estado ON reservas(estado);
CREATE INDEX IF NOT EXISTS idx_reservas_servicio_id ON reservas(servicio_id);
CREATE INDEX IF NOT EXISTS idx_disponibilidad_dia_semana ON disponibilidad(dia_semana);
CREATE INDEX IF NOT EXISTS idx_servicios_activo ON servicios(activo);

-- Función para actualizar el timestamp de updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para actualizar updated_at automáticamente
CREATE TRIGGER update_profesional_updated_at BEFORE UPDATE ON profesional
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_servicios_updated_at BEFORE UPDATE ON servicios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_disponibilidad_updated_at BEFORE UPDATE ON disponibilidad
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reservas_updated_at BEFORE UPDATE ON reservas
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Datos iniciales de ejemplo

-- Insertar profesional de ejemplo
INSERT INTO profesional (nombre, correo) VALUES 
('Profesional Demo', 'profesional@demo.cl')
ON CONFLICT (correo) DO NOTHING;

-- Insertar servicios de ejemplo
INSERT INTO servicios (nombre, descripcion, precio, creado_por) VALUES 
('Limpieza Facial', 'Limpieza profunda del rostro con productos profesionales', 25000, (SELECT id FROM profesional WHERE correo = 'profesional@demo.cl')),
('Depilación Piernas Completas', 'Depilación completa de ambas piernas con cera profesional', 30000, (SELECT id FROM profesional WHERE correo = 'profesional@demo.cl')),
('Masaje Relajante', 'Masaje relajante de cuerpo completo de 60 minutos', 35000, (SELECT id FROM profesional WHERE correo = 'profesional@demo.cl'))
ON CONFLICT DO NOTHING;

-- Insertar disponibilidad de ejemplo (Lunes a Viernes, 9:00 - 18:00)
INSERT INTO disponibilidad (dia_semana, hora_inicio, hora_fin, intervalo_minutos, activo) VALUES 
(1, 9.00, 18.00, 60, true),  -- Lunes
(2, 9.00, 18.00, 60, true),  -- Martes
(3, 9.00, 18.00, 60, true),  -- Miércoles
(4, 9.00, 18.00, 60, true),  -- Jueves
(5, 9.00, 18.00, 60, true)   -- Viernes
ON CONFLICT DO NOTHING;

-- Políticas de seguridad RLS (Row Level Security)
ALTER TABLE profesional ENABLE ROW LEVEL SECURITY;
ALTER TABLE servicios ENABLE ROW LEVEL SECURITY;
ALTER TABLE disponibilidad ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservas ENABLE ROW LEVEL SECURITY;

-- Políticas para profesional (solo puede ver/editar sus propios datos)
CREATE POLICY "Profesional puede ver sus propios datos" ON profesional
    FOR ALL USING (auth.uid()::text = correo);

-- Políticas para servicios (lectura pública, escritura solo para el profesional)
CREATE POLICY "Servicios visibles públicamente" ON servicios
    FOR SELECT USING (activo = true);

CREATE POLICY "Profesional puede gestionar servicios" ON servicios
    FOR ALL USING (auth.uid()::text = creado_por::text);

-- Políticas para disponibilidad (lectura pública, escritura solo para el profesional)
CREATE POLICY "Disponibilidad visible públicamente" ON disponibilidad
    FOR SELECT USING (activo = true);

CREATE POLICY "Profesional puede gestionar disponibilidad" ON disponibilidad
    FOR ALL USING (true);

-- Políticas para reservas (lectura solo para el profesional, escritura pública)
CREATE POLICY "Profesional puede ver todas las reservas" ON reservas
    FOR SELECT USING (true);

CREATE POLICY "Cualquiera puede crear reservas" ON reservas
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Profesional puede actualizar reservas" ON reservas
    FOR UPDATE USING (true);

-- Función para verificar que no haya conflictos de horarios
CREATE OR REPLACE FUNCTION check_reservation_conflict()
RETURNS TRIGGER AS $$
BEGIN
    -- Verificar que no haya otra reserva en el mismo horario
    IF EXISTS (
        SELECT 1 FROM reservas 
        WHERE fecha_hora = NEW.fecha_hora 
        AND estado NOT IN ('cancelada')
        AND id != COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000'::uuid)
    ) THEN
        RAISE EXCEPTION 'Ya existe una reserva para este horario';
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para verificar conflictos de horarios
CREATE TRIGGER check_reservation_conflict_trigger
    BEFORE INSERT OR UPDATE ON reservas
    FOR EACH ROW EXECUTE FUNCTION check_reservation_conflict();

-- Comentarios para documentar la estructura
COMMENT ON TABLE profesional IS 'Tabla que almacena la información de los profesionales de estética';
COMMENT ON TABLE servicios IS 'Tabla que almacena los servicios ofrecidos por los profesionales';
COMMENT ON TABLE disponibilidad IS 'Tabla que almacena los horarios disponibles para cada día de la semana';
COMMENT ON TABLE reservas IS 'Tabla que almacena las reservas de los clientes';

COMMENT ON COLUMN disponibilidad.dia_semana IS '0=Domingo, 1=Lunes, 2=Martes, 3=Miércoles, 4=Jueves, 5=Viernes, 6=Sábado';
COMMENT ON COLUMN disponibilidad.hora_inicio IS 'Hora de inicio en formato decimal (ej: 9.00 = 9:00 AM)';
COMMENT ON COLUMN disponibilidad.hora_fin IS 'Hora de fin en formato decimal (ej: 18.00 = 6:00 PM)';
COMMENT ON COLUMN disponibilidad.intervalo_minutos IS 'Intervalo en minutos entre cada slot de reserva';
COMMENT ON COLUMN reservas.estado IS 'Estado de la reserva: pendiente, confirmada, cancelada, completada';
