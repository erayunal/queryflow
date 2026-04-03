-- Global Sequence
CREATE SEQUENCE IF NOT EXISTS global_id_seq START 1;

-- Users
INSERT INTO users (id, username, first_name, last_name, password, email, created_at, updated_at)
VALUES (nextval('global_id_seq'), 'test', 'Test', 'User', '$2b$10$zFwL.7/j5.o.0/g.x.u.6.e', 'erayunal96@gmail.com', NOW(), NOW());

-- Database Connection
INSERT INTO database_connection (id, name, type, config, created_at, updated_at)
VALUES (nextval('global_id_seq'), 'Main DB', 'postgres', '{"host": "localhost", "port": 5432, "username": "postgres", "database": "mydb"}', NOW(), NOW());

-- Report
INSERT INTO report (id, title, query, recipient_email, created_at, updated_at)
VALUES (nextval('global_id_seq'), 'Nullpointer Report', 'SELECT * FROM users WHERE created_at > NOW() - INTERVAL ''1 day''', 'admin@example.com', NOW(), NOW());

-- Scheduled Task
INSERT INTO scheduled_task (id, name, type, month, week_day, day, hour, minute, second, is_active, runOnStartup, created_at, updated_at)
VALUES (nextval('global_id_seq'), 'Weekly Nullpointer Report Task', 'NULL_POINTER_EXCEPTION_REPORT', '*', '*', '*', '0', '0', '0', true, true, NOW(), NOW());
