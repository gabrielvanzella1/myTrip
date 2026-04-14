-- MyTrip Database Schema
-- =====================

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS mytrip CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mytrip;

-- ==========================================
-- TABLE: users (Clientes e Agências)
-- ==========================================
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    type ENUM('client', 'agency', 'admin') DEFAULT 'client',
    phone VARCHAR(20),
    avatar VARCHAR(500),
    bio TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    company_name VARCHAR(255),
    company_website VARCHAR(500),
    instagram_handle VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_type (type),
    INDEX idx_created_at (created_at)
);

-- ==========================================
-- TABLE: trips (Viagens/Excursões)
-- ==========================================
CREATE TABLE trips (
    id INT PRIMARY KEY AUTO_INCREMENT,
    agency_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    description TEXT NOT NULL,
    destination VARCHAR(255) NOT NULL,
    departure_date DATE NOT NULL,
    return_date DATE NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    max_people INT NOT NULL DEFAULT 1,
    current_people INT DEFAULT 0,
    image_url VARCHAR(500),
    images JSON,
    status ENUM('active', 'cancelled', 'completed', 'draft') DEFAULT 'active',
    itinerary JSON,
    highlights JSON,
    includes JSON,
    not_includes JSON,
    difficulty_level ENUM('easy', 'moderate', 'hard') DEFAULT 'moderate',
    views INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (agency_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_agency_id (agency_id),
    INDEX idx_destination (destination),
    INDEX idx_status (status),
    INDEX idx_departure_date (departure_date),
    FULLTEXT INDEX ft_title_description (title, description)
);

-- ==========================================
-- TABLE: bookings (Reservas)
-- ==========================================
CREATE TABLE bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    trip_id INT NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
    quantity INT NOT NULL DEFAULT 1,
    total_price DECIMAL(10, 2) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_trip_id (trip_id),
    INDEX idx_status (status)
);

-- ==========================================
-- TABLE: payments (Pagamentos)
-- ==========================================
CREATE TABLE payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id INT UNIQUE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    payment_method VARCHAR(100),
    gateway_transaction_id VARCHAR(255),
    gateway_response JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    INDEX idx_status (status)
);

-- ==========================================
-- TABLE: reviews (Avaliações)
-- ==========================================
CREATE TABLE reviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT NOT NULL,
    user_id INT NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    helpful_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_trip_id (trip_id),
    INDEX idx_rating (rating),
    UNIQUE KEY unique_review (trip_id, user_id)
);

-- ==========================================
-- TABLE: favorites (Favoritos)
-- ==========================================
CREATE TABLE favorites (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    trip_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    UNIQUE KEY unique_favorite (user_id, trip_id)
);

-- ==========================================
-- Inserir dados teste (DESENVOLVIMENTO)
-- ==========================================

-- Agência de teste
INSERT INTO users (name, email, password, type, phone, company_name, instagram_handle) VALUES
('AgenTravel', 'agencia@test.com', '$2y$10$9OzpJmX7nWQZ9mR5kL2Q.eXqZuXq.8N5pY6zV3hT5sD9bC8kL0Rqu', 'agency', '(11) 98765-4321', 'AgenTravel - Viagens', '@agen_travel');

-- Usuário cliente
INSERT INTO users (name, email, password, type, phone) VALUES
('João Silva', 'cliente@test.com', '$2y$10$9OzpJmX7nWQZ9mR5kL2Q.eXqZuXq.8N5pY6zV3hT5sD9bC8kL0Rqu', 'client', '(11) 99999-8888');

-- Viagens de teste
INSERT INTO trips (agency_id, title, slug, description, destination, departure_date, return_date, price, max_people, image_url, status, highlights, includes) VALUES
(1, 'Fim de Semana em Florianópolis', 'fds-floripa', 
'Aproveite 3 dias incríveis em uma das praias mais lindas do Brasil. Inclui hospedagem de luxo, tour pela ilha e noites inesquecíveis.', 
'Florianópolis, SC', '2026-05-10', '2026-05-13', 1500.00, 20, 
'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 
'active',
'["Praias de água cristalina", "Culinária de frutos do mar", "Vida noturna vibrante"]',
'["Hospedagem 3 noites", "Café da manhã", "Tour guiado", "Transporte"]');

INSERT INTO trips (agency_id, title, slug, description, destination, departure_date, return_date, price, max_people, image_url, status, highlights, includes) VALUES
(1, 'Aventura na Serra da Mantiqueira', 'aventura-mantiqueira', 
'Trilhas desafiadoras, paisagens de tirar o fôlego e noites acomodando em chalés rústicos. Ideal para quem busca adrenalina.', 
'Mantiqueira, MG', '2026-06-01', '2026-06-04', 2200.00, 15,
'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
'active',
'["Trilhas desafiadoras", "Paisagens montanhosas", "Acampamento na natureza"]',
'["Guia experiente", "Equipamento completo", "Refeições", "Transporte"]');
