<?php
/**
 * Configuração Global do Projeto
 */

// Informações do banco de dados
define('DB_HOST', $_ENV['DB_HOST'] ?? 'localhost');
define('DB_USER', $_ENV['DB_USER'] ?? 'root');
define('DB_PASS', $_ENV['DB_PASS'] ?? '');
define('DB_NAME', $_ENV['DB_NAME'] ?? 'mytrip');

// URLs
define('BASE_URL', $_ENV['BASE_URL'] ?? 'http://localhost:8000');
define('FRONTEND_URL', $_ENV['FRONTEND_URL'] ?? 'http://localhost:3000');

// API
define('API_VERSION', '1.0');
define('API_KEY_SECRET', $_ENV['API_KEY_SECRET'] ?? 'your-secret-key');

// JWT
define('JWT_SECRET', $_ENV['JWT_SECRET'] ?? 'your-jwt-secret-key');
define('JWT_EXPIRY', 86400); // 24 horas

// Ambiente
define('ENVIRONMENT', $_ENV['ENVIRONMENT'] ?? 'development');
define('DEBUG', ENVIRONMENT === 'development');

// Permissões de upload
define('UPLOAD_DIR', __DIR__ . '/../public/uploads/');
define('MAX_UPLOAD_SIZE', 5 * 1024 * 1024); // 5MB

// Tipos de usuário
define('USER_TYPE_CLIENT', 'client');
define('USER_TYPE_AGENCY', 'agency');
define('USER_TYPE_ADMIN', 'admin');
