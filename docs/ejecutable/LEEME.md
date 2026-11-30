# MVP Parqueadero · v1.0.0

Requisitos: Docker Desktop con contenedores Linux y Docker Compose. Conserva
esta carpeta con `backend/`, `frontend/`, `docker-compose.yml` y `.env.example`.

1. Abre PowerShell en esta carpeta. Ejecuta `Copy-Item .env.example .env`.
   Edita `.env` y completa `POSTGRES_PASSWORD`, `ADMIN_CONTRASENA` y
   `OPERADOR_CONTRASENA` con claves propias. No compartas el `.env`.
2. Con Docker Desktop iniciado, ejecuta `docker compose up -d --build` y
   revisa `docker compose ps`. Flyway aplica el esquema y los datos iniciales
   al iniciar el backend; no importes el SQL aparte en esa misma base.
3. Abre http://localhost:5173 e inicia sesión con el usuario y la clave
   configurados. Comprueba la API en http://localhost:8080/api/health.

Para detenerlo conservando los datos usa `docker compose down` sin `-v`.
Si ya hay otra instalación con los mismos nombres de contenedor, detén esa
instancia antes de levantar esta; cambiar solo los puertos no elimina el
conflicto de nombres.

`parqueadero.sql` reúne V1 y V2 para una instalación SQL independiente en
una base PostgreSQL 16 vacía. No incluye usuarios de la aplicación: el
backend los crea al arrancar a partir de las variables `ADMIN_*` y
`OPERADOR_*`. `icono-parqueadero.png` proviene del favicon del proyecto.
