# MVP Parqueadero

Sistema MVP de gestión de parqueadero: ingreso por placa, cobro por día operativo, pago en efectivo y control de salida. Proyecto final de Ingeniería de Software II, Universidad Autónoma de Manizales.

## Equipo

| Integrante | Rol |
|---|---|
| Juan | Product Owner |
| Juan Manuel | Scrum Master |
| Miguel | Desarrollador |
| Valentina | Desarrollador |

## Tecnologías

Java 21, Spring Boot 4.1, PostgreSQL, React con Vite, Docker Compose.

## Estructura

- `backend/`: API en Spring Boot
- `frontend/`: aplicación React
- `docs/`: documentación y registro Scrum

## Cómo correr el proyecto

Con Docker Desktop abierto, desde la raíz del repositorio:

```powershell
Copy-Item .env.example .env
notepad .env
docker compose up -d --build
```

En `.env` complete `POSTGRES_PASSWORD`, `ADMIN_CONTRASENA` y `OPERADOR_CONTRASENA`. La aplicación queda en http://localhost:5173. El paso a paso completo está en el [manual de instalación](docs/manual-instalacion/README.md).

## Documentación

- [Documento de análisis](docs/analisis/Documento%20de%20an%C3%A1lisis%20-%20MVP%20Parqueadero.pdf)
- [Manual de instalación](docs/manual-instalacion/Manual%20de%20instalaci%C3%B3n%20-%20MVP%20Parqueadero.pdf)
- [Manual de administración](docs/manual-administracion/Manual%20de%20administraci%C3%B3n%20-%20MVP%20Parqueadero.pdf)
- [Manual de usuario](docs/manual-usuario/Manual%20de%20usuario%20-%20MVP%20Parqueadero.pdf)
- [Product Backlog](docs/contexto/03-product-backlog.md), con el enlace al issue de cada historia

## Flujo de trabajo

- Ramas: `main` (versiones), `develop` (integración) y `feature/HU-xx-descripcion`.
- Commits con Conventional Commits, por ejemplo `feat(HU-02): calcular cobro`.
- Todo cambio entra por pull request aprobado por otro integrante.
- Tablero: GitHub Projects del repositorio.