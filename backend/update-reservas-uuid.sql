-- Agregar campo UUID a la tabla reservas
ALTER TABLE reservas ADD COLUMN uuid VARCHAR(36) UNIQUE;

-- Crear índice para el campo UUID
CREATE INDEX idx_reservas_uuid ON reservas(uuid);

-- Generar UUIDs para reservas existentes (si las hay)
UPDATE reservas SET uuid = UUID() WHERE uuid IS NULL;
