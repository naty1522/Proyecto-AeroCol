# ✈️ AeroCol — Reserva tu vuelo

## Proyecto Final

AeroCol permite buscar vuelos por origen y destino, seleccionar una opción y reservarla con pasajeros y clase. Las reservas se guardan en el navegador, se pueden revisar o eliminar, y el catálogo permite ordenar los vuelos y consultar el detalle seleccionado.

El análisis y las respuestas de la Fase 1 están en [`docs/analisis-proyecto-final.md`](./docs/analisis-proyecto-final.md).


## Funcionalidades

### F1 — Formulario de reserva

- Al elegir una tarjeta aparece el detalle del vuelo y el formulario.
- Permite ingresar el nombre, ajustar la cantidad de pasajeros (mínimo 1) y elegir una clase.
- El total se actualiza al instante:

  `precio del vuelo × pasajeros × factor de clase`

| Clase | Factor |
| --- | ---: |
| Económica | ×1 |
| Ejecutiva | ×1.6 |
| Primera | ×2.4 |

- No se puede reservar con el nombre vacío.
- Al confirmar, aparece un mensaje de éxito.

### F2 — Mis reservas

- Cada reserva muestra nombre, vuelo, pasajeros, clase, total y fecha.
- Se puede eliminar una reserva individualmente.
- Si no hay reservas, se muestra “Aún no tienes reservas”.
- Las reservas se guardan en `localStorage` y permanecen después de recargar la página.
- Cuando hay más de dos reservas, la lista tiene desplazamiento propio.

### F3 — Catálogo inteligente

- Permite ordenar por precio ascendente, precio descendente, hora de salida o avión (A–Z).
- Al seleccionar un vuelo, la tarjeta queda resaltada y el formulario muestra el detalle del vuelo.
- Al cambiar la ruta se limpia el vuelo seleccionado; la preferencia de orden se conserva.


## Árbol de componentes

```text
App (origen, destino, vueloSeleccionado, orden, reservas)
├── Header (aerolinea, eslogan)
├── SelectorRuta (origen, destino, ciudades, ciudadesDestino, onOrigen, onDestino)
│   ├── SelectCiudad (label, value, ciudades, onCambio) — origen
│   └── SelectCiudad (label, value, ciudades, onCambio) — destino
├── ListaVuelos (vuelos, nombres de ruta, vueloSeleccionado, onSeleccionarVuelo, orden, onCambiarOrden)
│   └── TarjetaVuelo ×N (vuelo, seleccionada, onSeleccionar)
├── FormularioReserva (vuelo, onReservar; aparece al elegir un vuelo)
├── MisReservas (reservas, onEliminar)
└── Footer (anio)
```

### Responsabilidades y props principales

- **App** conserva los estados compartidos: origen, destino, vuelo seleccionado, orden y reservas. Filtra y ordena los vuelos, persiste las reservas y entrega datos y funciones a los componentes.
- **SelectorRuta** recibe las ciudades y los valores de origen/destino; notifica los cambios mediante `onOrigen` y `onDestino`.
- **SelectCiudad** muestra un selector controlado y comunica el código elegido mediante `onCambio`.
- **ListaVuelos** recibe los vuelos, los nombres de la ruta, el vuelo seleccionado, el orden y sus funciones de cambio.
- **TarjetaVuelo** recibe el vuelo, `seleccionada` y `onSeleccionar`.
- **FormularioReserva** recibe `vuelo` y `onReservar`; mantiene localmente los datos del formulario.
- **MisReservas** recibe `reservas` y `onEliminar`.
- **Header** y **Footer** reciben los textos y el año que muestran.

## Fase 1 — Análisis de la app

### ¿Dónde viven hoy los estados `origen` y `destino`? ¿Por qué ahí y no en `SelectCiudad`?

Viven en `App`, porque se necesitan para filtrar los vuelos, construir la ruta visible y excluir el origen del selector de destino. `SelectCiudad` solo representa un control de entrada; mantener allí el estado impediría que el resto de la app reaccionara directamente a los cambios.

### ¿Qué más necesita recibir `ListaVuelos` para que una tarjeta sea seleccionable?

Además de los datos del vuelo, recibe el identificador seleccionado (`vueloSeleccionado`) y una función (`onSeleccionarVuelo`). `TarjetaVuelo` usa esos props para resaltar la selección y avisar a `App` cuando se hace clic.

### ¿Qué datos necesita guardar una reserva?

Cada reserva guarda `id`, `nombre`, `vueloId`, `pasajeros`, `clase`, `total` y `fecha`. Se guarda `vueloId` para identificar el vuelo sin duplicar todos sus datos.

```js
{ id, nombre, vueloId, pasajeros, clase, total, fecha }
```

### ¿Dónde debe vivir el estado de las reservas y por qué?

Debe vivir en `App`, porque tanto `FormularioReserva` como `MisReservas` necesitan compartirlo. Así `App` puede agregar y eliminar reservas y persistirlas en `localStorage`. `FormularioReserva` conserva localmente el nombre, los pasajeros y la clase que todavía se están editando.

## Fase 2 — Implementación y conceptos

### F1 — Formulario de reserva

#### ¿Dónde viven los estados del formulario?

`nombrePasajero`, `pasajeros`, `clase` y `reservaConfirmada` viven en `FormularioReserva`. Son propios de ese formulario y no hacen falta en otros componentes.

#### ¿Por qué el total no es otro estado?

Se deriva de `vuelo.precio`, la cantidad de pasajeros y el factor de la clase seleccionada. Calcularlo durante el render mantiene el total actualizado y evita duplicar datos que podrían quedar desincronizados.

#### ¿Qué prop nueva recibe `TarjetaVuelo`?

Recibe `onSeleccionar`, que permite avisar a `App` cuando ocurre un clic. `App` guarda el vuelo seleccionado y se lo pasa a la lista para mostrar la selección y al formulario para presentar el detalle.

### F2 — Mis reservas y persistencia

#### ¿Por qué no se usa `push`?

`push` mutaría el array existente. En cambio, `setReservas` crea una lista nueva con `[...actuales, reservaConId]`, lo que permite a React detectar el cambio y renderizarlo de forma predecible. Para eliminar se crea otra lista con `filter`.

#### ¿Qué ocurriría sin `localStorage`?

Al recargar la página, el estado de React volvería a su valor inicial y se perderían las reservas de esa sesión.

#### ¿Dónde se guarda el estado y por qué?

`App` inicializa las reservas con `useState(cargarReservas)` y las persiste en un `useEffect` con `JSON.stringify`. Así, el estado se mantiene centralizado y `MisReservas` recibe la lista y la función de eliminación mediante props. Cada reserva recibe un identificador y una fecha al crearse.

### F3 — Ordenamiento y detalle

#### ¿Por qué se ordena una copia?

`.sort()` modifica el array original. Se ordena `[...vuelosEncontrados]` para no alterar `VUELOS` ni los datos originales importados.

#### ¿Qué ocurre al cambiar la ruta?

Se limpia el vuelo seleccionado para evitar mantener un vuelo de otra ruta; el estado `orden` permanece en `App`, por lo que la preferencia de orden se conserva.

#### ¿Cómo avisa la tarjeta a `App`?

`ListaVuelos` entrega a cada `TarjetaVuelo` una función `onSeleccionar`. Al ejecutarla, `App` guarda el id y actualiza la tarjeta resaltada y el detalle del formulario.

## Ejemplo de cálculo

El vuelo `v4` es un ATR 72 de Medellín (MDE) a Bogotá (BOG), con precio de **$260.000** por pasajero. Para 2 pasajeros en clase Ejecutiva:

`260.000 × 2 × 1.6 = $832.000`



### Criterio de aceptación

Ejecutar sin errores:

```bash
npm run lint
npm run build
```



## Fase 4 — Ejecutar y documentar

### Instalación y desarrollo

#### ¿Cómo se instalan las dependencias?

Instala las dependencias (solo la primera vez):

```bash
npm install
```

#### ¿Cómo se inicia el servidor de desarrollo?

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Otros comandos disponibles:

```bash
npm run lint
npm run build
npm run preview
```

### Decisión de diseño

#### ¿Dónde debe vivir el estado compartido?

El estado que comparten varias partes de la aplicación vive en `App`: las rutas, la selección, el orden y las reservas. Los campos que solo usa el formulario permanecen dentro de `FormularioReserva`, mientras que el total se calcula a partir de esos datos. Esta separación evita duplicar estado y permite que los componentes se comuniquen mediante props y funciones explícitas. La interfaz coloca vuelos y búsqueda a la izquierda y las reservas a la derecha en pantallas amplias, y apila las secciones en pantallas estrechas.

