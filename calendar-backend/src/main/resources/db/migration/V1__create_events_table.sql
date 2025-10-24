-- V1__create_events_table.sql

CREATE TABLE IF NOT EXISTS events (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_datetime DATETIME NOT NULL,
  end_datetime DATETIME NOT NULL,
  location VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO events (title, description, start_datetime, end_datetime, location) VALUES
('Team Meeting', 'Discuss project updates', '2025-10-25 09:00:00', '2025-10-25 10:00:00', 'Zoom'),
('Lunch with Sarah', 'Lunch at local restaurant', '2025-10-26 12:30:00', '2025-10-26 13:30:00', 'Cafe GoodFood'),
('Project Deadline', 'Submit final project report', '2025-11-01 23:59:00', '2025-11-01 23:59:00', 'Office'),
('Doctor Appointment', 'Regular check-up', '2025-10-28 15:00:00', '2025-10-28 15:30:00', 'Clinic'),
('Gym', 'Workout session', '2025-10-27 18:00:00', '2025-10-27 19:00:00', 'Local Gym');
