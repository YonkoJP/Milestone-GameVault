CREATE DATABASE IF NOT EXISTS gamevault;

USE gamevault;

CREATE TABLE IF NOT EXISTS games (
    game_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    platform VARCHAR(50) NOT NULL,
    genre VARCHAR(50) NOT NULL,
    release_year INT NULL,
    purchase_date DATE NULL,
    user_rating DECIMAL(3,1) NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT chk_user_rating
        CHECK (
            user_rating IS NULL
            OR user_rating BETWEEN 0.0 AND 10.0
        )
);
