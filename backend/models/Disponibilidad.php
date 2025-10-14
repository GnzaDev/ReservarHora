<?php
class Disponibilidad {
    private $conn;
    private $table_name = "disponibilidad";
    
    public $id;
    public $dia_semana;
    public $hora_inicio;
    public $hora_fin;
    public $intervalo_minutos;
    public $activo;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    // CREAR nueva regla de disponibilidad
    public function create($data) {
        $query = "INSERT INTO " . $this->table_name . "
                SET
                    dia_semana = :dia_semana,
                    hora_inicio = :hora_inicio,
                    hora_fin = :hora_fin,
                    intervalo_minutos = :intervalo_minutos,
                    activo = true,
                    created_at = NOW()";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(":dia_semana", $data->dia_semana);
        $stmt->bindParam(":hora_inicio", $data->hora_inicio);
        $stmt->bindParam(":hora_fin", $data->hora_fin);
        $stmt->bindParam(":intervalo_minutos", $data->intervalo_minutos);
        
        if($stmt->execute()) {
            return array(
                "success" => true, 
                "id" => $this->conn->lastInsertId(),
                "message" => "Disponibilidad creada exitosamente"
            );
        }
        
        return array(
            "success" => false, 
            "error" => $stmt->errorInfo()
        );
    }
    
    // LEER todas las reglas de disponibilidad
    public function read() {
        $query = "SELECT * FROM " . $this->table_name . " WHERE activo = true ORDER BY dia_semana, hora_inicio";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        return $stmt->fetchAll();
    }
    
    // LEER disponibilidad por día
    public function readByDay($dia_semana) {
        $query = "SELECT * FROM " . $this->table_name . " WHERE dia_semana = :dia_semana AND activo = true";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":dia_semana", $dia_semana);
        $stmt->execute();
        
        return $stmt->fetch();
    }
    
    // ACTUALIZAR disponibilidad
    public function update($id, $data) {
        $query = "UPDATE " . $this->table_name . "
                SET
                    dia_semana = :dia_semana,
                    hora_inicio = :hora_inicio,
                    hora_fin = :hora_fin,
                    intervalo_minutos = :intervalo_minutos,
                    updated_at = NOW()
                WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":dia_semana", $data->dia_semana);
        $stmt->bindParam(":hora_inicio", $data->hora_inicio);
        $stmt->bindParam(":hora_fin", $data->hora_fin);
        $stmt->bindParam(":intervalo_minutos", $data->intervalo_minutos);
        $stmt->bindParam(":id", $id);
        
        if($stmt->execute()) {
            return array(
                "success" => true,
                "message" => "Disponibilidad actualizada exitosamente"
            );
        }
        
        return array(
            "success" => false,
            "error" => $stmt->errorInfo()
        );
    }
    
    // ELIMINAR disponibilidad
    public function delete($id) {
        $query = "UPDATE " . $this->table_name . " SET activo = false, updated_at = NOW() WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        
        if($stmt->execute()) {
            return array(
                "success" => true,
                "message" => "Disponibilidad eliminada exitosamente"
            );
        }
        
        return array(
            "success" => false,
            "error" => $stmt->errorInfo()
        );
    }
    
    // OBTENER horarios disponibles para una fecha específica - VERSIÓN ROBUSTA
    public function getHorariosDisponibles($fecha) {
        try {
            // Limpiar la fecha del frontend (remover texto extra)
            $fecha_limpia = preg_replace('/\s+GMT.*$/', '', $fecha);
            
            // Convertir a timestamp
            $timestamp = strtotime($fecha_limpia);
            
            if ($timestamp === false) {
                error_log("Error parseando fecha: " . $fecha);
                return array();
            }
            
            // Obtener día de la semana (0=Domingo, 1=Lunes, etc.)
            $dia_semana = date('w', $timestamp);
            
            error_log("Fecha procesada: " . $fecha_limpia . " -> Día: " . $dia_semana);
            
            // Verificar si es un día hábil (Lunes a Viernes)
            if (!in_array($dia_semana, array(1, 2, 3, 4, 5))) {
                error_log("Día no hábil: " . $dia_semana . " (Domingo o Sábado)");
                return array(); // No hay disponibilidad en fines de semana
            }
            
            $query = "SELECT * FROM " . $this->table_name . " 
                      WHERE dia_semana = :dia_semana AND activo = true";
            
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(":dia_semana", $dia_semana);
            $stmt->execute();
            
            $disponibilidad = $stmt->fetch();
            
            if (!$disponibilidad) {
                error_log("No hay disponibilidad en BD para el día: " . $dia_semana);
                return array(); // Devolver array vacío para que use fallback
            }
            
            // Generar horarios disponibles
            $horarios = array();
            $hora_inicio = floatval($disponibilidad['hora_inicio']);
            $hora_fin = floatval($disponibilidad['hora_fin']);
            $intervalo = intval($disponibilidad['intervalo_minutos']);
            
            error_log("Generando horarios desde BD: " . $hora_inicio . " - " . $hora_fin . " (intervalo: " . $intervalo . ")");
            
            for ($hora = $hora_inicio; $hora < $hora_fin; $hora += $intervalo / 60) {
                $hora_formateada = sprintf("%02d:%02d", floor($hora), ($hora % 1) * 60);
                $horarios[] = $hora_formateada;
            }
            
            error_log("Horarios generados desde BD: " . count($horarios));
            return $horarios;
            
        } catch(Exception $e) {
            error_log("Error en getHorariosDisponibles: " . $e->getMessage());
            error_log("Stack trace: " . $e->getTraceAsString());
            return array(); // Devolver array vacío para que use fallback
        }
    }
}
?>