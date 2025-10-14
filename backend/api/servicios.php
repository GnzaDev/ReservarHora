<?php
// Incluir configuración CORS
include_once __DIR__ . '/../config/cors.php';

// Incluir archivos necesarios
include_once __DIR__ . '/../config/database.php';
include_once __DIR__ . '/../models/Servicio.php';

// Crear conexión a la base de datos
$database = new Database();
$db = $database->getConnection();

// Crear instancia del modelo
$servicio = new Servicio($db);

// Obtener el método HTTP
$method = $_SERVER['REQUEST_METHOD'];

// Manejar diferentes métodos HTTP
switch($method) {
    case 'GET':
        // Obtener servicios
        if(isset($_GET['id'])) {
            // Obtener un servicio específico
            $result = $servicio->readOne($_GET['id']);
            if($result) {
                http_response_code(200);
                echo json_encode($result);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Servicio no encontrado"));
            }
        } else {
            // Obtener todos los servicios
            $result = $servicio->read();
            http_response_code(200);
            echo json_encode($result);
        }
        break;
        
    case 'POST':
        // Crear nuevo servicio
        $data = json_decode(file_get_contents("php://input"));
        
        // Validar datos requeridos
        if(!$data->nombre || !$data->precio) {
            http_response_code(400);
            echo json_encode(array("message" => "Nombre y precio son requeridos"));
            break;
        }
        
        // Establecer valores por defecto
        if(!isset($data->descripcion)) $data->descripcion = '';
        if(!isset($data->creado_por)) $data->creado_por = 1; // ID del profesional por defecto
        
        $result = $servicio->create($data);
        
        if($result['success']) {
            http_response_code(201);
            echo json_encode($result);
        } else {
            http_response_code(500);
            echo json_encode($result);
        }
        break;
        
    case 'PUT':
        // Actualizar servicio
        $data = json_decode(file_get_contents("php://input"));
        
        if(!$data->id || !$data->nombre || !$data->precio) {
            http_response_code(400);
            echo json_encode(array("message" => "ID, nombre y precio son requeridos"));
            break;
        }
        
        if(!isset($data->descripcion)) $data->descripcion = '';
        
        $result = $servicio->update($data->id, $data);
        
        if($result['success']) {
            http_response_code(200);
            echo json_encode($result);
        } else {
            http_response_code(500);
            echo json_encode($result);
        }
        break;
        
    case 'DELETE':
        // Eliminar servicio
        if(!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(array("message" => "ID es requerido"));
            break;
        }
        
        $result = $servicio->delete($_GET['id']);
        
        if($result['success']) {
            http_response_code(200);
            echo json_encode($result);
        } else {
            http_response_code(500);
            echo json_encode($result);
        }
        break;
        
    default:
        // Método no permitido
        http_response_code(405);
        echo json_encode(array("message" => "Método no permitido"));
        break;
}
?>
