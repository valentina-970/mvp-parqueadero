# Sprint 2 (23 al 29 de noviembre de 2026)

## Objetivo

Completar las funcionalidades obligatorias (lectura manual, cupos, administración y consultas) y dejar listos la suite de pruebas y el release v1.0.0.

## Sprint Planning (domingo 22 de noviembre)

- Facilitador: Juan Manuel (Scrum Master)
- Product Owner: Juan
- Asistentes: Juan, Juan Manuel, Miguel y Valentina
- Historias que entran: HU-06 a HU-09 (12 puntos), más TT-11 (cámara del celular), TT-08 (release v1.0.0) y las observaciones de la revisión del Sprint 1
- Capacidad del equipo: la misma del Sprint 1. Los cuatro trabajan de forma individual en las tardes y noches, según el tiempo que les dejan las demás materias, que esta semana también están en cierre. Meta: 12 puntos de historias más las tareas técnicas.
- Acuerdos:
  - Se mantienen los acuerdos del Sprint 1 (daily asíncrono, una rama por historia, PR revisado por otro integrante, Conventional Commits sin paréntesis).
  - La lectura de placas pasa a hacerse con la cámara del celular (TT-11), que reemplaza a la vista estilo videojuego (TT-10). El simulador manual queda como plan B.
  - SG-05 (cobros vencidos) queda fuera del MVP; se documenta como trabajo futuro.
  - Primero se fusiona el refactor del clasificador (OBS-3); las ramas del Sprint 2 se crean después, desde `develop` actualizado.
  - Orden de fusión: OBS-2 (bloqueo de cupo) → HU-07 → HU-06; HU-08, HU-09 y TT-11 entran cuando estén aprobadas.
  - PR de cada historia a más tardar el miércoles 25; funcionalidades congeladas el sábado 28 a las 12:00; review, retrospectiva y release v1.0.0 el domingo 29.

## Sprint backlog

| ID | Historia o tarea | Responsable | Puntos | Estado |
|---|---|---|---|---|
| HU-06 | Validar manualmente una lectura dudosa | Miguel | 5 | Terminado |
| HU-07 | Controlar los cupos por tipo de vehículo | Juan Manuel | 2 | Terminado |
| HU-08 | Administrar tarifas, franjas y cupos | Valentina | 3 | Terminado |
| HU-09 | Consultar eventos y cobros | Juan | 2 | Terminado |
| TT-11 | Lectura de placas con la cámara del celular (reemplaza a TT-10) | Juan | 2 | Terminado |
| TT-08 | Release v1.0.0 hacia `main`, con commits de los cuatro integrantes | Juan Manuel | — | Terminado |
| OBS-1 | Mostrar el cobro generado en la pantalla de entrada | Juan | — | Terminado |
| OBS-2 | Rechazo limpio de ingresos simultáneos de la misma placa (bloqueo de la fila de cupo) | Juan | — | Terminado |
| OBS-3 | Mover el clasificador de placas a `comun` | Juan | — | Terminado |
| OBS-5 | Pruebas de integración de las condiciones de carrera (si hay tiempo) | Juan Manuel | — | Terminado |
| OBS-6 | Javadoc de `NuevoCobro` | Miguel | — | Terminado |
| OBS-7 | Mensaje "No se pudo conectar con el servidor" en lugar de "Failed to fetch" | Juan Manuel | — | Terminado |

Total de historias: 12 puntos, más TT-11 (2 puntos). Las observaciones (OBS) salen de la revisión de Juan Manuel al cierre del Sprint 1; la OBS-4 (cobros vencidos, SG-05) se decidió dejar fuera del MVP.

## Dailies

### Lunes 23 de noviembre

**Juan**
- Hice: decisiones del PO para el Sprint 2 (cámara del celular, SG-05 fuera del MVP y reparto de las observaciones). Refactor del clasificador a `comun` (PR #29) y registro del cierre del Sprint 1 (PR #30). OBS-1 y OBS-2: cobro en la pantalla de entrada y bloqueo de cupo para ingresos simultáneos (PR #31). HU-09 completa: consultas de eventos y cobros, 14 pruebas y pantalla (PR #32). Todo fusionado en `develop`, 126 pruebas en verde.
- Haré: TT-11, lectura de placas con la cámara del celular.
- Bloqueos: ninguno.
- Pedido al equipo: crear las ramas del Sprint 2 desde `develop` actualizado. Juan Manuel: el paso de cupos de HU-07 va después de `BloquearCupoPaso`.
**Juan Manuel**
- Hice: revisé y fusioné los pull requests #29 (clasificador de placas en `comun`), #30 (registro del Sprint 1 y planning del Sprint 2) y #32 (HU-09, consultas). Leí el plan del equipo para el Sprint 2 y los criterios CA-1 a CA-7 de HU-07.
- Haré: crear la rama de HU-07 y construir el paso de cupos en la cadena de la entrada, después de `BloquearCupoPaso`.
- Bloqueos: HU-07 esperaba el bloqueo de cupo de Juan (OBS-2), que se fusionó el lunes por la noche con el PR #31. Ya no hay bloqueo.
**Valentina**
- Hice: revisión de la asignación de HU-08 (administración, 3 puntos) y preparación del entorno para arrancar el desarrollo.
- Haré: crear la rama `feature/HU-08-admin-tarifas`, leer los criterios CA-1 a CA-7 en `03-product-backlog.md` y coordinar con Miguel dónde se guarda el umbral de confianza (HU-08 lo edita y HU-06 lo lee) y con Juan Manuel cómo contar los vehículos que están adentro (CA-5).
- Bloqueos: falta definir con Miguel y Juan Manuel esos dos puntos técnicos antes de codificar la validación.
**Miguel**
- Hice: leí la asignación de HU-06 (validación manual, 5 puntos) y sus criterios CA-1 a CA-8 en el backlog.
- Haré: crear la rama de HU-06 y empezar por el carril de entrada.
- Bloqueos: ninguno.

### Martes 24 de noviembre

**Juan**
- Hice: revisión del avance del sprint frente al plan. OBS-1, OBS-2 y HU-09 quedaron en `develop` dos días antes de lo previsto.
- Haré: TT-11 (cámara del celular) el miércoles; jueves y viernes, borrador del documento de análisis A y B y estructura del manual de usuario.
- Bloqueos: ninguno.
- Pedido al equipo: subir a GitHub lo que lleven de HU-06, HU-07 y HU-08, aunque esté a medias, para ver el avance. Fecha de los PR: miércoles 25.
**Juan Manuel**
- Hice: validé el estado del repositorio frente al plan: `develop` con 126 pruebas en verde contra la base real, lint y build del frontend limpios, y el sistema arrancando con Docker. Confirmé que las ramas de HU-06 y HU-07 todavía no existen y que la de HU-08 ya está creada. Respondí los dos puntos técnicos de Valentina: el umbral de confianza vive en la fila `umbral_confianza` de la tabla `parametro`, que la entrada ya lee con el puerto `UmbralConfianza`, y los vehículos que están adentro son las estancias sin hora de salida, por tipo de vehículo.
- Hice además: HU-07 (control de cupos) completa en `feature/HU-07-cupos`. Paquete `cupo/` con el modelo `Cupo`, el puerto de solo lectura `CuposDeLaSede` y `GET /api/cupos`; los ocupados son las estancias abiertas, así que cada salida libera su cupo sin guardar nada. `VerificarCupoPaso` es el último eslabón de la cadena de la entrada, después de `BloquearCupoPaso` y del anti-passback: sin lugar rechaza como LLENO, sin abrir la estancia, sin generar cobro y dejando el rechazo en eventos. En pantalla, la tarjeta de cupos y el banner "LLENO · Barrera cerrada" en la entrada, y los chips y el aviso en el simulador del celular. 143 pruebas en verde, con una prueba de integración contra la base real para la liberación del cupo, y probado de punta a punta en Docker con los 5 casos de prueba (CP-07-01 a CP-07-05).
- Haré: abrir el PR de HU-07 hoy y revisar el que me toque; OBS-7 (mensaje "No se pudo conectar con el servidor") el miércoles.
- Bloqueos: ninguno.
- Pedido al equipo: Valentina, para el CA-5 de HU-08 reutiliza el conteo de estancias abiertas; HU-07 ya dejó ese puerto: `CuposDeLaSede` (en `cupo/`) devuelve la capacidad y los ocupados por tipo; se usa apenas se fusione el PR. Miguel, acuerda el umbral con ella según lo anterior y recuerda hacer `git merge develop` antes de fusionar HU-06.
**Valentina**
- Hice: creé la rama `feature/HU-08-admin-tarifas` y leí los criterios CA-1 a CA-7 de HU-08. Con lo que respondió Juan Manuel ya quedaron definidos los dos puntos técnicos: el umbral de confianza se edita en la fila `umbral_confianza` de la tabla `parametro` y los vehículos que están adentro se cuentan con las estancias sin hora de salida.
- Haré: el backend de HU-08 solo para el administrador: tarifas con la regla de que la nocturna sea menor que la diurna (salvo las motos en $0) y ninguna negativa, franjas que cubran las 24 horas sin solaparse, cupos que no queden por debajo de los vehículos que están adentro y umbral entre 0 y 1. Después, sus pruebas y la pantalla `/administracion`.
- Bloqueos: ninguno.
**Miguel**
- Hice: primer intento de HU-06 en mi rama local. Quedó con varios errores, así que lo descarté para empezar de nuevo desde `develop` actualizado.
- Haré: rehacer HU-06 siguiendo la guía del equipo.
- Bloqueos: el primer intento no se podía aprovechar; se resolvió reiniciando la rama.

### Miércoles 25 de noviembre

**Juan**
- Hice: TT-11, lectura de placas con la cámara del celular, en `feature/TT-11-camara-celular`. El botón "Leer con la cámara" del simulador toma la foto y la lee en el navegador con Tesseract.js, sin cambios en el backend. La primera versión leía la foto completa y falló con placas reales (letras falsas en la rejilla, el piso y los logos), así que ahora primero localiza la placa amarilla, rechaza las fotos con reflejo de flash y lee solo los seis caracteres (`procesadorPlaca.js`). Probado desde el celular por la red local con placas reales: carro 94 %, moto 89 %, carro de lejos 93 %; con flash pide otra foto y sin placa avisa que no la encontró. Supuesto nuevo registrado en `02-decisiones-del-grupo.md`: si el último carácter es 1/I o 0/O, decide el tipo elegido en el carril. Lint y build limpios (PR #35).
- Haré: jueves y viernes, borrador del documento de análisis A y B y estructura del manual de usuario. Revisar los PR que me asignen.
- Bloqueos: ninguno.
- Pedido al equipo: revisar el PR de TT-11 (Juan Manuel o Valentina). Miguel, TT-11 también modifica `Simulador.jsx` (botón de cámara y mensajes); tu cambio en `interpretar` no se cruza con el mío, pero haz `git merge develop` antes de fusionar HU-06.
**Juan Manuel**
- Hice: revisé y fusioné el PR #35 de TT-11 (lectura de placas con la cámara del celular).
- Haré: revisar los PR de HU-06 y HU-08 cuando se abran.
- Bloqueos: ninguno.
**Valentina**
- Hice: avancé HU-08 en mi rama local: reglas de tarifas, franjas, cupos y umbral.
- Haré: terminar la pantalla de Administración y abrir los PR.
- Bloqueos: ninguno.
**Miguel**
- Hice: HU-06, validación manual de lecturas dudosas, en `feature/HU-06-lectura-manual`. Cuando la cámara lee una placa con confianza menor que el umbral, el carril ya no decide solo: la lectura queda pendiente y el operador la confirma o la corrige desde la tarjeta "Validación manual", debajo del carril en `/entrada` y en `/salida`. La placa del operador recorre la misma cadena de reglas del carril (formato, anti-passback, cupo, ingreso y deuda), salvo el filtro de confianza, así que no se repite ninguna regla. El mismo evento se actualiza como lectura manual con el usuario que la validó, sin migraciones. La salida ahora también revisa la confianza: con una lectura dudosa la barrera no se mueve. Si la placa digitada no tiene formato válido, se avisa y la lectura sigue pendiente. Paquete nuevo `validacion/` con GET y POST `/api/validaciones`, y `UmbralConfianza` pasó a `comun/` porque ahora lo usan los dos carriles. 23 pruebas nuevas (una de integración contra la base real), 166 en total más las del PR de Juan. Lint y build limpios, PR abierto hacia `develop`, revisor Juan. También hice OBS-6: Javadoc de `NuevoCobro`.
- Haré: atender las observaciones que Juan deje en el PR de HU-06 y revisar los PR que me asignen.
- Bloqueos: ninguno. Hice `git merge develop` antes del PR, como pidió Juan; el cambio de HU-06 en `interpretar` de `Simulador.jsx` no se cruza con el de TT-11.
- Pedido al equipo: revisar el PR de HU-06 (Juan). Valentina: `UmbralConfianza` ahora está en `com.uam.parqueadero.comun`; si en HU-08 importaste `com.uam.parqueadero.entrada.UmbralConfianza`, solo cambia ese import cuando hagas `git merge develop`.

### Jueves 26 de noviembre

**Juan**
- Ausente por otras actividades académicas.
**Juan Manuel**
- Hice: revisé y fusioné los PR #37 (HU-08), #38 (OBS-7), #39 (OBS-5) y #40 (interfaces de pasarela de pagos y facturación electrónica).
- Haré: preparar el release v1.0.0 y empezar la propuesta de infraestructura.
- Bloqueos: ninguno.
**Valentina**
- Hice: terminé HU-08. La pantalla de Administración permite cambiar tarifas, franjas, cupos y el umbral de confianza. Verifiqué en Docker que se rechaza una tarifa nocturna mayor que la diurna y que los cambios válidos persisten. También cerré OBS-7, agregué las pruebas de concurrencia de OBS-5 y dejé definidas las interfaces de pasarela de pagos y facturación electrónica. Los cuatro PR (#37, #38, #39 y #40) fueron aprobados por Juan Manuel y fusionados en `develop`. Pasaron 188 pruebas en la verificación conjunta. Dejé las capturas y validé el script SQL en una base vacía.
- Haré: adjuntar el PR y las capturas a la tarjeta de HU-08, avanzar con los manuales de instalación y administración y preparar el escenario 7 para el ensayo.
- Bloqueos: ninguno.
**Miguel**
- Hice: el PR de HU-06 (#36) quedó aprobado por Juan y fusionado en `develop`.
- Haré: los diagramas a mano del documento de análisis (parte C).
- Bloqueos: ninguno.

### Viernes 27 de noviembre

**Juan**
- Ausente por otras actividades académicas.
**Juan Manuel**
- Hice: sin avances en el repositorio; el día se fue en otras materias.
- Haré: retomar la propuesta de infraestructura el sábado.
- Bloqueos: la carga de otras materias.
**Valentina**
- Hice: sin avances en el repositorio; el día se fue en otras materias.
- Haré: retomar los manuales de instalación y administración.
- Bloqueos: la carga de otras materias.
**Miguel**
- Hice: sin avances en el repositorio; el día se fue en otras materias.
- Haré: retomar los diagramas de la parte C.
- Bloqueos: la carga de otras materias.

### Sábado 28 de noviembre

**Juan**
- Hice: revisé y aprobé el PR de HU-06 (#36) después de correr la suite completa contra la base real (166 pruebas en verde). Hoy verifiqué `develop` con todo lo fusionado el jueves (HU-08, OBS-5, OBS-7 y los contratos de pasarela de pagos y facturación electrónica, PR #37 a #40): 188 pruebas en verde, lint y build del frontend limpios. Con eso queda todo el código del sprint en `develop`. Actualicé el tablero de este documento.
- Haré: ensayo de los 8 escenarios de la demo con Docker desde cero y con el celular, y de ahí las capturas del manual de usuario. Borrador del documento de análisis A y B. El domingo, la review como PO y el release v1.0.0 con Juan Manuel.
- Bloqueos: no hay fecha oficial de entrega; trabajamos con la sustentación el miércoles 2 de diciembre, así que el `.zip` debe quedar listo el martes 1.
- Pedido al equipo: desde hoy no entra código nuevo a `develop`, salvo correcciones que salgan del ensayo. Cada uno envía su parte del documento de análisis y de los manuales a más tardar el domingo.
**Juan Manuel**
- Hice: revisé y fusioné los PR #41 (tablero y dailies del Sprint 2) y #42 (arreglo de la prueba de cupo de HU-08 que encontró el ensayo).
- Haré: la review del Sprint 2 el domingo y el release v1.0.0.
- Bloqueos: ninguno.
**Valentina**
- Hice: preparé el escenario 7 (tarifa nocturna mayor que la diurna) para el ensayo y avancé los manuales de instalación y administración.
- Haré: la review del domingo.
- Bloqueos: ninguno.
**Miguel**
- Hice: avancé los diagramas a mano de la parte C.
- Haré: la review del domingo.
- Bloqueos: ninguno.

### Domingo 29 de noviembre

**Juan**
- Hice: el ensayo del sábado completo: los 8 escenarios de la demo con Docker desde cero, 28 capturas para el manual de usuario y el arreglo de una prueba de HU-08 que dependía de una base vacía (PR #42). Borrador del manual de usuario y de las secciones A.1 y A.2 del documento de análisis. Hoy, la review en vivo con el equipo: acepté HU-06 a HU-09 y TT-11, y los ajustes visuales que pedimos (ícono de cámara y moto en la vista de la sede) quedaron en `develop` el mismo día (PR #43).
- Haré: el release v1.0.0 con Juan Manuel, capturas nuevas del simulador para el manual de usuario y las secciones A.3, A.4 y B del documento de análisis.
- Bloqueos: ninguno.
- Pedido al equipo: entregar el lunes 30 las partes del documento de análisis, la propuesta de infraestructura, los manuales y la carpeta EJECUTABLE, para armar el `.zip` el martes 1.
**Juan Manuel**
- Hice: review en vivo del Sprint 2 con el equipo; revisé y fusioné el PR #43 (moto e ícono de cámara), con los ajustes que pidió la review.
- Haré: el release v1.0.0 con Juan y la propuesta de infraestructura.
- Bloqueos: ninguno.
**Valentina**
- Hice: participé en la review en vivo; el PO aceptó HU-08.
- Haré: terminar los manuales de instalación y administración y la carpeta EJECUTABLE (script SQL e icono).
- Bloqueos: ninguno.
**Miguel**
- Hice: participé en la review en vivo; el PO aceptó HU-06.
- Haré: terminar los diagramas a mano de la parte C.
- Bloqueos: ninguno.

## Review (domingo 29 de noviembre)

Recorrido en vivo con los cuatro integrantes, con la base limpia (`docker compose down -v` y `up --build`), el simulador en el computador y la cámara del celular. Se verificó cada criterio de aceptación en pantalla; los que no se pueden provocar en vivo (día operativo de madrugada, pago repetido, cobro anulado) los cubren las pruebas automáticas.

- Historias mostradas y resultado del PO:

| Historia | Criterios verificados | Resultado |
|---|---|---|
| HU-06 Validar manualmente una lectura dudosa | Lectura al 60 % a validación manual en entrada y salida; corrección con formato inválido rechazada; DEF458 corregida a DEF456 queda como lectura manual con el operador; 80 % exacto entra automático; con el umbral en 0,9, el 85 % pasa a validación (CA-1 a CA-8) | Aceptada |
| HU-07 Controlar los cupos por tipo de vehículo | Cupos precargados 40 y 20; cupo de motos en 1 con una moto adentro da LLENO sin ingreso ni cobro; los carros siguen entrando; el rechazo queda en eventos; cada salida libera su cupo (CA-1 a CA-7) | Aceptada |
| HU-08 Administrar tarifas, franjas y cupos | Rechazos de nocturna mayor que la diurna (RN-02), tarifa negativa, franjas solapadas, cupo por debajo de los ocupados y umbral 1,5; con la nocturna en $2.500 el cobro nuevo sale en $2.500 y los anteriores conservan $3.000 (CA-1 a CA-7) | Aceptada |
| HU-09 Consultar eventos y cobros | Columnas de eventos y cobros, orden del más reciente al más antiguo, filtros combinados, "No hay registros" y rango de fechas inválido; consultado como operador y como administrador (CA-1 a CA-8) | Aceptada |

- Historias del Sprint 1 repetidas en el recorrido, sin regresiones: HU-01 (normalización de `abc-123`, carro, moto, formato inválido, lectura con la cámara, anti-passback), HU-02 (cobro nocturno de $3.000, moto sin cobro, reingreso sin cobro nuevo), HU-03 (pago insuficiente rechazado, cambio, pase hasta las 5:59 a. m.), HU-04 (NO ABRE con cobro pendiente y sin ingreso, ABRE pagado y sin cobro) y HU-05 (mensaje genérico, rutas por rol, 401 sin sesión, contraseñas con BCrypt).
- Tareas técnicas: TT-11 (lectura de placas con la cámara del celular) terminada. TT-08 (release v1.0.0) pendiente al cierre de la review; se terminó ese mismo día (ver Evidencia).
- Observaciones: OBS-1 a OBS-3, OBS-5, OBS-6 y OBS-7 terminadas. En el ensayo del sábado apareció una prueba de HU-08 que dependía de una base vacía; se corrigió en el PR #42.
- Ajustes pedidos en la review: un ícono de cámara en lugar del emoji y una moto en la vista de la sede cuando se elige "Moto". Se hicieron y se fusionaron el mismo día (PR #43).
- Suite automatizada al cierre: 188 pruebas en verde (`.\mvnw clean test`).
- Los ocho escenarios mínimos de la demo funcionan de punta a punta.

## Retrospectiva

- Qué funcionó: el ensayo del sábado antes de la review, que encontró a tiempo la prueba frágil de HU-08; el recorrido en vivo por criterios de aceptación con los cuatro integrantes; y la revisión de los pull requests el mismo día, que dejó los arreglos del ensayo y de la review en `develop` en pocas horas (PR #42 y #43).
- Qué no funcionó: HU-06 y HU-08 empezaron tarde, el miércoles y el jueves, y dejaron poco margen antes del congelamiento; los dailies de varios integrantes no quedaron en el repositorio el mismo día; y los detalles visuales del simulador (emoji y carro dibujado para las motos) solo se vieron en la review.
- Acción concreta para el cierre del proyecto: cada documento de la entrega se termina el lunes 30 y lo revisa otro integrante antes de armar el `.zip` el martes 1; el miércoles, antes de exponer, se repite el ensayo de los 8 escenarios en el computador de la sustentación.

## Evidencia

- [Tablero filtrado al Sprint 2](capturas/sprint-2-tablero.png): cuatro historias terminadas en la captura del 30 de noviembre de 2026.
- [Burn-up filtrado al Sprint 2](capturas/sprint-2-burnup.png): evolución de las cuatro historias, vista de GitHub Projects del 30 de noviembre de 2026.
- Release v1.0.0 (TT-08): rama `release/1.0.0` fusionada en `main` (PR #46) y de vuelta en `develop` (PR #47); etiqueta `v1.0.0` y GitHub Release publicados. `main` tiene commits de los cuatro integrantes.
- HU-09: `capturas/s2-hu09-consultas.png`, `capturas/s2-hu09-rango-invalido.png` y `capturas/s2-hu09-pruebas.png`
- OBS-1 y OBS-2: `capturas/s2-obs1-cobro-entrada.png` y `capturas/s2-obs2-pruebas.png`
- TT-11 (cámara del celular): `capturas/s2-tt11-*.png` (carro, moto, moto tomada como carro, sin placa, foto lejana, reflejo, lectura en el PC y salida con cobro pendiente)
- Suite completa al cierre: 188 pruebas en verde con `.\mvnw clean test`
