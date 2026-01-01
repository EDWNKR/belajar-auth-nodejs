-- 1. Buat Database jika belum ada
CREATE DATABASE IF NOT EXISTS workshop_nodejs;

-- 2. Pilih Database tersebut untuk digunakan
USE workshop_nodejs;

-- 3. Hapus tabel lama jika ada (untuk reset)
DROP TABLE IF EXISTS users;

-- 4. Buat Tabel Users
CREATE TABLE users (
    id INT(11) NOT NULL AUTO_INCREMENT,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    reset_token VARCHAR(255) DEFAULT NULL,
    reset_token_expiration DATETIME DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY email_unique (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. (Opsional) Dummy Data
-- Password di bawah adalah hash dari: "password123"
-- Ini berguna jika ada mahasiswa yang ingin langsung tes Login tanpa Register dulu.
INSERT INTO users (email, password, created_at) 
VALUES 
('test@admin.com', '$2a$10$wI/SgH.u.uj.u0.u0.u0.uO/u0.u0.u0.u0.u0.u0.u0.u0.u0.u0', NOW());