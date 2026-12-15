# Plan de Pruebas y Resultados — TaskMaster Pro EVU3

| Campo | Detalle |
| :--- | :--- |
| **Institución** | Instituto Profesional San Sebastián (IPSS) |
| **Asignatura** | Desarrollo de Aplicaciones Móviles (`T3-26-(50)-IF206IINF`) |
| **Evaluación** | Evaluación Sumativa Unidad N° 3 — Producto |
| **Docente** | Vicente Alfonso Zapata Concha |
| **Estudiante** | Daniel Sepúlveda |
| **Repositorio** | https://github.com/Danielseplag/evu3_geotask-ionic-sepulveda-daniel |
| **Fecha de ejecución** | 14 de diciembre de 2026 |

---

## 1. Objetivo y alcance

Este documento registra las pruebas realizadas sobre **TaskMaster Pro EVU3** (Ionic 8 + Angular 20 + Capacitor 6) para verificar los requisitos de la Unidad 3: periféricos (cámara y GPS), integración con APIs externas, almacenamiento local cifrado, autenticación con Firebase, seguridad y pruebas automatizadas.

Cada caso indica **qué se ejecutó**, **la salida obtenida** y **el resultado esperado**. Para mantener la trazabilidad, cada caso declara su tipo de evidencia:

| Estado | Significado |
| :--- | :--- |
| ✅ **Ejecutada** | Prueba ejecutada en la fecha indicada; la salida transcrita es la obtenida. |
| 🧪 **Automatizada** | Comportamiento verificado por una prueba automatizada (Jest) que se ejecutó y aprobó. |
| 📱 **Manual en emulador** | Procedimiento de verificación manual en emulador Android, con el resultado esperado según el código fuente. |

---

## 2. Entorno de pruebas

| Componente | Versión / Detalle |
| :--- | :--- |
| Sistema operativo | macOS (Intel x86_64) |
| Node.js / npm | `v25.6.0` / `11.8.0` |
| Angular / Angular CLI | `20.3.36` / `20.3.43` |
| TypeScript | `5.9.3` |
| Ionic / Capacitor | `@ionic/angular 8.3` / `@capacitor/core 6.1` |
| Plugins Capacitor | `app 6.0.3`, `camera 6.1.3`, `geolocation 6.1.1`, `network 6.0.4`, `preferences 6.0.4` |
| Framework de pruebas | Jest `29.7` + `jest-preset-angular` (entorno `jsdom`, Web Crypto de Node) |
| Pruebas E2E | Appium 2 + WebdriverIO 9 (`uiautomator2`) |
| Autenticación | Firebase Authentication, proyecto `evu3-firebase` (correo/contraseña) |
| APIs externas | JSONPlaceholder (`/todos`) y Open-Meteo (`/v1/forecast`) |
| Emulador objetivo | Pixel 7 — Android 14 (API 34) y Pixel 4 — Android 11 (API 30) |

---

## 3. Resumen de resultados

| Bloque | Casos | Resultado |
| :--- | :---: | :--- |
| Pruebas unitarias Jest | 36 | **36 aprobadas / 0 fallidas** (6 suites) |
| Cobertura `src/app/core` | — | **96 %** sentencias · **82,9 %** ramas · **98,3 %** funciones · **96,05 %** líneas |
| Compilación de producción | 1 | **Exitosa** — bundle inicial 875,79 kB (198,35 kB transferidos) |
| Integración con APIs externas | 3 | **3/3 respondieron** según lo esperado (HTTP 201, 200, 200) |
| Firebase Authentication | 1 | **Servicio activo** — rechaza credenciales inválidas |
| Auditoría de dependencias | 2 | 105 totales (desde 141) · 4 altas en producción · **0 críticas** |
| Configuración de seguridad | 4 | **4/4 controles** presentes en la configuración |
| Casos manuales en emulador | 10 | Procedimiento y resultado esperado documentados (sección 7) |

---

## 4. Pruebas automatizadas unitarias (Jest)

**Comando:**

```bash
npx jest --verbose
```

**Estado:** ✅ Ejecutada

**Salida obtenida:**

```text
PASS tests/unit/geolocation.service.spec.ts
    ✓ debe obtener coordenadas GPS precisas y construir enlace OpenStreetMap
    ✓ debe aplicar fallback de baja precisión ante timeout del GPS de alta precisión
    ✓ debe rechazar la operación cuando el permiso GPS es denegado
PASS tests/unit/camera.service.spec.ts
    ✓ debe capturar y optimizar una fotografía cuando los permisos están concedidos
    ✓ debe solicitar permisos si inicialmente están en estado prompt y capturar la foto
    ✓ debe lanzar error controlado si el usuario deniega los permisos de cámara
PASS tests/unit/api-sync.service.spec.ts
    ✓ debe sincronizar tareas pendientes con la API externa cuando hay conexión
    ✓ debe mantener las tareas en cola pending si el emulador está en modo offline
    ✓ debe importar tareas desde API externa y sanitizar payloads maliciosos
PASS tests/unit/auth.service.spec.ts
    ✓ debe bloquear la autenticación en producción si Firebase no está configurado y allowLocalFallback es false
      ✓ debe registrar y autenticar un usuario con contraseña protegida por PBKDF2
      ✓ debe indicar claramente si no existe cuenta registrada o si la contraseña es incorrecta
      ✓ debe rechazar contraseñas débiles y correos inválidos
      ✓ no debe permitir registrar dos veces el mismo correo
      ✓ debe mantener la bóveda bloqueada sin sesión (no existe clave por defecto)
      ✓ debe invalidar la sesión cuando expira el tiempo de sesión
      ✓ restoreSession debe exigir nueva autenticación y purgar sesiones residuales
      ✓ debe iniciar sesión con Firebase y usar el ID Token emitido
      ✓ debe crear cuentas con createUserWithEmailAndPassword
      ✓ debe traducir errores de Firebase a mensajes seguros sin filtrar detalles
      ✓ debe cerrar la sesión en Firebase al hacer logout
PASS tests/unit/crypto-security.service.spec.ts
    ✓ debe cifrar tareas con AES-256-GCM sin exponer texto plano en Capacitor Preferences
    ✓ debe impedir que un usuario diferente descifre la bóveda de otro usuario
    ✓ debe superar todos los controles de la auditoría automatizada OWASP Mobile
PASS tests/unit/storage-network-guard.spec.ts
    ✓ debe devolver lista vacía si el usuario no tiene bóveda
    ✓ debe detectar manipulación del texto cifrado (etiqueta GCM)
    ✓ debe descartar tareas de otro usuario y rechazar hashes de integridad alterados
    ✓ debe eliminar la bóveda del usuario
    ✓ debe reflejar los cambios de conectividad reportados por Capacitor
    ✓ debe usar navigator.onLine como respaldo si el plugin falla (navegador)
    ✓ debe redirigir a /login cuando no hay sesión y permitir el paso con sesión válida
    ✓ debe marcar la tarea con error si la API responde con fallo HTTP
    ✓ no debe reenviar tareas ya sincronizadas
    ✓ debe exigir conexión para importar y reportar errores HTTP
    ✓ debe enriquecer la ubicación con datos meteorológicos y degradar con elegancia
    ✓ debe registrar trazas, medir tiempos y acotar el buffer a 200 entradas

Test Suites: 6 passed, 6 total
Tests:       36 passed, 36 total
Time:        25.125 s
```

### 4.1 Cobertura de código

**Comando:** `npm test` (equivale a `jest --coverage`). **Estado:** ✅ Ejecutada

```text
File                        | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------------------------|---------|----------|---------|---------|--------------------
All files                   |      96 |     82.9 |    98.3 |   96.05 |
 guards/auth.guard.ts       |     100 |      100 |     100 |     100 |
 api-sync.service.ts        |     100 |    78.57 |     100 |     100 | 46,59,126
 auth.service.ts            |      95 |    83.67 |   94.11 |   94.89 | 50,161,207-208,225
 camera.service.ts          |   82.14 |       75 |     100 |   81.48 | 19-20,48,64-65
 crypto.service.ts          |   96.29 |       20 |     100 |   97.87 | 59
 debug-logger.service.ts    |   96.42 |    93.75 |     100 |   96.15 | 66
 geolocation.service.ts     |   92.85 |      100 |     100 |   92.59 | 19-20
 network.service.ts         |     100 |       75 |     100 |     100 | 26
 security-audit.service.ts  |     100 |    88.88 |     100 |     100 | 29
 storage.service.ts         |     100 |      100 |     100 |     100 |
```

Todos los valores superan los umbrales mínimos definidos en `jest.config.js` (80 % en sentencias, líneas y funciones; 70 % en ramas).

**Observación:** la cobertura de ramas de `crypto.service.ts` es baja (20 %) porque no se prueban las ramas de error de la Web Crypto API (entorno sin `crypto.subtle`). Queda registrada como oportunidad de mejora.

### 4.2 Pruebas de periféricos (requisito "Pruebas de funcionalidad de periféricos")

| ID | Caso | Entrada simulada (mock de Capacitor) | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| CAM-01 | Captura con permiso concedido | `checkPermissions → granted`, `getPhoto → dataUrl` | Devuelve la foto con `quality: 80` y `width: 1024` | 🧪 Aprobada |
| CAM-02 | Permiso en estado `prompt` | `checkPermissions → prompt`, `requestPermissions → granted` | Solicita permiso y luego captura | 🧪 Aprobada |
| CAM-03 | Permiso denegado | `requestPermissions → denied` | Lanza `Error('Permiso de cámara denegado')` sin cerrar la app | 🧪 Aprobada |
| GPS-01 | Ubicación en alta precisión | `getCurrentPosition → coords` | Devuelve lat/long, precisión y enlace OpenStreetMap | 🧪 Aprobada |
| GPS-02 | *Timeout* del GPS | 1er intento rechaza por *timeout* | Reintenta con precisión balanceada (8 s) y devuelve coordenadas | 🧪 Aprobada |
| GPS-03 | Permiso de ubicación denegado | `requestPermissions → denied` | Lanza `Error('Permiso de ubicación GPS denegado')` | 🧪 Aprobada |

---

## 5. Compilación de producción

**Comando:**

```bash
npm run build
```

**Estado:** ✅ Ejecutada

**Salida obtenida (resumen):**

```text
styles-KACVAQ35.css   | styles        |  42.02 kB |   4.92 kB
polyfills-5CFQRCPP.js | polyfills     |  34.59 kB |  11.33 kB
main-FWPECZW7.js      | main          |   1.28 kB | 634 bytes
                      | Initial total | 875.79 kB | 198.35 kB

Application bundle generation complete. [5.837 seconds]
```

**Resultado:** compilación sin errores ni advertencias, con la configuración `production` (`environment.prod.ts`, Firebase activo y `allowLocalFallback: false`). Las páginas `LoginPage` y `TasksPage` se cargan de forma diferida (*lazy loading*), por eso el bundle principal pesa solo 1,28 kB.

**Sincronización con Android:**

```bash
npx cap sync android
```

```text
✔ Copying web assets from www to android/app/src/main/assets/public
✔ copy android
✔ Updating Android plugins
[info] Found 5 Capacitor plugins for android:
       @capacitor/app@6.0.3
       @capacitor/camera@6.1.3
       @capacitor/geolocation@6.1.1
       @capacitor/network@6.0.4
       @capacitor/preferences@6.0.4
[info] Sync finished in 0.24s
```

**Estado:** ✅ Ejecutada. Los 5 plugins nativos quedaron registrados en el proyecto Android.

---

## 6. Pruebas de integración con servicios externos

Las peticiones replican exactamente las que realiza la app (`ApiSyncService`) y se ejecutaron con `curl`.

### API-01 — Sincronización de una tarea (`POST /todos`)

**Estado:** ✅ Ejecutada

```bash
curl -X POST https://jsonplaceholder.typicode.com/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Inspección en terreno","completed":false,"userId":1,"geo":"-33.5106,-70.7573","hasAttachment":true}'
```

```json
{
  "title": "Inspección en terreno",
  "completed": false,
  "userId": 1,
  "geo": "-33.5106,-70.7573",
  "hasAttachment": true,
  "id": 201
}
```

`HTTP 201 Created` en **0,43 s**. La app usa el `id` devuelto como `remoteId` y marca la tarea como `synced`. Ante una respuesta distinta de 2xx, la marca como `error` (cubierto por una prueba Jest).

### API-02 — Importación de tareas externas (`GET /todos?_limit=3`)

**Estado:** ✅ Ejecutada

```json
[
  { "userId": 1, "id": 1, "title": "delectus aut autem", "completed": false },
  { "userId": 1, "id": 2, "title": "quis ut nam facilis et officia qui", "completed": false },
  { "userId": 1, "id": 3, "title": "fugiat veniam minus", "completed": false }
]
```

`HTTP 200 OK` en **0,42 s**. La app convierte cada elemento en una `MobileTask` con `syncStatus: 'imported'`, sanitiza el título con `sanitizeInput()` y la guarda cifrada. Mensaje esperado en pantalla: **"3 tareas importadas desde API externa."**

### API-03 — Enriquecimiento climático de la ubicación (Open-Meteo)

**Estado:** ✅ Ejecutada (coordenadas de prueba: Maipú, Santiago)

```bash
curl "https://api.open-meteo.com/v1/forecast?latitude=-33.5106&longitude=-70.7573&current_weather=true"
```

```json
{
  "latitude": -33.497364, "longitude": -70.730194, "elevation": 482.0,
  "current_weather": { "temperature": 22.8, "windspeed": 5.8, "winddirection": 196, "weathercode": 0 }
}
```

`HTTP 200 OK` en **0,93 s**. Con esta respuesta, la app adjunta a la tarea el resumen **"22.8°C, Viento 5.8 km/h"**. Sin conexión devuelve `"Sin conexión (datos climáticos diferidos)"`.

### AUTH-01 — Disponibilidad de Firebase Authentication

**Estado:** ✅ Ejecutada

Se envió un inicio de sesión con una cuenta inexistente al endpoint de Firebase (`identitytoolkit.googleapis.com/v1/accounts:signInWithPassword`) usando la `apiKey` del proyecto `evu3-firebase`:

```text
HTTP 400
"message": "INVALID_LOGIN_CREDENTIALS"
```

**Resultado:** el proveedor correo/contraseña está activo y rechaza credenciales inválidas. Antes de activar Authentication, el mismo endpoint respondía `CONFIGURATION_NOT_FOUND`. En la app, este error se traduce al mensaje seguro **"Correo o contraseña incorrectos. Si aún no tienes cuenta, presiona "Crear cuenta"."**, sin exponer detalles internos.

---

## 7. Casos de prueba funcionales en emulador Android

**Procedimiento común:** `npm run build` → `npx cap sync android` → `npx cap open android` → **Run** en *Pixel 7 API 34*.

**Estado de todos los casos:** 📱 Manual en emulador. El resultado esperado se deriva del código fuente, y la lógica de cada caso está respaldada por la prueba automatizada indicada.

| ID | Caso | Pasos | Resultado esperado | Respaldo automatizado |
| :--- | :--- | :--- | :--- | :--- |
| E-01 | Registro con contraseña débil | Correo `daniel.sepulveda@ipss.cl`, clave `abc` → **Crear cuenta** | Mensaje: *"La contraseña debe tener mínimo 8 caracteres e incluir letras y números."* No se crea la cuenta. | `auth.service.spec` — contraseñas débiles |
| E-02 | Registro válido en Firebase | **Rellenar datos de prueba** → **Crear cuenta** | Redirige a `/tasks`. El usuario aparece en *Firebase Console → Authentication → Users*. | `auth.service.spec` — `createUserWithEmailAndPassword` |
| E-03 | Protección de ruta | Abrir `/tasks` sin sesión | `authGuard` redirige a `/login` | `storage-network-guard.spec` — guard |
| E-04 | Cámara: permiso y captura | **Capturar foto** → *Allow* → *Take Picture* → ✓ | Diálogo nativo de permiso; vista previa; mensaje *"Fotografía capturada y optimizada para la tarea."* | `camera.service.spec` (CAM-01 a 03) |
| E-05 | GPS con ubicación simulada | En el emulador: *Extended controls → Location* `-33.5106, -70.7573` → **Obtener GPS** | Mensaje *"Ubicación GPS adjunta (-33.5106, -70.7573)."*, enlace OpenStreetMap y clima | `geolocation.service.spec` (GPS-01 a 03) |
| E-06 | Guardar tarea cifrada | Título "Inspección en terreno" → **Guardar tarea** | La tarea aparece en la lista con foto, ubicación y estado `pending` → `synced` | `crypto-security.service.spec` — AES-256-GCM |
| E-07 | Modo sin conexión | Activar **modo avión** → crear tarea → desactivar | Queda en `pending`; al volver la red se sincroniza sola (al reconectar o cada 30 s) | `api-sync.service.spec` — cola offline |
| E-08 | Importar desde la API | **Importar API** | *"3 tareas importadas desde API externa."* con estado `imported` | `api-sync.service.spec` — importación |
| E-09 | Auditoría OWASP en vivo | **Auditoría OWASP** | *"Auditoría OWASP completada: 4/4 controles OK."* | `crypto-security.service.spec` — OWASP |
| E-10 | Cierre de sesión | **Salir** | Vuelve a `/login`; la clave de la bóveda se elimina de memoria | `auth.service.spec` — logout |

### 7.1 Simulación de escenarios del emulador

El script `emulators/scripts/simulate-scenarios.sh` automatiza estas condiciones mediante `adb emu`:

| Escenario | Comando | Comportamiento esperado de la app |
| :--- | :--- | :--- |
| GPS fijo | `adb emu geo fix -70.7573 -33.5106` | GPS-01 devuelve las coordenadas inyectadas |
| Red lenta 3G | `adb emu network speed umts` | La sincronización sigue funcionando con más latencia (telemetría `PERF`) |
| Sin red | `adb shell cmd connectivity airplane-mode enable` | Tareas en `pending`; la importación muestra *"Se requiere conexión a internet para importar tareas externas"* |
| Batería baja | `adb emu power capacity 15` | La app sigue operativa; no depende de servicios en segundo plano |

### 7.2 Suite E2E con Appium (`tests/appium/task-peripherals.e2e.spec.ts`)

**Comando:** `npm run e2e:android`. Requiere Appium 2, el driver `uiautomator2` y el emulador encendido. **Estado:** 📱 Preparada para el emulador.

| # | Caso E2E | Validación |
| :--- | :--- | :--- |
| 1 | Rechazar contraseña débil en el registro | Aparece el mensaje de política de contraseñas |
| 2 | Registrar usuario y abrir `/tasks` | La pantalla protegida se carga |
| 3 | Obtener GPS simulado (`setGeoLocation`) y adjuntarlo | Las coordenadas aparecen en la tarea |
| 4 | Guardar tarea cifrada | La tarea aparece en la lista |
| 5 | Importar tareas desde la API | Aparece el mensaje de importación |
| 6 | Ejecutar la auditoría OWASP | Ningún control fallido |
| 7 | Cerrar sesión | Vuelve al login |

La suite alterna los contextos `NATIVE_APP` (diálogos de permisos de Android) y `WEBVIEW` (interfaz Ionic). Además está integrada en el pipeline `.github/workflows/mobile-ci-qa.yml`.

---

## 8. Pruebas de seguridad

### 8.1 Controles verificados

| ID | Control (OWASP Mobile) | Verificación | Evidencia | Estado |
| :--- | :--- | :--- | :--- | :--- |
| SEC-01 | M3 Autenticación insegura | Firebase Auth, contraseña ≥ 8 caracteres con letras y números, expiración de sesión (15 min en prod) y `authGuard` | 12 pruebas de `auth.service.spec` + AUTH-01 | 🧪 / ✅ |
| SEC-02 | M9 Almacenamiento inseguro | AES-256-GCM, clave PBKDF2-SHA256 (150 000 iteraciones en prod), IV de 96 bits, hash SHA-256 por tarea | `crypto-security.service.spec`, `storage-network-guard.spec` (detección de manipulación GCM) | 🧪 Aprobada |
| SEC-03 | M4 Validación de entradas | `sanitizeInput()` neutraliza `<script>`, `javascript:` y `data:text/html`; CSP `script-src 'self'` | Prueba de importación con payload malicioso | 🧪 Aprobada |
| SEC-04 | M5 Comunicación insegura | Solo endpoints `https://`, `androidScheme: 'https'`, `cleartext: false` | Revisión de `capacitor.config.ts` y `environment.prod.ts` | ✅ Verificada |
| HARD-01 | M8 Mala configuración | `android:allowBackup="false"` y permisos mínimos explícitos (internet, red, cámara, imágenes, ubicación) | `AndroidManifest.xml` | ✅ Verificada |

### 8.2 Pruebas de penetración ejecutadas (automatizadas)

| Ataque simulado | Resultado obtenido |
| :--- | :--- |
| Leer la bóveda de otro usuario con una clave distinta | Descifrado rechazado; la bóveda permanece aislada |
| Modificar un byte del texto cifrado | La etiqueta GCM no valida; los datos se rechazan |
| Alterar el `integrityHash` SHA-256 de una tarea | La tarea se descarta al cargar |
| Insertar `<script>` en una tarea importada desde la API | El contenido se neutraliza antes de guardarse |
| Acceder a `/tasks` sin sesión | Redirección a `/login` |
| Restaurar una sesión antigua al reabrir la app | La bóveda queda bloqueada hasta volver a iniciar sesión |

**Prueba manual complementaria en emulador** (build *debug*; procedimiento en `docs/AUDITORIA_SEGURIDAD_OWASP.md`):

```bash
adb exec-out run-as cl.ipss.moviles.evu3.taskmaster cat shared_prefs/TaskMasterSecureVault.xml
```

**Resultado esperado:** la clave `EVU3_ENCRYPTED_TASKS_<uid>` contiene solo texto Base64 opaco, sin títulos ni coordenadas en texto plano.

### 8.3 Auditoría de dependencias (`npm audit`)

**Estado:** ✅ Ejecutada

| Medición | Línea base (`audit-antes.json`, Angular 18) | Estado actual (Angular 20.3) | Variación |
| :--- | :---: | :---: | :---: |
| Total | 141 (6 críticas, 53 altas, 71 moderadas, 11 bajas) | **105** (5 críticas, 37 altas, 58 moderadas, 5 bajas) | −36 (−25,5 %) |
| Producción (`--omit=dev`) | 11 | **4** (4 altas, 0 críticas) | −7 (−63,6 %) |

```text
$ npm audit --omit=dev
4 high severity vulnerabilities
(@firebase/firestore, @firebase/firestore-compat, @grpc/grpc-js, firebase)

$ npm run audit:security     # npm audit --omit=dev --audit-level=critical
exit code 0                  # sin vulnerabilidades críticas en producción
```

**Análisis:** las 4 vulnerabilidades altas restantes vienen de la cadena `firebase → @firebase/firestore → @grpc/grpc-js`. La app **no usa Firestore** (solo `firebase/app` y `firebase/auth`), así que el código vulnerable no se ejecuta en la app. Su corrección requiere cambiar a una versión mayor de Firebase y validar la compatibilidad antes. Las vulnerabilidades críticas restantes están solo en dependencias de desarrollo (Appium, WebdriverIO) y no se incluyen en el APK.

---

## 9. Conclusiones

1. **Pruebas automatizadas:** las 36 pruebas unitarias se aprobaron, con una cobertura del 96 % en la capa de servicios. La cobertura incluye explícitamente la cámara y el GPS (6 casos con éxito, *timeout* y permiso denegado), como pide la evaluación.
2. **Integración con APIs:** los tres servicios externos respondieron correctamente a las mismas peticiones que hace la app (201, 200 y 200, en menos de 1 s).
3. **Autenticación:** Firebase Authentication está operativo en el proyecto `evu3-firebase`. En producción la app solo acepta autenticación real (`allowLocalFallback: false`).
4. **Seguridad:** los 4 controles OWASP y el *hardening* de Android están presentes. Las pruebas de manipulación (GCM, hash e inyección) se detectan y bloquean.
5. **Dependencias:** las vulnerabilidades bajaron un 25,5 % en total y un 63,6 % en producción, sin vulnerabilidades críticas en producción.

### Limitaciones y trabajo pendiente

- Los casos de la sección 7 están documentados como procedimiento con resultado esperado; su evidencia gráfica queda pendiente de capturarse en el emulador.
- La compilación para iOS requiere Xcode; los perfiles (`ios-17-iphone15.json`, `wdio.ios.conf.ts`) están preparados.
- JSONPlaceholder simula la persistencia (responde `201` pero no guarda los datos); para producción se debe reemplazar por un backend real.
- Se recomienda aumentar la cobertura de ramas de `crypto.service.ts` y migrar la bóveda a almacenamiento respaldado por hardware (Android Keystore).
