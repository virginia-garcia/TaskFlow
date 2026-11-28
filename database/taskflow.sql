-- =========================================================
-- TaskFlow - Script de base de datos (MySQL 8)
-- Crea la base, el usuario de la app y la tabla tareas_tarea
-- con los 3 registros de ejemplo de la consigna.
-- =========================================================

CREATE DATABASE IF NOT EXISTS taskflow_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Usuario propio para Django (no usar root en la app)
CREATE USER IF NOT EXISTS 'taskflow_user'@'localhost' IDENTIFIED BY 'taskflow_pass';
GRANT ALL PRIVILEGES ON taskflow_db.* TO 'taskflow_user'@'localhost';
FLUSH PRIVILEGES;

USE taskflow_db;

-- Misma estructura que genera la migración 0001_initial de la app "tareas"
-- (Django nombra la tabla <app>_<modelo en minúscula> => tareas_tarea)
CREATE TABLE IF NOT EXISTS tareas_tarea (
  id              BIGINT       NOT NULL AUTO_INCREMENT,
  titulo          VARCHAR(100) NOT NULL,
  descripcion     LONGTEXT     NOT NULL,
  completada      TINYINT(1)   NOT NULL DEFAULT 0,
  fecha_creacion  DATE         NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Registros de ejemplo (Parte 1 de la consigna)
INSERT INTO tareas_tarea (id, titulo, descripcion, completada, fecha_creacion) VALUES
  (1, 'Configurar entorno',      'Instalar Django y DRF',      1, '2026-06-01'),
  (2, 'Crear modelo Tarea',      'Definir campos y migrar',    1, '2026-06-02'),
  (3, 'Consumir API en Angular', 'Listar tareas en pantalla',  0, '2026-06-03')
ON DUPLICATE KEY UPDATE titulo = VALUES(titulo);


