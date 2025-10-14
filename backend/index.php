<?php
// Definir la ruta base del proyecto
define('BASE_PATH', __DIR__);

// Incluir archivos usando rutas absolutas
include_once BASE_PATH . '/config/cors.php';
include_once BASE_PATH . '/config/database.php';

// Configurar zona horaria
date_default_timezone_set('America/Santiago');

// Obtener la ruta de la URL
$request_uri = $_SERVER['REQUEST_URI'];
$path = parse_url($request_uri, PHP_URL_PATH);

// Remover la base path si existe (no necesario cuando ejecutamos desde la carpeta backend)
// $base_path = '/backend';
// if (strpos($path, $base_path) === 0) {
//     $path = substr($path, strlen($base_path));
// }

// Debug: mostrar la ruta
error_log("Requested path: " . $path);
echo "<!-- Debug: Path = " . $path . " -->";

// Routing simple
switch($path) {
    case '/':
    case '':
        echo json_encode(array(
            "message" => "Backend Bookly API",
            "version" => "1.0.0",
            "status" => "running",
            "endpoints" => array(
                "reservas" => "/api/reservas",
                "servicios" => "/api/servicios",
                "disponibilidad" => "/api/disponibilidad"
            )
        ));
        break;
        
    case '/api/servicios':
        include BASE_PATH . '/api/servicios.php';
        break;
        
    case '/api/reservas':
        include BASE_PATH . '/api/reservas.php';
        break;
        
    case '/api/disponibilidad':
        include BASE_PATH . '/api/disponibilidad.php';
        break;
        
    default:
        http_response_code(404);
        echo json_encode(array(
            "message" => "Not Found",
            "path" => $path,
            "available_endpoints" => array(
                "/",
                "/api/servicios",
                "/api/reservas",
                "/api/disponibilidad"
            )
        ));
        break;
}
?>