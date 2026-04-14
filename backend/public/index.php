<?php
/**
 * Ponto de entrada da API
 */

// CORS
header('Access-Control-Allow-Origin: ' . getenv('FRONTEND_URL'));
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Carregar configurações
require_once __DIR__ . '/app/config/Database.php';

// Autoloader simples
spl_autoload_register(function ($class) {
    $path = __DIR__ . '/app/' . str_replace('\\', '/', $class) . '.php';
    if (file_exists($path)) {
        require $path;
    }
});

// Rota básica
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Remove o prefixo /api/v1 da URL
$basePath = '/api/v1';
$route = str_replace($basePath, '', $path);

// Resposta JSON padrão
function jsonResponse($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

// Rota de teste
if ($route === '/' && $method === 'GET') {
    jsonResponse(['message' => 'API MyTrip v1.0 - Bem-vindo!', 'status' => 'online']);
}

// Rota não encontrada
jsonResponse(['error' => 'Rota não encontrada'], 404);
