<?php
class Reserva {
    private $conn;
    private $table_name = "reservas";
    
    public $id;
    public $servicio_id;
    public $fecha_hora;
    public $rut;
    public $nombre_cliente;
    public $correo_cliente;
    public $telefono_cliente;
    public $estado;
    public $uuid;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    // CREAR nueva reserva
    public function create($data) {
        // Generar UUID único
        $uuid = $this->generateUUID();
        
        $query = "INSERT INTO " . $this->table_name . "
                SET
                    servicio_id = :servicio_id,
                    fecha_hora = :fecha_hora,
                    rut = :rut,
                    nombre_cliente = :nombre_cliente,
                    correo_cliente = :correo_cliente,
                    telefono_cliente = :telefono_cliente,
                    estado = 'pendiente',
                    uuid = :uuid,
                    created_at = NOW()";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(":servicio_id", $data->servicio_id);
        $stmt->bindParam(":fecha_hora", $data->fecha_hora);
        $stmt->bindParam(":rut", $data->rut);
        $stmt->bindParam(":nombre_cliente", $data->nombre_cliente);
        $stmt->bindParam(":correo_cliente", $data->correo_cliente);
        $stmt->bindParam(":telefono_cliente", $data->telefono_cliente);
        $stmt->bindParam(":uuid", $uuid);
        
        if($stmt->execute()) {
            return array(
                "success" => true, 
                "id" => $this->conn->lastInsertId(),
                "uuid" => $uuid,
                "message" => "Reserva creada exitosamente"
            );
        }
        
        return array(
            "success" => false, 
            "error" => $stmt->errorInfo()
        );
    }
    
    // LEER todas las reservas
    public function read() {
        $query = "SELECT 
                    r.*,
                    s.nombre as servicio_nombre, 
                    s.precio,
                    s.descripcion as servicio_descripcion
                  FROM " . $this->table_name . " r
                  LEFT JOIN servicios s ON r.servicio_id = s.id
                  ORDER BY r.fecha_hora DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        return $stmt->fetchAll();
    }
    
    // LEER reserva por ID
    public function readOne($id) {
        $query = "SELECT 
                    r.*,
                    s.nombre as servicio_nombre, 
                    s.precio
                  FROM " . $this->table_name . " r
                  LEFT JOIN servicios s ON r.servicio_id = s.id
                  WHERE r.id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        
        return $stmt->fetch();
    }
    
    // ACTUALIZAR estado de reserva
    public function updateStatus($id, $nuevo_estado) {
        $query = "UPDATE " . $this->table_name . "
                SET estado = :estado, updated_at = NOW()
                WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":estado", $nuevo_estado);
        $stmt->bindParam(":id", $id);
        
        if($stmt->execute()) {
            return array(
                "success" => true,
                "message" => "Estado actualizado exitosamente"
            );
        }
        
        return array(
            "success" => false,
            "error" => $stmt->errorInfo()
        );
    }
    
    // ELIMINAR reserva
    public function delete($id) {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        
        if($stmt->execute()) {
            return array(
                "success" => true,
                "message" => "Reserva eliminada exitosamente"
            );
        }
        
        return array(
            "success" => false,
            "error" => $stmt->errorInfo()
        );
    }
    
    // OBTENER reservas por estado
    public function getByStatus($estado) {
        $query = "SELECT 
                    r.*,
                    s.nombre as servicio_nombre, 
                    s.precio
                  FROM " . $this->table_name . " r
                  LEFT JOIN servicios s ON r.servicio_id = s.id
                  WHERE r.estado = :estado
                  ORDER BY r.fecha_hora DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":estado", $estado);
        $stmt->execute();
        
        return $stmt->fetchAll();
    }
    
    // Generar UUID único
    private function generateUUID() {
        return sprintf('%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
            mt_rand(0, 0xffff), mt_rand(0, 0xffff),
            mt_rand(0, 0xffff),
            mt_rand(0, 0x0fff) | 0x4000,
            mt_rand(0, 0x3fff) | 0x8000,
            mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
        );
    }
}
?>
