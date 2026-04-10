CREATE DATABASE IF NOT EXISTS rfsignal;

USE rfsignal;

CREATE TABLE IF NOT EXISTS signal_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    frequency DOUBLE NOT NULL,
    signal_strength DOUBLE NOT NULL,
    noise DOUBLE NOT NULL,
    modulation INT NOT NULL,
    pattern INT NOT NULL,
    signal_type VARCHAR(10) NOT NULL,
    confidence DOUBLE NOT NULL,
    reason TEXT,
    alert VARCHAR(10) NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);