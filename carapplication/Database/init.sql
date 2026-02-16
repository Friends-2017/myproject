
USE carapp;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);

CREATE TABLE cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    brand VARCHAR(100),
    price INT,
    image VARCHAR(255)
);

CREATE TABLE cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    car_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (car_id) REFERENCES cars(id)
);

-- Insert sample cars
INSERT INTO cars (name, brand, price, image) VALUES
('Polo', 'Volkswagen', 800000, 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Volkswagen_Polo.jpg'),
('Swift', 'Maruti', 600000, 'https://upload.wikimedia.org/wikipedia/commons/1/1e/2018_Suzuki_Swift_SZ5_Boosterjet_SHVS_1.0.jpg'),
('WagonR', 'Maruti', 550000, 'https://upload.wikimedia.org/wikipedia/commons/6/6a/2019_Suzuki_Wagon_R_Hybrid_SZ5_1.2.jpg');

