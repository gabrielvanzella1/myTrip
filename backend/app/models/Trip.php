<?php
/**
 * Model: Trip
 * Gerencia excursões/viagens criadas pelas agências
 */

class Trip {
    public $id;
    public $agency_id; // Quem criou
    public $title;
    public $description;
    public $destination;
    public $departure_date;
    public $return_date;
    public $price;
    public $max_people;
    public $current_people;
    public $image_url;
    public $status; // 'active', 'cancelled', 'completed'
    public $itinerary; // JSON com dias do roteiro
    public $created_at;
    public $updated_at;

    /**
     * Criar nova viagem
     */
    public function create($data) {
        // Validações
        if (empty($data['title']) || empty($data['destination']) || empty($data['price'])) {
            throw new Exception('Título, destino e preço são obrigatórios');
        }

        // INSERT INTO trips (agency_id, title, description, ...) VALUES (...)
        return $data;
    }

    /**
     * Listar viagens de uma agência
     */
    public function findByAgency($agency_id) {
        // SELECT * FROM trips WHERE agency_id = ?
        return [];
    }

    /**
     * Listar viagens públicas (para clientes)
     */
    public function listPublic($filters = []) {
        // SELECT * FROM trips WHERE status = 'active'
        // + filtros de destino, data, preço
        return [];
    }

    /**
     * Atualizar viagem
     */
    public function update($id, $data) {
        // UPDATE trips SET ... WHERE id = ?
        return true;
    }
}
