<?php
class Servicio {
    private $conn;
    private $table_name = "servicios";
    
    public $id;
    public $nombre;
    public $descripcion;
    public $precio;
    public $creado_por;
    public $activo;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    // CREAR nuevo servicio
    public function create($data) {
        $query = "INSERT INTO " . $this->table_name . "
                SET
                    nombre = :nombre,
                    descripcion = :descripcion,
                    precio = :precio,
                    creado_por = :creado_por,
                    activo = true,
                    created_at = NOW()";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(":nombre", $data->nombre);
        $stmt->bindParam(":descripcion", $data->descripcion);
        $stmt->bindParam(":precio", $data->precio);
        $stmt->bindParam(":creado_por", $data->creado_por);
        
        if($stmt->execute()) {
            return array(
                "success" => true, 
                "id" => $this->conn->lastInsertId(),
                "message" => "Servicio creado exitosamente"
            );
        }
        
        return array(
            "success" => false, 
            "error" => $stmt->errorInfo()
        );
    }
    
    // LEER todos los servicios
    public function read() {
        $query = "SELECT * FROM " . $this->table_name . " WHERE activo = true ORDER BY nombre";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        
        return $stmt->fetchAll();
    }
    
    // LEER servicio por ID
    public function readOne($id) {
        $query = "SELECT * FROM " . $this->table_name . " WHERE id = :id AND activo = true";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        
        return $stmt->fetch();
    }
    
    // ACTUALIZAR servicio
    public function update($id, $data) {
        $query = "UPDATE " . $this->table_name . "
                SET
                    nombre = :nombre,
                    descripcion = :descripcion,
                    precio = :precio,
                    updated_at = NOW()
                WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":nombre", $data->nombre);
        $stmt->bindParam(":descripcion", $data->descripcion);
        $stmt->bindParam(":precio", $data->precio);
        $stmt->bindParam(":id", $id);
        
        if($stmt->execute()) {
            return array(
                "success" => true,
                "message" => "Servicio actualizado exitosamente"
            );
        }
        
        return array(
            "success" => false,
            "error" => $stmt->errorInfo()
        );
    }
    
    // ELIMINAR servicio (soft delete)
    public function delete($id) {
        $query = "UPDATE " . $this->table_name . " SET activo = false, updated_at = NOW() WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        
        if($stmt->execute()) {
            return array(
                "success" => true,
                "message" => "Servicio eliminado exitosamente"
            );
        }
        
        return array(
            "success" => false,
            "error" => $stmt->errorInfo()
        );
    }
}
?>
