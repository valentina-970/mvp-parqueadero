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

Esta sección está pensada para cualquier persona, aunque nunca haya instalado un sistema como este. Siga los pasos en el orden en que aparecen. Cuando un paso muestre un recuadro gris con texto, ese texto es un **comando**: una instrucción escrita para el computador. Cópielo tal como aparece, péguelo en la ventana de PowerShell (paso 3) y pulse **Enter**.

**Antes de empezar necesita:**

- Un computador con Windows 10 u 11 de 64 bits y permiso para instalar programas.
- Conexión a internet, al menos la primera vez, porque el sistema descarga las piezas que necesita.
- La carpeta `EJECUTABLE` entregada con el proyecto, o la versión publicada en GitHub (paso 2).

**Palabras que aparecen en esta sección**

| Palabra | Qué significa |
|---|---|
| **PowerShell** | Programa de Windows en el que se escriben comandos. Viene instalado en todos los equipos con Windows. |
| **Docker Desktop** | Programa que enciende el aplicativo dentro de “contenedores”, espacios aislados que ya traen todo lo necesario. Gracias a él no hay que instalar Java, la base de datos ni otros programas por separado. |
| **Contenedor** | Cada una de las tres partes del sistema que enciende Docker: la base de datos (`db`), el servidor que procesa la información (`backend`) y la página web (`frontend`). |
| **Archivo `.env`** | Archivo de texto con la configuración del sistema: las claves de acceso y los números de puerto. |
| **Puerto** | Número por el que cada parte del sistema recibe conexiones, como el número de una puerta. La página web usa el `5173`. |
| **localhost** | Nombre con el que el computador se refiere a sí mismo: `http://localhost:5173` es la página que está funcionando en ese mismo equipo. |

### Paso 1. Instalar y abrir Docker Desktop

Si Docker Desktop ya está instalado, ábralo y continúe en el punto 4.

1. Entre a la [página oficial de Docker Desktop](https://www.docker.com/products/docker-desktop/) y descargue la versión para Windows.
2. Abra el archivo descargado y acepte las opciones que vienen marcadas. Si el instalador lo pide, reinicie el computador.
3. Abra Docker Desktop desde el menú Inicio y acepte los términos de uso. Crear una cuenta o iniciar sesión es opcional.
4. Espere a que en la esquina inferior izquierda de Docker Desktop aparezca **Engine running** (motor en marcha). Mientras no aparezca, el aplicativo no puede encenderse. Deje Docker Desktop abierto durante todo el proceso.

### Paso 2. Conseguir la carpeta del aplicativo

Use **una** de estas opciones:

- **Opción A, recomendada: carpeta `EJECUTABLE`.** Es la carpeta que se entregó con el proyecto. Si la recibió dentro de un archivo comprimido (`.zip`), haga clic derecho sobre él, elija **Extraer todo…** y luego **Extraer**. Trabaje siempre con la carpeta extraída, no dentro del `.zip`.
- **Opción B: descargar la versión publicada.** Entre a la [página de la versión v1.0.0](https://github.com/valentina-970/mvp-parqueadero/releases/tag/v1.0.0) y descargue el archivo **Source code (zip)**. Extráigalo como en la opción A; se crea la carpeta `mvp-parqueadero-1.0.0`.

Abra la carpeta y compruebe que adentro estén, entre otros, `backend`, `frontend`, `docker-compose.yml` y `.env.example`. Esa es la **carpeta del aplicativo**: todos los pasos siguientes se hacen allí.

Si ya trabaja con Git, puede obtener la misma versión con estos comandos (opcional):

```powershell
git clone https://github.com/valentina-970/mvp-parqueadero.git
cd mvp-parqueadero
git switch --detach v1.0.0
```

### Paso 3. Abrir PowerShell en la carpeta del aplicativo

1. Abra la carpeta del aplicativo en el Explorador de archivos.
2. Haga clic en la barra de direcciones, en la parte superior de la ventana, donde aparece la ruta de la carpeta. El texto queda seleccionado.
3. Escriba `powershell` y pulse **Enter**. Se abre una ventana para escribir comandos.
4. Revise que la última línea de esa ventana termine con el nombre de la carpeta, por ejemplo `PS C:\Users\Ana\Desktop\EJECUTABLE>`. Así sabe que PowerShell está trabajando en el lugar correcto.

Para pegar un comando en PowerShell use **Ctrl + V** o haga clic derecho dentro de la ventana; después pulse **Enter**. Use esta misma ventana en los pasos 4 y 5.

### Paso 4. Crear el archivo de configuración `.env`

La carpeta trae una plantilla llamada `.env.example`. El sistema necesita una copia llamada `.env` con sus propias claves. Este paso se hace **una sola vez**: si el archivo `.env` ya existe, no lo cree de nuevo y continúe en el punto 2.

1. Cree la copia con este comando. Si todo sale bien, PowerShell no muestra ningún mensaje:

   ```powershell
   Copy-Item .env.example .env
   ```

2. Abra el archivo en el Bloc de notas:

   ```powershell
   notepad .env
   ```

3. Cada línea tiene la forma `NOMBRE=valor`. Solo tres líneas están vacías y deben completarse: `POSTGRES_PASSWORD`, `ADMIN_CONTRASENA` y `OPERADOR_CONTRASENA`. Escriba cada clave justo después del signo `=`, sin espacios ni comillas. Por ejemplo (invente sus propias claves; estas solo muestran la forma):

   ```text
   POSTGRES_PASSWORD=BaseParqueo2026
   ADMIN_CONTRASENA=AdminParqueo2026
   OPERADOR_CONTRASENA=CajaParqueo2026
   ```

   Use letras, números y guiones. Evite espacios, comillas y los símbolos `#` y `$`, porque el sistema los interpreta de otra forma.

4. Guarde con **Archivo → Guardar** y cierre el Bloc de notas.
5. Anote en un lugar seguro los usuarios `admin` y `operador1` con las claves que escribió: con ellos se inicia sesión en el aplicativo.

**Qué contiene el archivo `.env`**

| Variable | Qué es | Qué hacer |
|---|---|---|
| `POSTGRES_DB` | Nombre interno de la base de datos, donde se guarda la información del parqueadero. | Dejar `parqueadero`. |
| `POSTGRES_USER` | Usuario interno de la base de datos. Lo usa el sistema; nadie lo escribe en pantalla. | Dejar `parqueadero_user`. |
| `POSTGRES_PASSWORD` | Clave interna de la base de datos. | **Escribir una clave.** |
| `POSTGRES_PORT` | Puerto de la base de datos en el computador. | Dejar `5432`. |
| `BACKEND_PORT` | Puerto del servidor que procesa la información. | Dejar `8080`. |
| `FRONTEND_PORT` | Puerto de la página web que se abre en el navegador y en el celular. | Dejar `5173`. |
| `ADMIN_USUARIO`, `ADMIN_CONTRASENA` | Usuario (`admin`) y clave de la cuenta administradora. | **Escribir la clave** y anotarla. |
| `OPERADOR_USUARIO`, `OPERADOR_CONTRASENA` | Usuario (`operador1`) y clave de la cuenta del operador. | **Escribir la clave** y anotarla. |

Tenga en cuenta:

- Cambie un puerto solo si el paso 5 avisa que ese número ya está ocupado (vea “Si algo sale mal”).
- Si deja vacía la clave de una cuenta, esa cuenta no se crea y no podrá iniciar sesión con ella.
- Las cuentas se crean la primera vez que se enciende el sistema. Cambiar después una clave en `.env` **no** cambia la clave ya guardada (vea el manual de administración).
- El archivo `.env` contiene claves: no lo comparta, no lo envíe por correo y no lo suba a internet.

### Paso 5. Encender el aplicativo

1. Confirme que Docker Desktop está abierto y muestra **Engine running**.
2. En PowerShell, ejecute:

   ```powershell
   docker compose up -d --build
   ```

   La primera vez tarda varios minutos, porque Docker descarga y prepara las tres partes del sistema; verá pasar muchas líneas de texto. Espere a que vuelva a aparecer la línea que termina en `>`. Al final deben verse mensajes con las palabras **Started** (iniciado) o **Healthy** (en buen estado). Las siguientes veces tarda mucho menos.

3. Compruebe que todo quedó encendido:

   ```powershell
   docker compose ps
   ```

   Debe aparecer una tabla con tres filas: `parqueadero-db`, `parqueadero-backend` y `parqueadero-frontend`. En la columna **STATUS** las tres deben decir **Up** (encendido), y la base de datos además **(healthy)**.

4. Espere unos segundos antes del paso 6: al encenderse, el servidor todavía prepara la base de datos.

### Paso 6. Abrir el aplicativo

1. Abra un navegador, como Google Chrome o Microsoft Edge.
2. En la barra de direcciones escriba [http://localhost:5173](http://localhost:5173) y pulse **Enter**. Debe aparecer la pantalla de inicio de sesión (Figura 1).
3. Ingrese con el usuario `admin` y la clave que escribió en `ADMIN_CONTRASENA`.

Si cambió `FRONTEND_PORT` en el paso 4, use ese número en lugar de `5173` en todas las direcciones de este manual.

![Inicio de sesión de la instalación de validación](capturas/login.png)

*Figura 1. Pantalla real al abrir el frontend tras levantar v1.0.0.*

### Si algo sale mal

| Lo que aparece | Qué significa | Qué hacer |
|---|---|---|
| El término `docker` no se reconoce como nombre de un cmdlet… | Docker Desktop no está instalado, o PowerShell se abrió antes de instalarlo. | Instale Docker Desktop (paso 1), cierre PowerShell y ábralo de nuevo (paso 3). |
| Un error que menciona `docker daemon`, `dockerDesktopLinuxEngine` o `error during connect` | Docker Desktop está cerrado o todavía no termina de arrancar. | Abra Docker Desktop, espere **Engine running** y repita el comando. |
| `Copy-Item` dice que no encuentra `.env.example` | PowerShell no está en la carpeta del aplicativo. | Repita el paso 3 desde la carpeta correcta. |
| `port is already allocated` o `address already in use` | Otro programa ya usa ese puerto. | En `.env` cambie el número de ese puerto (por ejemplo, `FRONTEND_PORT=5174`), guarde y repita el paso 5. |
| `The container name … is already in use` | En el computador hay otra copia del aplicativo con los mismos nombres. | Abra PowerShell en la carpeta de esa otra copia, ejecute `docker compose down` (sin `-v`, para no borrar sus datos) y repita el paso 5 aquí. |
| La página no carga o muestra un error | El sistema todavía está arrancando o una de sus partes falló. | Espere un minuto y recargue con **F5**. Si sigue igual, ejecute el comando de abajo y envíe el resultado al responsable técnico. |

```powershell
docker compose logs --tail 100 db backend frontend
```

<!-- pagina -->

## 3. Verificar la base y el acceso

Flyway aplica `V1__esquema_inicial.sql` y `V2__datos_iniciales.sql` al iniciar el backend. No cargue `parqueadero.sql` manualmente en esa misma base; el combinado sirve como alternativa independiente en una base PostgreSQL 16 vacía.

1. Compruebe [la API de salud](http://localhost:8080/api/health); debe responder `{"estado":"ok"}`.
2. Verifique Flyway con el usuario y nombre de base configurados. Para los valores de ejemplo:

```powershell
docker compose exec db psql -U parqueadero_user -d parqueadero `
  -c "SELECT version, success FROM flyway_schema_history ORDER BY installed_rank;"
```

Se esperan las versiones `1` y `2` con `success` verdadero.

La documentación de la API se puede consultar en línea, sin encender el sistema, en [Swagger Editor](https://editor.swagger.io/?url=https://raw.githubusercontent.com/valentina-970/mvp-parqueadero/develop/docs/api/openapi.yaml), que abre la especificación exportada `docs/api/openapi.yaml`. Con el sistema encendido, [Swagger UI](http://localhost:8080/swagger-ui.html) muestra la misma documentación y permite probar las operaciones.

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
