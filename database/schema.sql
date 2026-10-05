CREATE DATABASE IF NOT EXISTS lomaselearning
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE lomaselearning;

CREATE TABLE solicitudes (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  tipo ENUM('consulta', 'inscripcion') NOT NULL,
  curso VARCHAR(150) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  mensaje VARCHAR(1000) NOT NULL,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_solicitudes_email (email),
  INDEX idx_solicitudes_curso (curso),
  INDEX idx_solicitudes_creado_en (creado_en)
) ENGINE=InnoDB;
