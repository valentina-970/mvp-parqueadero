# Manual de instalación · MVP Parqueadero

**Universidad Autónoma de Manizales** · Facultad de Ingeniería<br>
**Asignatura:** Ingeniería de Software II · **Docente:** Diana Henao<br>
**Equipo:** Juan Camilo Orozco Londoño, Juan Manuel Atehortua, Miguel Ángel López Betancur y Valentina Salazar Cabra.<br>
**Versión del aplicativo:** [v1.0.0](https://github.com/valentina-970/mvp-parqueadero/releases/tag/v1.0.0) · **Entorno:** Windows con Docker Desktop.

## 1. Herramientas

Para ejecutar el paquete basta Docker Desktop con el motor Linux y Docker Compose. Git solo se necesita si se clona el repositorio. Las demás herramientas documentan el entorno de desarrollo; el paquete compila Java y React dentro de Docker.

| Logo | Herramienta | Descripción | Versión registrada | Descarga oficial |
|---|---|---|---|---|
| ![Eclipse Adoptium](logos/jdk.png) | JDK | Compila y ejecuta el backend Java. | 21.0.12.1 | [Adoptium](https://adoptium.net/) |
| ![Node.js](logos/node.png) | Node.js | Entorno de desarrollo y compilación de React. | v24.19.0 | [Node.js](https://nodejs.org/en/download) |
| ![npm](logos/npm.png) | npm | Instala dependencias del frontend. | 11.17.0 | [npm](https://www.npmjs.com/) |
| ![Git](logos/git.png) | Git | Clona y selecciona versiones del repositorio. | 2.55.0.windows.4 | [Git](https://git-scm.com/download/win) |
| ![Docker](logos/docker.png) | Docker Desktop | Ejecuta los contenedores de la aplicación. | Motor 29.9.3 | [Docker Desktop](https://www.docker.com/products/docker-desktop/) |
| ![Docker](logos/docker.png) | Docker Compose | Inicia y coordina base, API y frontend. | v5.7.0 | [Docker Compose](https://docs.docker.com/compose/install/) |
| ![PostgreSQL](logos/postgres.png) | PostgreSQL | Base de datos relacional del MVP. | Imagen `postgres:16` | [PostgreSQL](https://www.postgresql.org/download/) |
| ![Visual Studio Code](logos/vscode.png) | Visual Studio Code | Editor opcional para desarrollo. | 1.146.0 | [VS Code](https://code.visualstudio.com/download) |

Fuente: [registro de versiones del equipo](https://github.com/valentina-970/mvp-parqueadero/blob/develop/docs/scrum/versiones-herramientas.md). La etiqueta `16` de PostgreSQL fija la versión mayor; Docker puede resolver una revisión menor distinta.

<!-- pagina -->

## 2. Obtención y configuración

Abra PowerShell dentro de la carpeta `EJECUTABLE`. Si prefiere trabajar desde Git, descargue la versión publicada:

```powershell
git clone https://github.com/valentina-970/mvp-parqueadero.git
cd mvp-parqueadero
git switch --detach v1.0.0
```

En la raíz, cree `.env` **si todavía no existe**:

```powershell
Copy-Item .env.example .env
```

Edite `.env` con un editor de texto. Use claves propias y diferentes; no comparta ni suba este archivo.

| Variable | Uso y valor de referencia |
|---|---|
| `POSTGRES_DB` | Nombre de la base de datos; `parqueadero` por defecto. |
| `POSTGRES_USER`, `POSTGRES_PASSWORD` | Cuenta y contraseña internas de PostgreSQL. El usuario de ejemplo es `parqueadero_user`; complete la clave. |
| `POSTGRES_PORT` | Puerto de PostgreSQL en el computador; `5432`. Dentro de Compose el backend usa `db:5432`. |
| `BACKEND_PORT` | Puerto que publica la API en el computador; `8080`. |
| `FRONTEND_PORT` | Puerto que publica la aplicación web; `5173`. Es el que usa el celular. |
| `ADMIN_USUARIO`, `ADMIN_CONTRASENA` | Usuario inicial administrador (`admin`) y su clave. Complete la clave. |
| `OPERADOR_USUARIO`, `OPERADOR_CONTRASENA` | Usuario inicial operador (`operador1`) y su clave. Complete la clave. |

Inicie Docker Desktop. Desde la misma carpeta:

```powershell
docker compose up -d --build
docker compose ps
```

Espere a que **db**, **backend** y **frontend** estén activos. PostgreSQL debe aparecer como `healthy`. Abra [la aplicación](http://localhost:5173). Si cambió los puertos, sustituya los valores en todas las direcciones. Si falla el arranque, ejecute `docker compose logs --tail 100 db backend frontend`.

![Inicio de sesión de la instalación de validación](capturas/login.png)

*Figura 1. Pantalla real al abrir el frontend tras levantar v1.0.0.*

<!-- pagina -->

## 3. Verificar la base y el acceso

Flyway aplica `V1__esquema_inicial.sql` y `V2__datos_iniciales.sql` al iniciar el backend. No cargue `parqueadero.sql` manualmente en esa misma base; el combinado sirve como alternativa independiente en una base PostgreSQL 16 vacía.

1. Compruebe [la API de salud](http://localhost:8080/api/health); debe responder `{"estado":"ok"}`.
2. Verifique Flyway con el usuario y nombre de base configurados. Para los valores de ejemplo:

```powershell
docker compose exec db psql -U parqueadero_user -d parqueadero `
  -c "SELECT version, success FROM flyway_schema_history ORDER BY installed_rank;"
```

Se esperan las versiones `1` y `2` con `success` verdadero. [Swagger UI](http://localhost:8080/swagger-ui.html) lista las operaciones de la API.

![Swagger en la instalación de validación](capturas/swagger.png)

*Figura 2. Swagger de la instalación aislada de v1.0.0. La captura usa un puerto de prueba; la URL normal usa `8080`.*

## 4. Usar la vista desde el celular

1. Conecte celular y computador a la misma red Wi-Fi. En el computador ejecute `ipconfig` e identifique la **Dirección IPv4** del adaptador conectado.
2. Abra `http://IP-DEL-COMPUTADOR:5173/simulador/entrada`, o cambie `entrada` por `salida`. Inicie sesión. El primer uso del OCR requiere internet para cargar el lector.
3. Si no abre, compruebe primero que el puerto del frontend esté publicado. En **Firewall de Windows Defender con seguridad avanzada → Reglas de entrada → Nueva regla → Puerto**, elija **TCP**, indique el valor de `FRONTEND_PORT`, permita la conexión en **Privado** y nombre la regla. Limite el acceso a la red local de confianza. No abra PostgreSQL ni la API para acceder al simulador.

Para detener el sistema conservando la base, ejecute `docker compose down` **sin** `-v`.

**Referencias**

Docker. (s. f.). [*Docker compose up*](https://docs.docker.com/reference/cli/docker/compose/up/).

Microsoft. (s. f.). [*Ipconfig*](https://learn.microsoft.com/windows-server/administration/windows-commands/ipconfig).

Logos de herramientas: [Simple Icons](https://simpleicons.org/) y [repositorio de Visual Studio Code](https://github.com/microsoft/vscode).
