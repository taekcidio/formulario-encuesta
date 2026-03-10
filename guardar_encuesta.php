<?php
// Configurar cabeceras para permitir CORS si es necesario (opcional para mismo dominio)
header('Content-Type: application/json');

// Ruta al "simulador de base de datos"
$file_path = __DIR__ . '/assets/data/base_datos.txt';

// Verificar que la petición sea POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Recibir los datos en formato JSON desde la petición fetch
    $json_data = file_get_contents('php://input');
    $data = json_decode($json_data, true);

    if ($data) {
        // Formatear la fecha actual
        $date = date('Y-m-d H:i:s');
        
        // Crear el bloque de texto con las respuestas de este usuario
        $txt_content = "\n\n=== NUEVA RESPUESTA ===\n";
        $txt_content .= "Fecha: " . $date . "\n\n";
        
        // Iterar sobre las respuestas enviadas
        foreach ($data['respuestas'] as $respuesta) {
            $txt_content .= $respuesta['pregunta'] . "\n";
            $txt_content .= "Respuesta: " . $respuesta['valor'] . "\n\n";
        }
        
        $txt_content .= "========================\n";

        // Intentar escribir en el archivo de texto (modo append 'a' para no sobreescribir)
        if (file_put_contents($file_path, $txt_content, FILE_APPEND | LOCK_EX) !== false) {
            echo json_encode([
                'status' => 'success',
                'message' => 'Tus respuestas han sido guardadas correctamente en la base de datos.'
            ]);
        } else {
            http_response_code(500);
            echo json_encode([
                'status' => 'error',
                'message' => 'Error al intentar guardar en el archivo de texto. Verifica los permisos de escritura del servidor.'
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode([
            'status' => 'error',
            'message' => 'No se recibieron datos válidos.'
        ]);
    }
} else {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Método no permitido. Utiliza POST.'
    ]);
}
?>
