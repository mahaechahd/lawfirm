-- Create table for Clients
CREATE TABLE clients (
    client_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Create table for Lawyers
CREATE TABLE lawyers (
    lawyer_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Create table for Partners
CREATE TABLE partners (
    partner_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Create table for Messages
CREATE TABLE messages (
    message_id INT PRIMARY KEY AUTO_INCREMENT,
    content TEXT NOT NULL,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES clients(client_id) ON DELETE CASCADE,
    FOREIGN KEY (sender_id) REFERENCES lawyers(lawyer_id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES clients(client_id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES lawyers(lawyer_id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES partners(partner_id) ON DELETE CASCADE
);

-- Create table for Cases
CREATE TABLE cases (
    case_id INT PRIMARY KEY AUTO_INCREMENT,
    case_name VARCHAR(255) NOT NULL,
    case_description TEXT,
    client_id INT NOT NULL,
    lawyer_id INT NOT NULL,
    status ENUM('Open', 'Closed', 'Pending') DEFAULT 'Open',
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(client_id) ON DELETE CASCADE,
    FOREIGN KEY (lawyer_id) REFERENCES lawyers(lawyer_id) ON DELETE CASCADE
);

-- Create table for Client-Partner relationship (optional, if needed)
CREATE TABLE client_partner_relationship (
    client_id INT NOT NULL,
    partner_id INT NOT NULL,
    PRIMARY KEY (client_id, partner_id),
    FOREIGN KEY (client_id) REFERENCES clients(client_id) ON DELETE CASCADE,
    FOREIGN KEY (partner_id) REFERENCES partners(partner_id) ON DELETE CASCADE
);

-- Create table for Lawyer-Partner relationship (optional, if needed)
CREATE TABLE lawyer_partner_relationship (
    lawyer_id INT NOT NULL,
    partner_id INT NOT NULL,
    PRIMARY KEY (lawyer_id, partner_id),
    FOREIGN KEY (lawyer_id) REFERENCES lawyers(lawyer_id) ON DELETE CASCADE,
    FOREIGN KEY (partner_id) REFERENCES partners(partner_id) ON DELETE CASCADE
);

-- Create table for Consultation Bookings
CREATE TABLE consultation_bookings (
    booking_id INT PRIMARY KEY AUTO_INCREMENT,
    client_id INT NOT NULL,
    lawyer_id INT NOT NULL,
    consultation_date TIMESTAMP NOT NULL,
    status ENUM('Pending', 'Confirmed', 'Declined') DEFAULT 'Pending',
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(client_id) ON DELETE CASCADE,
    FOREIGN KEY (lawyer_id) REFERENCES lawyers(lawyer_id) ON DELETE CASCADE
);
