-- Gojjo Market E-commerce Database
-- Database: gojjo_market
-- Run this script in phpMyAdmin to create the complete database structure

-- Create database
CREATE DATABASE IF NOT EXISTS `gojjo_market` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `gojjo_market`;

-- --------------------------------------------------------

-- Table structure for table `products`
CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `name_am` varchar(255) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `image` varchar(500) DEFAULT NULL,
  `category` enum('blankets','carpets','home-gadgets') NOT NULL,
  `colors` text NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 0,
  `is_featured` tinyint(1) DEFAULT 0,
  `is_new_arrival` tinyint(1) DEFAULT 0,
  `is_best_seller` tinyint(1) DEFAULT 0,
  `description` text NOT NULL,
  `description_am` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `category` (`category`),
  KEY `is_featured` (`is_featured`),
  KEY `is_new_arrival` (`is_new_arrival`),
  KEY `is_best_seller` (`is_best_seller`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `orders`
CREATE TABLE `orders` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `order_number` varchar(50) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_address` text NOT NULL,
  `customer_phone` varchar(20) NOT NULL,
  `customer_notes` text DEFAULT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `order_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `status` enum('pending','processing','completed','cancelled') DEFAULT 'pending',
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_number` (`order_number`),
  KEY `order_date` (`order_date`),
  KEY `status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `order_items`
CREATE TABLE `order_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `product_name_am` varchar(255) NOT NULL,
  `product_price` decimal(10,2) NOT NULL,
  `product_image` varchar(500) DEFAULT NULL,
  `selected_color` varchar(50) NOT NULL,
  `quantity` int(11) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `order_id` (`order_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `admin_users`
CREATE TABLE `admin_users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_login` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Insert sample data

-- Insert sample products
INSERT INTO `products` (`name`, `name_am`, `price`, `image`, `category`, `colors`, `quantity`, `is_featured`, `is_new_arrival`, `is_best_seller`, `description`, `description_am`) VALUES
('Premium Wool Blanket', 'የወርቅ ሱሪ ብርድ', 89.99, 'https://images.pexels.com/photos/1099816/pexels-photo-1099816.jpeg', 'blankets', 'Red,Blue,Green,Gray', 25, 1, 0, 1, 'Luxurious wool blanket perfect for cold nights', 'ለቀዝቃዛ ምሽቶች ተስማሚ የሆነ የቅንጦት ሱሪ ብርድ'),
('Persian Style Carpet', 'የፋርስ ዘይቤ ምንጣፍ', 299.99, 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg', 'carpets', 'Burgundy,Navy,Gold', 15, 1, 1, 0, 'Beautiful Persian-style carpet with intricate patterns', 'ውስብስብ ዲዛይኖች ያሉት ውብ የፋርስ ዘይቤ ምንጣፍ'),
('Smart LED Light Strip', 'ብልህ LED ብርሃን ሪባን', 45.99, 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg', 'home-gadgets', 'RGB,White,Warm White', 50, 0, 1, 1, 'Smart LED strip with app control and multiple colors', 'በመተግበሪያ የሚቆጣጠር እና ብዙ ቀለሞች ያሉት ብልህ LED ሪባን'),
('Cotton Throw Blanket', 'የጥጥ ጥላ ብርድ', 34.99, 'https://images.pexels.com/photos/1061640/pexels-photo-1061640.jpeg', 'blankets', 'Beige,White,Light Blue', 30, 0, 0, 1, 'Soft cotton throw perfect for living rooms', 'ለመኖሪያ ቤቶች ተስማሚ የሆነ ለስላሳ የጥጥ ጥላ'),
('Modern Area Rug', 'ዘመናዊ የአካባቢ ምንጣፍ', 129.99, 'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg', 'carpets', 'Gray,Black,Cream', 20, 0, 1, 0, 'Contemporary geometric pattern area rug', 'ዘመናዊ ጂዮሜትሪክ ስርዓተ-ጥለት ያለው የአካባቢ ምንጣፍ'),
('Wireless Phone Charger', 'ገመድ-አልባ ስልክ መሞከቻ', 29.99, 'https://images.pexels.com/photos/4526095/pexels-photo-4526095.jpeg', 'home-gadgets', 'Black,White,Silver', 40, 0, 0, 1, 'Fast wireless charging pad for smartphones', 'ለስልኮች ፈጣን ገመድ-አልባ መሞከቻ ፓድ');

-- Insert default admin user (password: gojjo2025)
INSERT INTO `admin_users` (`username`, `password`, `email`) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin@gojjomarket.com');

-- --------------------------------------------------------

-- Create uploads directory structure (Note: This needs to be created manually in your file system)
-- Create folder: uploads/products/
-- Set permissions: 755 for folders, 644 for files

-- --------------------------------------------------------

-- Indexes for better performance
CREATE INDEX idx_products_category_featured ON products(category, is_featured);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_orders_date_status ON orders(order_date, status);
CREATE INDEX idx_order_items_order_product ON order_items(order_id, product_id);

-- --------------------------------------------------------

-- Views for easier data retrieval

-- View for order summary
CREATE VIEW `order_summary` AS
SELECT 
    o.id,
    o.order_number,
    o.customer_name,
    o.customer_phone,
    o.total_amount,
    o.order_date,
    o.status,
    COUNT(oi.id) as total_items,
    GROUP_CONCAT(CONCAT(oi.product_name, ' (', oi.selected_color, ') x', oi.quantity) SEPARATOR ', ') as items_summary
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id
ORDER BY o.order_date DESC;

-- View for product inventory
CREATE VIEW `product_inventory` AS
SELECT 
    id,
    name,
    name_am,
    category,
    price,
    quantity,
    CASE 
        WHEN quantity = 0 THEN 'Out of Stock'
        WHEN quantity < 10 THEN 'Low Stock'
        ELSE 'In Stock'
    END as stock_status,
    is_featured,
    is_new_arrival,
    is_best_seller
FROM products
ORDER BY quantity ASC;

-- --------------------------------------------------------

-- Stored procedures for common operations

DELIMITER //

-- Procedure to add a new order
CREATE PROCEDURE `AddOrder`(
    IN p_customer_name VARCHAR(255),
    IN p_customer_address TEXT,
    IN p_customer_phone VARCHAR(20),
    IN p_customer_notes TEXT,
    IN p_total_amount DECIMAL(10,2),
    OUT p_order_id INT
)
BEGIN
    DECLARE order_num VARCHAR(50);
    
    -- Generate order number
    SET order_num = CONCAT('GJO', DATE_FORMAT(NOW(), '%Y%m%d'), LPAD(FLOOR(RAND() * 10000), 4, '0'));
    
    -- Insert order
    INSERT INTO orders (order_number, customer_name, customer_address, customer_phone, customer_notes, total_amount)
    VALUES (order_num, p_customer_name, p_customer_address, p_customer_phone, p_customer_notes, p_total_amount);
    
    SET p_order_id = LAST_INSERT_ID();
END //

-- Procedure to add order items
CREATE PROCEDURE `AddOrderItem`(
    IN p_order_id INT,
    IN p_product_id INT,
    IN p_selected_color VARCHAR(50),
    IN p_quantity INT
)
BEGIN
    DECLARE p_name VARCHAR(255);
    DECLARE p_name_am VARCHAR(255);
    DECLARE p_price DECIMAL(10,2);
    DECLARE p_image VARCHAR(500);
    DECLARE p_subtotal DECIMAL(10,2);
    
    -- Get product details
    SELECT name, name_am, price, image INTO p_name, p_name_am, p_price, p_image
    FROM products WHERE id = p_product_id;
    
    SET p_subtotal = p_price * p_quantity;
    
    -- Insert order item
    INSERT INTO order_items (order_id, product_id, product_name, product_name_am, product_price, product_image, selected_color, quantity, subtotal)
    VALUES (p_order_id, p_product_id, p_name, p_name_am, p_price, p_image, p_selected_color, p_quantity, p_subtotal);
    
    -- Update product quantity
    UPDATE products SET quantity = quantity - p_quantity WHERE id = p_product_id;
END //

DELIMITER ;

-- --------------------------------------------------------

-- Sample usage of stored procedures (commented out)
/*
-- Example: Add a new order
CALL AddOrder('John Doe', '123 Main St, Addis Ababa', '+251911123456', 'Please deliver in the morning', 89.99, @order_id);
SELECT @order_id;

-- Example: Add order items
CALL AddOrderItem(@order_id, 1, 'Red', 1);
*/

-- --------------------------------------------------------

-- Triggers for audit trail

-- Trigger to log product updates
CREATE TABLE `product_audit` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `product_id` int(11) NOT NULL,
  `action` enum('INSERT','UPDATE','DELETE') NOT NULL,
  `old_values` json DEFAULT NULL,
  `new_values` json DEFAULT NULL,
  `changed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `changed_by` varchar(50) DEFAULT 'system',
  PRIMARY KEY (`id`),
  KEY `product_id` (`product_id`),
  KEY `changed_at` (`changed_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DELIMITER //

CREATE TRIGGER `products_audit_insert` AFTER INSERT ON `products`
FOR EACH ROW
BEGIN
    INSERT INTO product_audit (product_id, action, new_values)
    VALUES (NEW.id, 'INSERT', JSON_OBJECT(
        'name', NEW.name,
        'price', NEW.price,
        'quantity', NEW.quantity
    ));
END //

CREATE TRIGGER `products_audit_update` AFTER UPDATE ON `products`
FOR EACH ROW
BEGIN
    INSERT INTO product_audit (product_id, action, old_values, new_values)
    VALUES (OLD.id, 'UPDATE', 
        JSON_OBJECT('name', OLD.name, 'price', OLD.price, 'quantity', OLD.quantity),
        JSON_OBJECT('name', NEW.name, 'price', NEW.price, 'quantity', NEW.quantity)
    );
END //

DELIMITER ;

-- --------------------------------------------------------

-- Final setup notes:
-- 1. Create 'uploads' folder in your project root directory
-- 2. Set proper permissions (755 for folders, 644 for files)
-- 3. Update your PHP configuration to allow file uploads
-- 4. Configure your web server to serve files from the uploads directory
-- 5. Update the admin password hash if needed using PHP password_hash() function

-- Database setup complete!
-- Total tables: 5 (products, orders, order_items, admin_users, product_audit)
-- Total views: 2 (order_summary, product_inventory)
-- Total procedures: 2 (AddOrder, AddOrderItem)
-- Total triggers: 2 (products_audit_insert, products_audit_update)