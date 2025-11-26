-- Create database and users table
CREATE DATABASE IF NOT EXISTS users_db;
USE users_db;


CREATE TABLE IF NOT EXISTS users (
id INT AUTO_INCREMENT PRIMARY KEY,
first_name VARCHAR(100),
last_name VARCHAR(100),
company VARCHAR(255),
role VARCHAR(255),
country VARCHAR(100)
);


-- Insert sample (mimic dummyjson users)
INSERT INTO users (first_name, last_name, company, role, country) VALUES
('John','Doe','Acme Corp','Developer','USA'),
('Priya','Kumar','Tech Solutions','Engineer','India'),
('Ana','Silva','SoftWorks','Manager','Brazil');