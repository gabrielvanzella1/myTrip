<?php
/**
 * Controller: AuthController
 * Gerencia login, registro e autenticação
 */

class AuthController {
    /**
     * Registrar novo usuário
     * POST /api/v1/auth/register
     */
    public function register() {
        $data = json_decode(file_get_contents('php://input'), true);

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            return ['error' => 'Método não permitido'];
        }

        // Validar dados
        if (empty($data['name']) || empty($data['email']) || empty($data['password']) || empty($data['type'])) {
            return ['error' => 'Dados obrigatórios ausentes'];
        }

        $user = new User();
        try {
            $user->create($data);
            return ['message' => 'Usuário criado com sucesso', 'user' => $data];
        } catch (Exception $e) {
            return ['error' => $e->getMessage()];
        }
    }

    /**
     * Login
     * POST /api/v1/auth/login
     */
    public function login() {
        $data = json_decode(file_get_contents('php://input'), true);

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            return ['error' => 'Método não permitido'];
        }

        if (empty($data['email']) || empty($data['password'])) {
            return ['error' => 'Email e senha são obrigatórios'];
        }

        // Buscar usuário
        $user = new User();
        $foundUser = $user->findByEmail($data['email']);

        if (!$foundUser) {
            return ['error' => 'Usuário não encontrado'];
        }

        // Verificar senha
        if (!password_verify($data['password'], $foundUser['password'])) {
            return ['error' => 'Senha incorreta'];
        }

        // Gerar token JWT
        $token = $this->generateJWT($foundUser['id'], $foundUser['email']);

        return [
            'message' => 'Login realizado com sucesso',
            'token' => $token,
            'user' => [
                'id' => $foundUser['id'],
                'name' => $foundUser['name'],
                'email' => $foundUser['email'],
                'type' => $foundUser['type']
            ]
        ];
    }

    /**
     * Gerar JWT Token
     */
    private function generateJWT($userId, $email) {
        $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
        $payload = json_encode([
            'user_id' => $userId,
            'email' => $email,
            'iat' => time(),
            'exp' => time() + JWT_EXPIRY
        ]);

        $header = rtrim(strtr(base64_encode($header), '+/', '-_'), '=');
        $payload = rtrim(strtr(base64_encode($payload), '+/', '-_'), '=');
        
        $signature = hash_hmac('sha256', "$header.$payload", JWT_SECRET, true);
        $signature = rtrim(strtr(base64_encode($signature), '+/', '-_'), '=');

        return "$header.$payload.$signature";
    }
}
