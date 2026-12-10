# Andén — tu tarjeta, tu línea, tu tiempo

App móvil para gestionar la tarjeta del Metro de Santo Domingo: saldo, recargas, historial y estado de las líneas, con una vista para pasajeros y otra para el administrador.

Proyecto final de **Desarrollo de Tecnologías Móviles** — Ingeniería de Software, UNAD (Bonao).
*Proyecto académico: no es una app oficial del Metro. Tarjetas, saldos y pagos son simulados.*

**Tecnología:** React Native + Expo (JavaScript), React Navigation y AsyncStorage. El mismo código corre en Android con **Expo Go** y en el navegador, y la versión web se publica en **GitHub Pages**.

---

## 1. Cómo correrla en tu PC

Necesitas **Node.js 20 o más nuevo** (`node -v`).

```bash
npm install          # instala las librerías (crea la carpeta node_modules)
npx expo start       # inicia el servidor de desarrollo
```

- **En el teléfono:** instala **Expo Go** (actualizado), escanea el QR que sale en la terminal y la app abre en el teléfono.
- **En el navegador:** presiona `w` en la terminal. Se abre en `http://localhost:8081/anden`.

### Cuentas de prueba

| Rol | Usuario | Contraseña |
|---|---|---|
| Pasajero | `victor` | `1234` |
| Pasajero | `melissa` | `1234` |
| Pasajero (tarjeta bloqueada) | `antony` | `1234` |
| Administrador | `admin` | `admin` |

También puedes crear una cuenta nueva. Siempre se crea como pasajero, con una tarjeta en RD$ 0.

---

## 2. Cómo publicarla en GitHub Pages

La publicación es automática: el archivo `.github/workflows/publicar.yml` construye la versión web y la sube cada vez que haces `git push` a la rama `main`.

1. En GitHub crea un repositorio vacío llamado **`anden`**. El nombre tiene que ser exactamente ese, porque `app.json` tiene `"baseUrl": "/anden"`.
2. En la carpeta del proyecto ejecuta:
   ```bash
   git init
   git add .
   git commit -m "Andén: app completa"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/anden.git
   git push -u origin main
   ```
3. En GitHub entra a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.
4. En la pestaña **Actions** espera a que "Publicar en GitHub Pages" termine en verde (1–3 min).
5. La app queda en **`https://TU_USUARIO.github.io/anden/`**. Ábrela en el teléfono y, desde el menú del navegador, elige "Agregar a pantalla de inicio".

Si quieres otro nombre de repositorio, cambia también `"baseUrl"` en `app.json` a `"/nombre-del-repo"`.

Para revisar la versión web en tu PC antes de subirla: `npm run build:web`. Eso la genera en la carpeta `dist/`.

---

## 3. Cómo funciona (en 4 ideas)

1. **`App.js` decide qué se ve.** Si no hay sesión, muestra Iniciar sesión y Crear cuenta. Si la cuenta es de pasajero, muestra sus 5 pestañas, y si es de administrador, sus 2 pestañas. Un pasajero nunca puede llegar a las pantallas del admin porque esa navegación ni siquiera se carga para él (RNF de seguridad).
2. **`AppContext` es el "cerebro".** Guarda usuarios, tarjetas, movimientos y líneas, y tiene las acciones: `iniciarSesion`, `recargar`, `cambiarEstadoTarjeta`, `actualizarLinea`... Las pantallas no cambian datos por su cuenta, sino que llaman a esas acciones.
3. **AsyncStorage guarda todo en el teléfono.** Cada vez que algo cambia se guarda, así que al cerrar y abrir la app el saldo, el historial y el estado de las líneas siguen igual. En la web, AsyncStorage usa el almacenamiento del navegador.
4. **`TemaContext` maneja el tema oscuro y el claro.** Al principio sigue el tema del teléfono, y el usuario lo puede cambiar en Perfil (el admin, con el ícono de sol/luna).

Ejemplo, el flujo de recarga:
`Inicio → botón Recargar → elige 10 viajes → Pagar` → `recargar()` en AppContext suma RD$ 600 a la tarjeta y agrega el movimiento → se guarda → pantalla **Comprobante** → al volver, Inicio muestra el nuevo saldo y el Historial muestra la recarga.

---

## 4. Qué hace cada archivo

### Raíz
| Archivo | Qué hace |
|---|---|
| `App.js` | Punto de entrada. Envuelve la app con el tema y los datos, y elige la navegación según la sesión y el rol. En la web centra la app con ancho de teléfono. |
| `index.js` | Registra `App` como componente principal (lo genera Expo). |
| `app.json` | Configuración de Expo: nombre "Andén", íconos, tema automático y `baseUrl` para GitHub Pages. |
| `package.json` | Lista de librerías y comandos (`start`, `web`, `build:web`). |
| `.github/workflows/publicar.yml` | Publica la versión web en GitHub Pages con cada `git push`. |
| `assets/` | Ícono de la app y favicon de la web. |

### `src/datos`
| Archivo | Qué hace |
|---|---|
| `datosIniciales.js` | Datos de prueba (4 usuarios, 3 tarjetas, movimientos y las 3 líneas con sus estaciones) y los precios: `PRECIO_VIAJE = 60` y `PRECIO_INTEGRADO = 120`. |

### `src/contexto` (estado global)
| Archivo | Qué hace |
|---|---|
| `AppContext.js` | Carga y guarda los datos con AsyncStorage, maneja la sesión y tiene todas las acciones de pasajero y administrador. |
| `TemaContext.js` | Tema oscuro y claro: da los colores `c` a todas las pantallas y la función `alternarTema`. |

### `src/navegacion`
| Archivo | Qué hace |
|---|---|
| `NavegacionAuth.js` | Pila sin sesión: Login ↔ Registro. |
| `NavegacionPasajero.js` | Barra de 5 pestañas (Inicio, Historial, Líneas, Rutas, Perfil). La pestaña Inicio tiene su propia pila: Inicio → Recargar → Comprobante. |
| `NavegacionAdmin.js` | Barra de 2 pestañas (Líneas, Usuario). La pestaña Usuario tiene la pila Lista → Detalle. |
| `estiloPestanas.js` | Colores e íconos compartidos de la barra inferior. |

### `src/pantallas` (las 9 pantallas del documento + 2 de apoyo)
| # | Archivo | Qué hace |
|---|---|---|
| 1 | `auth/LoginPantalla.js` | Iniciar sesión con usuario o correo. Los botones de Google, Facebook y Apple están simulados. |
| 1 | `auth/RegistroPantalla.js` | Crear cuenta y vincular la tarjeta con su número de 10 dígitos. Valida correo, contraseñas iguales y que no se repitan el usuario ni la tarjeta. |
| 2 | `pasajero/InicioPantalla.js` | Saludo, tarjeta con saldo en pesos y en viajes, aviso de poco saldo, botón Recargar, aviso de líneas con incidencia y último viaje. |
| 3 | `pasajero/RecargarPantalla.js` | 5, 10 o 20 viajes, o monto libre (RD$ 60 a RD$ 5,000), método de pago, agregar tarjeta (solo guarda los últimos 4 dígitos), resumen y pago simulado. |
| — | `pasajero/ComprobantePantalla.js` | Comprobante de la recarga: código, fecha, método y nuevo saldo. |
| 4 | `pasajero/HistorialPantalla.js` | Viajes y recargas agrupados por día (Hoy, Ayer...), con filtro Todo / Viajes / Recargas. |
| 5 | `pasajero/LineasPantalla.js` | Estado de Línea 1, Línea 2 y Teleférico, con su motivo. También exporta `TarjetaLinea` e `IconoLinea`, que reutiliza el admin. |
| 6 | `pasajero/RutasPantalla.js` | Estaciones de cada línea en forma de recorrido, trasbordos y tarifas (RD$ 60 / RD$ 120). |
| 7 | `pasajero/PerfilPantalla.js` | Datos editables, tarjeta vinculada, bloquear por pérdida, cambiar tema, **modo demostración** (simular un viaje y restablecer datos) y cerrar sesión. |
| 8 | `admin/PanelLineasPantalla.js` | Elige una línea, cambia su estado, escribe el motivo, ve la vista previa de "así lo verán los pasajeros" y publica el aviso. |
| 9 | `admin/UsuariosPantalla.js` | Busca pasajeros por nombre, usuario o últimos dígitos de la tarjeta. |
| — | `admin/UsuarioDetallePantalla.js` | Tarjeta, saldo y movimientos del pasajero, y botón para bloquear o desbloquear la tarjeta. |

### `src/componentes` (piezas reutilizables)
| Archivo | Qué hace |
|---|---|
| `Pantalla.js` | Contenedor de cada pantalla: respeta la barra de estado, pone el fondo del tema y permite scroll. |
| `Encabezado.js` | Título grande, subtítulo, flecha de volver y un elemento a la derecha. |
| `Boton.js` | Botón con variantes de color (primario, invertido, peligro, contorno...) y estado "cargando". |
| `Campo.js` | Campo de texto con su etiqueta. En los de contraseña muestra un ícono de ojo para ver u ocultar lo que se escribe. |
| `Etiqueta.js` | Pastillas de estado: Operando, Con demoras, Detenida, Activa, Bloqueada, Admin. |
| `Segmentado.js` | Grupo de opciones con una activa en verde (filtros, líneas, estados). |
| `TarjetaMetro.js` | La tarjeta verde con el saldo y los viajes restantes. Se pone gris si está bloqueada. |
| `Caja.js` | Recuadro para agrupar información, y `FilaDato` para las filas "etiqueta — valor". |
| `FilaMovimiento.js` | Una fila del historial (viaje o recarga). |
| `Logo.js` | Logo "ANDÉN" hecho con texto e ícono. |
| `AccionesAdmin.js` | Esquina del admin: etiqueta Admin, cambiar tema y cerrar sesión. |

### `src/utils` y `src/tema`
| Archivo | Qué hace |
|---|---|
| `utils/formato.js` | Formatea dinero (`RD$ 1,200`), fechas, horas ("8:40 a.m."), "Hoy - 7 DIC", oculta el número de tarjeta (`*****5131`) y agrupa movimientos por día. |
| `utils/estados.js` | Texto y color de cada estado de línea y de tarjeta. |
| `utils/avisos.js` | Mensajes y confirmaciones que funcionan igual en el teléfono y en la web. |
| `tema/colores.js` | Paleta del tema oscuro y del claro tomada del diseño en Figma. |

---

## 5. Requisitos del documento y dónde se cumplen

| Requisito | Dónde |
|---|---|
| RF-01 Registrarse e iniciar sesión | `LoginPantalla`, `RegistroPantalla`, `iniciarSesion` / `registrar` en `AppContext` |
| RF-02 Pantallas según el rol | `App.js` (elige `NavegacionPasajero` o `NavegacionAdmin`) |
| RF-03 Saldo en pesos y en viajes | `TarjetaMetro` (`saldo / PRECIO_VIAJE`) |
| RF-04 Recarga con pago simulado | `RecargarPantalla`, `ComprobantePantalla`, `recargar()` |
| RF-05 Historial de viajes y recargas | `HistorialPantalla` |
| RF-06 Estado de líneas y estaciones | `LineasPantalla`, `RutasPantalla` |
| RF-07 Admin cambia el estado y publica el aviso | `PanelLineasPantalla`, `actualizarLinea()`. El aviso sale en Inicio y en Estado de líneas. |
| RF-08 Admin bloquea y desbloquea tarjetas | `UsuarioDetallePantalla`, `cambiarEstadoTarjeta()` |
| RNF: datos guardados al cerrar la app | AsyncStorage en `AppContext` y `TemaContext` |
| RNF: interfaz sencilla y botones grandes | Botones de 50 px de alto, textos de 15–28 px |
| RNF: un pasajero no entra al admin | La navegación del admin solo existe con rol `admin` |

## 6. Para la presentación

- Entra como `admin` y cambia la Línea 1 a "Con demoras". Luego cierra sesión, entra como `victor` y el aviso aparece en Inicio.
- En **Perfil → Modo demostración**, "Simular un viaje" descuenta un pasaje como si pasaras por el torniquete, y "Restablecer datos de prueba" deja todo como al principio.
# Anden-ProyectoFinal
