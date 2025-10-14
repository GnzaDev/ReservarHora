<?php
// Incluir configuración CORS
include_once __DIR__ . '/../config/cors.php';

// Incluir archivos necesarios
include_once __DIR__ . '/../config/database.php';

// Crear conexión a la base de datos
$database = new Database();
$db = $database->getConnection();

// Obtener el método HTTP
$method = $_SERVER['REQUEST_METHOD'];

// Manejar diferentes métodos HTTP
switch($method) {
    case 'POST':
        // Autenticación
        $data = json_decode(file_get_contents("php://input"));
        
        if(!$data->email || !$data->password) {
            http_response_code(400);
            echo json_encode(array("message" => "Email y contraseña son requeridos"));
            break;
        }
        
        try {
            // Buscar profesional por email
            $query = "SELECT id, nombre, correo FROM profesional WHERE correo = ?";
            $stmt = $db->prepare($query);
            $stmt->bindParam(1, $data->email);
            $stmt->execute();
            
            if($stmt->rowCount() > 0) {
                $profesional = $stmt->fetch(PDO::FETCH_ASSOC);
                
                // Para este ejemplo, usamos una contraseña simple
                // En producción, deberías usar password_hash() y password_verify()
                $validPasswords = [
                    'profesional@demo.cl' => '123456',
                    'admin@demo.cl' => 'admin123'
                ];
                
                if(isset($validPasswords[$data->email]) && $validPasswords[$data->email] === $data->password) {
                    // Generar token simple (en producción usar JWT)
                    $token = base64_encode($profesional['id'] . ':' . $profesional['correo'] . ':' . time());
                    
                    http_response_code(200);
                    echo json_encode(array(
                        "success" => true,
                        "message" => "Autenticación exitosa",
                        "token" => $token,
                        "user" => $profesional
                    ));
                } else {
                    http_response_code(401);
                    echo json_encode(array("message" => "Credenciales inválidas"));
                }
            } else {
                http_response_code(401);
                echo json_encode(array("message" => "Usuario no encontrado"));
            }
        } catch(PDOException $e) {
            http_response_code(500);
            echo json_encode(array("message" => "Error del servidor: " . $e->getMessage()));
        }
        break;
        
    case 'GET':
        // Verificar token
        $headers = getallheaders();
        $token = null;
        
        if(isset($headers['Authorization'])) {
            $token = str_replace('Bearer ', '', $headers['Authorization']);
        }
        
        if(!$token) {
            http_response_code(401);
            echo json_encode(array("message" => "Token no proporcionado"));
            break;
        }
        
        try {
            // Decodificar token simple
            $decoded = base64_decode($token);
            $parts = explode(':', $decoded);
            
            if(count($parts) >= 2) {
                $user_id = $parts[0];
                $email = $parts[1];
                
                // Verificar que el usuario existe
                $query = "SELECT id, nombre, correo FROM profesional WHERE id = ? AND correo = ?";
                $stmt = $db->prepare($query);
                $stmt->bindParam(1, $user_id);
                $stmt->bindParam(2, $email);
                $stmt->execute();
                
                if($stmt->rowCount() > 0) {
                    $profesional = $stmt->fetch(PDO::FETCH_ASSOC);
                    http_response_code(200);
                    echo json_encode(array(
                        "success" => true,
                        "user" => $profesional
                    ));
                } else {
                    http_response_code(401);
                    echo json_encode(array("message" => "Token inválido"));
                }
            } else {
                http_response_code(401);
                echo json_encode(array("message" => "Token inválido"));
            }
        } catch(Exception $e) {
            http_response_code(401);
            echo json_encode(array("message" => "Token inválido"));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Método no permitido"));
        break;
}
?>
