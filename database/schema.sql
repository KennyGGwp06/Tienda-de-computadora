CREATE DATABASE IF NOT EXISTS tienda_pc CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tienda_pc;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol ENUM('cliente', 'admin') DEFAULT 'cliente',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  slug VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10, 2) NOT NULL,
  stock INT DEFAULT 0,
  categoria_id INT,
  imagen_url VARCHAR(500) DEFAULT '',
  activo TINYINT(1) DEFAULT 1,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS carrito_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL DEFAULT 1,
  precio_unitario DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
  UNIQUE KEY unique_carrito (usuario_id, producto_id)
);

CREATE TABLE IF NOT EXISTS pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  estado ENUM('pendiente', 'procesando', 'enviado', 'entregado') DEFAULT 'pendiente',
  direccion TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

INSERT INTO categorias (nombre, slug) VALUES
  ('Laptops', 'laptops'),
  ('Componentes', 'componentes'),
  ('Periféricos', 'perifericos'),
  ('Monitores', 'monitores')
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id, imagen_url, activo) VALUES
  ('Laptop HP 15"', 'Intel Core i5, 8GB RAM, 512GB SSD', 2499.00, 12, 1, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', 1),
  ('Laptop Lenovo IdeaPad', 'Ryzen 5, 16GB RAM, 256GB SSD', 2899.00, 8, 1, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400', 1),
  ('Teclado mecánico RGB', 'Switches red, layout español', 189.90, 25, 3, 'https://images.unsplash.com/photo-1511467687858-23d96cd43e47?w=400', 1),
  ('Mouse inalámbrico', 'Sensor 16000 DPI, ergonómico', 79.90, 40, 3, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', 1),
  ('Monitor 24" Full HD', 'IPS, 75Hz, HDMI', 599.00, 15, 4, 'https://images.unsplash.com/photo-1527443224759-9fb9a412d352?w=400', 1),
  ('SSD 1TB NVMe', 'Lectura 3500 MB/s', 349.00, 30, 2, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400', 1),
  ('RAM 16GB DDR4', '3200MHz, kit dual channel', 229.00, 20, 2, 'https://images.unsplash.com/photo-1562976540-150ebf4e1a42?w=400', 1),
  ('Webcam HD 1080p', 'Micrófono integrado, enfoque automático', 129.00, 18, 3, 'https://images.unsplash.com/photo-1587826080694-fc7729b4adfc?w=400', 1);

-- Admin: email admin@tiendapc.com / password: admin123
-- Generar hash con bcrypt en Node o usar este insert tras crear usuario desde registro
