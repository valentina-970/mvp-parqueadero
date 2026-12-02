# D. Gestión y estimación

## D.1 Seguimiento y evidencias

- **Herramienta de gestión:** [MVP Parqueadero en GitHub Projects](https://github.com/users/valentina-970/projects/1). El equipo utilizó el tablero para asignar, estimar y seguir las historias. Los criterios de aceptación y casos de prueba están en el [Product Backlog](https://github.com/valentina-970/mvp-parqueadero/blob/develop/docs/contexto/03-product-backlog.md). El tablero registra nueve historias terminadas.
- **Repositorio:** [valentina-970/mvp-parqueadero](https://github.com/valentina-970/mvp-parqueadero). Los cambios se integraron por PR a `develop`; el entregable ejecutable toma el código de la [versión `v1.0.0`](https://github.com/valentina-970/mvp-parqueadero/releases/tag/v1.0.0).
- **Video de funcionamiento:** [recorrido de los ocho escenarios de la demo sobre el sistema en ejecución](https://drive.google.com/file/d/1rOE67xBbele5_fbPY9znboldwDFn1XWC/view).
- **Planning Poker:** el equipo estimó el backlog el 16 de noviembre de 2026 con la escala 1, 2, 3, 5, 8 y 13. HU-05, inicio de sesión por rol, fue el pivote de 3 puntos. El backlog sumó 36 puntos: 24 del Sprint 1 y 12 del Sprint 2. Las votaciones y sus imágenes se encuentran en el [registro de estimación](https://github.com/valentina-970/mvp-parqueadero/blob/develop/docs/scrum/planning-poker.md) y la [carpeta de capturas](https://github.com/valentina-970/mvp-parqueadero/tree/develop/docs/scrum/capturas).
- **Evidencia del cierre:** Sprint 1 ([tablero](../scrum/capturas/sprint-1-tablero.png), [burn-up](../scrum/capturas/sprint-1-burnup.png)) y Sprint 2 ([tablero](../scrum/capturas/sprint-2-tablero.png), [burn-up](../scrum/capturas/sprint-2-burnup.png)). Las cuatro imágenes son capturas de GitHub Projects del 30 de noviembre de 2026, con el filtro del sprint correspondiente. El burn-up del tablero cuenta historias, no puntos.

## D.2 Iteraciones

| Etapa | Fechas de 2026 | Objetivo y alcance |
|---|---|---|
| Sprint 0 | 11–15 de noviembre | Preparar herramientas, repositorio y backlog. |
| [Sprint 1](https://github.com/valentina-970/mvp-parqueadero/blob/develop/docs/scrum/sprint-1.md) | 16–22 de noviembre | HU-01 a HU-05 (24 puntos): acceso por roles y flujo de entrada, cobro, pago y salida. |
| [Sprint 2](https://github.com/valentina-970/mvp-parqueadero/blob/develop/docs/scrum/sprint-2.md) | 23–29 de noviembre | HU-06 a HU-09 (12 puntos): validación manual, cupos, administración y consultas. TT-11 incorporó la lectura de foto desde el celular. |
| Cierre | 30 de noviembre–1 de diciembre | Preparar análisis, manuales, ejecutable, evidencia y video. |

## D.3 Base de datos y documentación de API

El archivo `EJECUTABLE/parqueadero.sql`, compartido con el paquete de Valentina, reúne las migraciones [V1, esquema](https://github.com/valentina-970/mvp-parqueadero/blob/v1.0.0/backend/src/main/resources/db/migration/V1__esquema_inicial.sql) y [V2, datos iniciales](https://github.com/valentina-970/mvp-parqueadero/blob/v1.0.0/backend/src/main/resources/db/migration/V2__datos_iniciales.sql). Sirve para crear una base PostgreSQL 16 vacía fuera de Compose. En el arranque normal, Flyway ejecuta las dos migraciones; no se importa el archivo combinado en esa misma base. Los usuarios iniciales del aplicativo se crean desde la configuración de la API, no desde el SQL.

Con el backend iniciado y los puertos por defecto, [Swagger UI](http://localhost:8080/swagger-ui.html) muestra la especificación interactiva y [OpenAPI](http://localhost:8080/v3/api-docs) la entrega en JSON.

| Grupo | Endpoints principales |
|---|---|
| Sesión | `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/yo` |
| Carriles y cupos | `POST /api/entrada`, `POST /api/salida`, `GET /api/cupos` |
| Lectura manual | `GET /api/validaciones`, `POST /api/validaciones/{eventoId}` |
| Caja | `GET /api/caja/cobros/{placa}`, `POST /api/caja/pagos` |
| Administración | `GET /api/admin/configuracion`; `POST /api/admin/tarifas/{tipo}`, `/api/admin/horarios`, `/api/admin/cupos/{tipo}` y `/api/admin/umbral` |
| Consultas y salud | `GET /api/consultas/eventos`, `GET /api/consultas/cobros`, `GET /api/health` |

## D.4 Herramientas utilizadas

Esta tabla reúne las herramientas con las que se construyó, probó y gestionó el MVP. Las versiones de las herramientas instaladas corresponden al [registro del equipo](../scrum/versiones-herramientas.md) y las de las librerías, a los archivos del proyecto (`backend/pom.xml` y `frontend/package-lock.json`). Todas son gratuitas, en línea con la restricción de costo cero.

| Grupo | Herramienta | Versión | Uso en el proyecto |
|---|---|---|---|
| Backend | Java (JDK Eclipse Temurin) | 21 (21.0.12.1) | Lenguaje y entorno de ejecución del backend. |
| Backend | Spring Boot | 4.1.2 | Base del backend: API REST, Spring Security (sesión y roles) y Spring Data JPA. |
| Backend | Apache Maven (Maven Wrapper) | 3.10.0 | Compila el backend y ejecuta las pruebas (`mvnw`). |
| Backend | Flyway | Spring Boot 4.1.2 | Crea y versiona el esquema de la base de datos (migraciones V1 y V2). |
| Backend | springdoc-openapi (Swagger UI) | 3.2.0 | Documenta la API y permite probarla desde el navegador. |
| Backend | JUnit y Mockito | Spring Boot 4.1.2 | Pruebas unitarias y de integración (188 pruebas automatizadas). |
| Frontend | Node.js | v24.19.0 | Entorno para instalar dependencias y compilar el frontend. |
| Frontend | npm | 11.17.0 | Gestor de paquetes del frontend. |
| Frontend | React | 19.3.1 | Interfaz web del operador y del administrador. |
| Frontend | Vite | 8.3.8 | Servidor de desarrollo y compilación del frontend. |
| Frontend | React Router | 7.18.5 | Navegación entre pantallas. |
| Frontend | Bootstrap y React-Bootstrap | 5.3.9 y 2.10.10 | Estilos y componentes visuales. |
| Frontend | Tesseract.js | 7.0.0 | Lectura de la placa (OCR) en el navegador a partir de la foto del celular. |
| Frontend | ESLint | 10.15.0 | Revisión estática del código del frontend en el pipeline. |
| Datos y ejecución | PostgreSQL | 16 (imagen `postgres:16`) | Base de datos relacional del MVP. |
| Datos y ejecución | Docker Desktop | Motor 29.9.3 | Ejecuta los contenedores de la base, la API y el frontend. |
| Datos y ejecución | Docker Compose | v5.7.0 | Levanta todo el sistema con un comando (`docker compose up -d --build`). |
| Datos y ejecución | Nginx | 1.27 (imagen `nginx:1.27-alpine`) | Sirve el frontend y reenvía las peticiones de `/api` al backend. |
| Gestión, diseño y apoyo | Git | 2.55.0.windows.4 | Control de versiones con ramas Gitflow. |
| Gestión, diseño y apoyo | GitHub | — | Repositorio, pull requests, tablero Scrum (GitHub Projects) y pipeline de pruebas (GitHub Actions). |
| Gestión, diseño y apoyo | Visual Studio Code | 1.146.0 | Editor de código. |
| Gestión, diseño y apoyo | Figma | — | Mockups de las pantallas. |
| Gestión, diseño y apoyo | draw.io | — | Diagramas de casos de uso y de clases, elaborados a mano. |
| Gestión, diseño y apoyo | dbdiagram.io (DBML) | — | Modelo entidad-relación de la base de datos. |
| Gestión, diseño y apoyo | AWS Pricing Calculator | — | Estimación del costo de la propuesta de infraestructura. |
| Gestión, diseño y apoyo | Claude (Anthropic) | — | Asistente de inteligencia artificial de apoyo en programación y documentación (Anthropic, 2026); no se usó para los diagramas. |

*Nota.* El guion (—) indica un servicio en línea o una versión que el equipo no registró. Flyway, JUnit y Mockito usan la versión que define Spring Boot 4.1.2.

# Propuesta de infraestructura para producción

## Arquitectura

La propuesta adapta el esquema de sede y servicios centralizados descrito en el enunciado (Henao, 2025) al stack del grupo. Cada sede tendría un gateway para conectar cámaras LPR y barreras. En el MVP la vista de la sede en el celular hace el papel de cliente del carril, pero no es un gateway autónomo. En producción el gateway se identificaría ante la API y tendría una cola durable para guardar y reenviar eventos durante una desconexión.

![Arquitectura propuesta de sede, nube y servicios externos](infraestructura/diagrama-produccion.png)

*Figura. Arquitectura de producción. Elaboración de Juan Manuel Atehortua. Numerar al integrar con las figuras de las partes A–C.*

El gateway envía las lecturas por HTTPS con una identidad propia y revocable. Al recuperar conectividad, reenvía los eventos con un identificador único y conserva su hora de ocurrencia. La API aplica las reglas de consistencia en PostgreSQL. Si un pase o cupo no se puede verificar con información vigente, el gateway deriva la decisión al operador y registra la intervención. SQS se utiliza para trabajo asíncrono; el acceso al carril no espera a que se procese una notificación.

## MVP vs. producción

| Componente | MVP | Producción y motivo |
|---|---|---|
| Lectura y barrera | OCR desde celular y controles simulados | Gateway por sede, cámaras LPR y barreras físicas; permite manejar dispositivos y continuar registrando durante una caída. |
| Frontend y API | React/Nginx y Spring Boot en Docker Compose | React estático en S3 y CloudFront; API en dos tareas ECS Fargate detrás de un Application Load Balancer. |
| Persistencia | PostgreSQL en contenedor, con Flyway | RDS PostgreSQL Multi-AZ con respaldos automáticos. Almacén compartido para sesiones con Spring Session JDBC. |
| Eventos | Registro y decisiones dentro del backend | SQS con reintentos y cola de mensajes fallidos. Una tabla transaccional de publicaciones pendientes evita separar el registro del evento de su eventual envío. |
| Pagos y facturación | Pago en efectivo e interfaces definidas | Adaptadores para proveedores como una fase posterior. |
| Observabilidad y fotos | Endpoint de salud y logs; OCR sin almacenamiento permanente de fotos | CloudWatch mide errores, atraso de cola y sedes sin conexión. S3 almacena el frontend; un repositorio privado de fotos sería otra fase, sujeto a la política de retención. |

## Escalabilidad

De uno a varios carriles, cada lectura se identifica por sede y carril. La ocupación se resuelve por sede y tipo mediante las reglas transaccionales, evitando que dos carriles utilicen el último cupo. De una a varias sedes se instala un gateway por sede y se separan las configuraciones y el acceso por `sede_id`. La nube sigue compartida. Las réplicas de la API se escalan según latencia, carga y errores; las sesiones no se atan a una réplica. Si las consultas históricas afectan las transacciones, se incorpora una réplica de lectura y se evalúa particionar por fecha. La réplica de espera del RDS Multi-AZ cotizado no es una réplica para consultas.

## Despliegue

| Paso | Cómo se aplicaría |
|---|---|
| 1. Entornos | Desarrollo local, *staging* para ensayos y producción con datos, variables y cuentas separados. |
| 2. Contenedores | Publicar en ECR imágenes etiquetadas. Promover la misma imagen que pasó por *staging*. |
| 3. Infraestructura como código | Declarar VPC, subredes, balanceador, ECS, RDS, SQS, secretos y permisos en Terraform. |
| 4. CI/CD | Mantener las validaciones del PR y añadir despliegue a *staging*; promover la versión etiquetada a producción con aprobación. |
| 5. Base de datos | Usar Flyway, cambios compatibles con la versión anterior y respaldos automáticos. Ensayar una restauración en un entorno aislado. |
| 6. Secretos | Guardar la configuración sensible en Secrets Manager y limitar el acceso por identidad de servicio. Rotar y revocar las credenciales de gateway. |
| 7. Red y seguridad | HTTPS entre sede y nube, autenticación por dispositivo, subredes privadas para la API y base sin IP pública. |
| 8. Observabilidad | Alertar por desconexión de sede, errores y demora de cola. El encargado de operación revisa y escala los incidentes. |
| 9. Despliegue sin caída | Renovar las tareas de forma gradual usando verificaciones de salud. Volver a la imagen anterior ante un fallo; las migraciones deben seguir siendo compatibles. |
| 10. Alta de sede | Registrar la sede, instalar y autenticar su gateway, configurar carriles, tarifas y cupos y probar sincronización, sin cambiar el código. |

## Seguridad y cumplimiento

Aplicar permisos por rol y sede. La auditoría de una corrección manual debe conservar operador, fecha, placa leída y corregida y motivo. Evitar placas y fotos en logs técnicos que no las necesiten. En la versión cotizada no se conservan fotos en la nube. La Universidad debe definir el propósito y plazo de conservación de placas y eventos, el aviso de privacidad, el acceso interno y el canal para solicitar consulta, corrección o supresión, según corresponda. Antes de operar en la región cotizada fuera de Colombia se debe revisar el tratamiento internacional conforme a los roles y obligaciones de la Ley 1581 de 2012.

## Costo mensual estimado

Se supusieron 200 vehículos diarios, dos carriles y un gateway por sede. Con 30 días de operación, se estiman 12.000 movimientos para una sede y 60.000 para cinco. Ambas configuraciones comparten dos tareas de API, RDS y un NAT regional activo en dos zonas. Región: **US East (N. Virginia)**. Los valores son USD mensuales.

| Servicio | 1 sede: calculadora | 5 sedes: proyección |
|---|---:|---:|
| AWS Fargate | 42,53 | 42,53 |
| RDS PostgreSQL | 92,20 | 92,20 |
| Balanceador de aplicaciones | 17,89 | 19,35 |
| VPC: NAT e IPv4 | 80,34 | 80,75 |
| SQS | 0,06 | 0,30 |
| CloudWatch | 0,50 | 2,50 |
| S3 | 0,03 | 0,04 |
| CloudFront | 0,59 | 2,97 |
| **Total mensual de los servicios cotizados** | **234,14** | **240,64** |

Una sede está respaldada por el [PDF exportado de AWS](infraestructura/AWS-1-sede.pdf). Cinco sedes es una proyección calculada sobre la misma topología con las tarifas públicas del proveedor: 0,5 LCU de carga media, 10 GB en NAT, 750.000 solicitudes estándar SQS, 5 GB de logs, hasta 50.000 GET de S3 y 25 GB y 100.000 solicitudes HTTPS en CloudFront. **No se dispone de una segunda exportación de la calculadora.** Los totales no incluyen hardware, internet de las sedes, impuestos ni servicios auxiliares sin renglón en la cotización (ECR, secretos y DNS).

## Referencias para insertar al final del informe

Amazon Web Services. (s. f.-a). *AWS Pricing Calculator*. https://calculator.aws/

Amazon Web Services. (s. f.-b). *Cloud services pricing*. https://aws.amazon.com/pricing/services/

Anthropic. (2026). *Claude* (versión de noviembre de 2026) [Modelo de lenguaje de gran tamaño]. https://claude.ai/

Congreso de la República de Colombia. (2012). *Ley Estatutaria 1581 de 2012*. Diario Oficial n.º 48.587. https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981

Henao, D. (2025). *MVP proyecto – III corte* [Enunciado del proyecto, Ingeniería de Software II]. Universidad Autónoma de Manizales.
