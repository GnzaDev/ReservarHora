<?php
// Incluir configuración CORS
include_once __DIR__ . '/../config/cors.php';

// Incluir archivos necesarios
include_once __DIR__ . '/../config/database.php';
include_once __DIR__ . '/../models/Reserva.php';

// Crear conexión a la base de datos
$database = new Database();
$db = $database->getConnection();

// Crear instancia del modelo
$reserva = new Reserva($db);

// Obtener el método HTTP
$method = $_SERVER['REQUEST_METHOD'];

// Manejar diferentes métodos HTTP
switch($method) {
    case 'GET':
        // Obtener reservas
        if(isset($_GET['id'])) {
            // Obtener una reserva específica
            $result = $reserva->readOne($_GET['id']);
            if($result) {
                http_response_code(200);
                echo json_encode($result);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Reserva no encontrada"));
            }
        } elseif(isset($_GET['estado'])) {
            // Obtener reservas por estado
            $result = $reserva->getByStatus($_GET['estado']);
            http_response_code(200);
            echo json_encode($result);
        } else {
            // Obtener todas las reservas
            $result = $reserva->read();
            http_response_code(200);
            echo json_encode($result);
        }
        break;
        
    case 'POST':
        // Crear nueva reserva
        $data = json_decode(file_get_contents("php://input"));
        
        // Validar datos requeridos
        if(!$data->servicio_id || !$data->fecha_hora || !$data->rut || 
           !$data->nombre_cliente || !$data->correo_cliente || !$data->telefono_cliente) {
            http_response_code(400);
            echo json_encode(array("message" => "Datos incompletos"));
            break;
        }
        
        $result = $reserva->create($data);
        
        if($result['success']) {
            http_response_code(201);
            echo json_encode($result);
        } else {
            http_response_code(500);
            echo json_encode($result);
        }
        break;
        
    case 'PUT':
        // Actualizar reserva
        $data = json_decode(file_get_contents("php://input"));
        
        if(!$data->id || !$data->estado) {
            http_response_code(400);
            echo json_encode(array("message" => "ID y estado son requeridos"));
            break;
        }
        
        $result = $reserva->updateStatus($data->id, $data->estado);
        
        if($result['success']) {
            http_response_code(200);
            echo json_encode($result);
        } else {
            http_response_code(500);
            echo json_encode($result);
        }
        break;
        
    case 'DELETE':
        // Eliminar reserva
        if(!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(array("message" => "ID es requerido"));
            break;
        }
        
        $result = $reserva->delete($_GET['id']);
        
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
