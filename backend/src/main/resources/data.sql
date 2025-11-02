-- Sample Menu Data for H2 Database
INSERT INTO categories (id, name, description, is_active) VALUES
(1, 'Appetizers', 'Start your meal with our delicious appetizers', true),
(2, 'Main Course', 'Hearty main dishes to satisfy your hunger', true),
(3, 'Desserts', 'Sweet endings to perfect your dining experience', true),
(4, 'Beverages', 'Refreshing drinks to complement your meal', true);

INSERT INTO menu_items (id, category_id, name, description, price, image_url, is_available, is_featured) VALUES
(1, 1, 'Chicken Wings', 'Crispy chicken wings with your choice of sauce', 12.99, 'https://via.placeholder.com/400x300/28a745/ffffff?text=Chicken+Wings', true, true),
(2, 1, 'Caesar Salad', 'Fresh romaine lettuce with parmesan and croutons', 8.99, 'https://via.placeholder.com/400x300/17a2b8/ffffff?text=Caesar+Salad', true, false),
(3, 2, 'Grilled Salmon', 'Fresh Atlantic salmon with herbs and lemon', 24.99, 'https://via.placeholder.com/400x300/007bff/ffffff?text=Grilled+Salmon', true, true),
(4, 2, 'Beef Steak', 'Premium beef steak cooked to perfection', 28.99, 'https://via.placeholder.com/400x300/dc3545/ffffff?text=Beef+Steak', true, true),
(5, 2, 'Vegetable Pasta', 'Penne pasta with seasonal vegetables', 16.99, 'https://via.placeholder.com/400x300/6f42c1/ffffff?text=Vegetable+Pasta', true, false),
(6, 3, 'Chocolate Cake', 'Rich chocolate cake with vanilla ice cream', 7.99, 'https://via.placeholder.com/400x300/6f42c1/ffffff?text=Chocolate+Cake', true, true),
(7, 4, 'Fresh Orange Juice', 'Freshly squeezed orange juice', 4.99, 'https://via.placeholder.com/400x300/ffc107/ffffff?text=Orange+Juice', true, false);

INSERT INTO users (id, email, password, first_name, last_name, role, is_active) VALUES
(1, 'admin@grilli.com', 'admin123', 'Admin', 'User', 'ADMIN', true),
(2, 'customer@grilli.com', 'customer123', 'John', 'Doe', 'CUSTOMER', true);
