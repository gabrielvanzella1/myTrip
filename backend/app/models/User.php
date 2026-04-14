<?php
/**
 * Model: User
 * Gerencia usuários (clientes e agências)
 */

class User {
    public $id;
    public $name;
    public $email;
    public $password;
    public $type; // 'client' ou 'agency'
    public $phone;
    public $avatar;
    public $bio;
    public $created_at;
    public $updated_at;

    /**
     * Criar novo usuário
     */
    public function create($data) {
        // Hash da senha
        $data['password'] = password_hash($data['password'], PASSWORD_BCRYPT);
        
        // Validações básicas
        if (empty($data['name']) || empty($data['email']) || empty($data['password'])) {
            throw new Exception('Nome, email e senha são obrigatórios');
        }

        // Aqui entra a lógica de BD
        // INSERT INTO users (name, email, password, type, created_at) VALUES (...)
        
        return $data;
    }

    /**
     * Buscar por email
     */
    public function findByEmail($email) {
        // SELECT * FROM users WHERE email = ?
        return null;
    }

    /**
     * Atualizar perfil
     */
    public function update($id, $data) {
        // UPDATE users SET ... WHERE id = ?
        return true;
    }
}
