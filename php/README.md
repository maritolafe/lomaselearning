# Backend PHP

1. Ejecutar `database/schema.sql` en MySQL.
2. Configurar `LOMA_DB_HOST`, `LOMA_DB_NAME`, `LOMA_DB_USER` y `LOMA_DB_PASSWORD` en el servidor.
3. Servir el proyecto mediante Apache/PHP; no abrir los HTML directamente desde el explorador.

El endpoint `guardar_solicitud.php` recibe consultas e inscripciones y guarda los datos con PDO y consultas preparadas.
