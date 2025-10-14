<?php
include_once __DIR__ . '/../config/cors.php';
include_once __DIR__ . '/../config/database.php';
include_once __DIR__ . '/../models/Disponibilidad.php';

// Configuración de fallback - SIEMPRE DISPONIBLE
$configuracion_fallback = array(
    'horarios' => array("09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"),
    'dias_disponibles' => array(1, 2, 3, 4, 5), // Lunes a Viernes
    'horario_inicio' => '09:00',
    'horario_fin' => '17:00'
);

$database = new Database();
$db = $database->getConnection();
$disponibilidad = new Disponibilidad($db);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        try {
            if (isset($_GET['fecha'])) {
                $fecha = $_GET['fecha'];
                error_log("API Disponibilidad - Procesando fecha: " . $fecha);
                
                // Intentar obtener horarios de la base de datos
                $horarios = $disponibilidad->getHorariosDisponibles($fecha);
                
                // Si no hay horarios o hay error, usar configuración de fallback
                if (empty($horarios)) {
                    error_log("Usando configuración de fallback para fecha: " . $fecha);
                    $horarios = $configuracion_fallback['horarios'];
                }
                
                error_log("Horarios devueltos: " . count($horarios));
                echo json_encode($horarios);
                
            } else {
                // Sin fecha, devolver configuración general
                error_log("API Disponibilidad - Sin fecha, devolviendo configuración general");
                echo json_encode(array(
                    'horarios_disponibles' => $configuracion_fallback['horarios'],
                    'dias_disponibles' => $configuracion_fallback['dias_disponibles'],
                    'horario_inicio' => $configuracion_fallback['horario_inicio'],
                    'horario_fin' => $configuracion_fallback['horario_fin'],
                    'total_horarios' => count($configuracion_fallback['horarios'])
                ));
            }
        } catch(Exception $e) {
            error_log("Error en API disponibilidad: " . $e->getMessage());
            error_log("Stack trace: " . $e->getTraceAsString());
            // En caso de error, devolver configuración de fallback
            error_log("Devolviendo configuración de fallback debido a error");
            echo json_encode($configuracion_fallback['horarios']);
        }
        break;
        
    case 'POST':
        try {
            $data = json_decode(file_get_contents("php://input"));
            $result = $disponibilidad->create($data);
            echo json_encode($result);
        } catch(Exception $e) {
            http_response_code(500);
            echo json_encode(array("error" => "Error interno del servidor"));
        }
        break;
        
    case 'PUT':
        try {
            $data = json_decode(file_get_contents("php://input"));
            $id = isset($_GET['id']) ? $_GET['id'] : null;
            if ($id) {
                $result = $disponibilidad->update($id, $data);
                echo json_encode($result);
            } else {
                http_response_code(400);
                echo json_encode(array("error" => "ID requerido"));
            }
        } catch(Exception $e) {
            http_response_code(500);
            echo json_encode(array("error" => "Error interno del servidor"));
        }
        break;
        
    case 'DELETE':
        try {
            $id = isset($_GET['id']) ? $_GET['id'] : null;
            if ($id) {
                $result = $disponibilidad->delete($id);
                echo json_encode($result);
            } else {
                http_response_code(400);
                echo json_encode(array("error" => "ID requerido"));
            }
        } catch(Exception $e) {
            http_response_code(500);
            echo json_encode(array("error" => "Error interno del servidor"));
        }
        break;
        
    case 'OPTIONS':
        http_response_code(200);
        exit();
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method Not Allowed."));
        break;
}
?>