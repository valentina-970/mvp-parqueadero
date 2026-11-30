# Manual de administración · MVP Parqueadero

**Universidad Autónoma de Manizales** · Facultad de Ingeniería<br>
**Asignatura:** Ingeniería de Software II · **Docente:** Diana Henao<br>
**Equipo:** Juan Camilo Orozco Londoño, Juan Manuel Atehortua, Miguel Ángel López Betancur y Valentina Salazar Cabra.<br>
**Versión del aplicativo:** [v1.0.0](https://github.com/valentina-970/mvp-parqueadero/releases/tag/v1.0.0).

## 1. Roles y usuarios iniciales

| Rol | Permisos |
|---|---|
| Operador | Atiende los carriles, confirma o corrige lecturas, registra pagos en efectivo y consulta el historial. |
| Administrador | También accede a Administración para gestionar tarifas, franjas, cupos y el umbral de confianza. |

Al arrancar, el backend usa `ADMIN_USUARIO`, `ADMIN_CONTRASENA`, `OPERADOR_USUARIO` y `OPERADOR_CONTRASENA` del `.env` para crear, si no existen, los usuarios iniciales con sus roles. El servicio omite la creación si falta la clave y guarda las contraseñas como hashes BCrypt. **Cambiar la clave en `.env` después de crear el usuario no cambia su contraseña almacenada.** El MVP no incluye un panel de altas, bajas ni restablecimiento; para una instalación ya en uso coordine el procedimiento con el responsable técnico y no borre el volumen para cambiar una clave.

Abra la aplicación, inicie sesión con la cuenta administradora y seleccione **Administración** en la barra superior. El rol operador no ve esta opción y la API rechaza su acceso.

## 2. Tarifas y franjas

En **Tarifas**, edite los valores diurno y nocturno del tipo de vehículo y pulse **Guardar** en ese bloque. No se admiten valores negativos ni una tarifa nocturna igual o mayor a la diurna; para moto se admite que ambas estén en cero. Un cambio aplica a cobros nuevos y no modifica los ya registrados.

![Rechazo de la tarifa nocturna en el aplicativo](capturas/administracion-rn02.png)

*Figura 1. El sistema rechaza una tarifa nocturna mayor que la diurna (RN-02). Captura del ensayo del equipo.*

En **Horarios de las franjas**, edite inicio y fin de cada franja. Deben cubrir todo el día sin huecos ni solapamientos. Guarde ese bloque por separado.

<!-- pagina -->

## 3. Cupos y umbral

En **Cupos por tipo**, revise la cantidad de vehículos ocupando el parqueadero. Escriba la capacidad de cada tipo y pulse **Guardar**. La capacidad no puede quedar por debajo de los vehículos ya adentro. Si un tipo se llena, su carril muestra **LLENO**; al confirmarse una salida se libera ese lugar.

En **Umbral de confianza**, indique un valor entre 0 y 1 y guarde. Las lecturas con confianza **menor** al umbral quedan pendientes de validación manual. Una lectura con confianza igual al umbral sigue el flujo automático.

![Capacidad actual, ocupación y umbral](capturas/administracion-cupos-umbral.png)

*Figura 2. Cupos por tipo y umbral en el aplicativo. Captura del ensayo del equipo.*

## 4. Respaldar y probar una restauración

Ejecute los comandos desde la carpeta con `docker-compose.yml`. Si cambió `POSTGRES_USER` o `POSTGRES_DB`, reemplace `parqueadero_user` y `parqueadero` por los valores de su instalación. Guarde la copia en un lugar protegido: contiene datos del parqueadero.

```powershell
docker compose exec -T db pg_dump -U parqueadero_user -d parqueadero -Fc -f /tmp/parqueadero.dump
docker compose cp db:/tmp/parqueadero.dump .\parqueadero.dump
```

Compruebe que el archivo se copió. Para probar la recuperación, use una base nueva, sin sobrescribir la operativa:

```powershell
docker compose cp .\parqueadero.dump db:/tmp/parqueadero-restaurar.dump
docker compose exec -T db createdb -U parqueadero_user parqueadero_restauracion
docker compose exec -T db pg_restore --exit-on-error --no-owner -U parqueadero_user `
  -d parqueadero_restauracion /tmp/parqueadero-restaurar.dump
docker compose exec -T db psql -U parqueadero_user -d parqueadero_restauracion `
  -c "SELECT count(*) FROM tarifa;"
```

Si esa base de prueba ya existe, use otro nombre para probar sobre una base vacía. Verifique que se recuperaron los datos que espera antes de planear la restauración operativa.

<!-- pagina -->

## 5. Revisar y limpiar logs

Para consultar los errores recientes o seguir la salida en directo:

```powershell
docker compose logs --tail 100 backend db frontend
docker compose logs -f backend
```

Salga del seguimiento con `Ctrl+C`. Revise primero el error y exporte lo que necesite para soporte. Para evitar que se acumulen logs, configure rotación. Ejemplo de `docker-compose.override.yml` guardado junto al archivo principal:

```yaml
services:
  backend:
    logging: &rotacion
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
  frontend:
    logging: *rotacion
  db:
    logging: *rotacion
```

Aplique la configuración en una ventana de mantenimiento, después de respaldar:

```powershell
docker compose -f docker-compose.yml -f docker-compose.override.yml up -d --force-recreate
```

Se recrean los contenedores y se renuevan sus logs; la base permanece en el volumen. No elimine el volumen para limpiar logs y no borre manualmente los archivos internos de Docker.

## 6. Actualizar a otra versión

1. Respalde la base y conserve una copia privada de `.env`. Lea las notas de la nueva versión y compare su `.env.example` para saber si hay variables nuevas.
2. Si usa Git, verifique que no hay cambios locales, ejecute `git fetch --tags` y seleccione el tag aprobado. Si usa el paquete, prepare la nueva carpeta y detenga la instalación anterior antes de levantar otra con los mismos nombres de contenedor. Para conservar la base con un paquete nuevo, mantenga el mismo nombre de proyecto y el volumen, o migre desde el respaldo validado.
3. Ejecute `docker compose up -d --build`. Verifique servicios, salud, login, cupos y operación de la caja. Si falla, revise los logs y las migraciones antes de volver a la versión anterior; una migración incompatible puede requerir restaurar un respaldo. No ejecute `down -v` como parte de una actualización.

**Referencias**

Docker. (s. f.). [*JSON File logging driver*](https://docs.docker.com/engine/logging/drivers/json-file/).

PostgreSQL Global Development Group. (s. f.-a). [*pg_dump*](https://www.postgresql.org/docs/16/app-pgdump.html).

PostgreSQL Global Development Group. (s. f.-b). [*pg_restore*](https://www.postgresql.org/docs/16/app-pgrestore.html).
