# Fase 1 — Análisis de AeroCol

## 1. Responde por escrito

**¿Dónde viven hoy los estados `origen` y `destino`? ¿Por qué ahí y no en `SelectCiudad`?**  
Viven en `App`, porque desde ahí se filtran los vuelos y se actualiza la ruta. `SelectCiudad` solo muestra el selector y avisa qué ciudad eligió la persona.

**¿Qué más necesita recibir `ListaVuelos` para que una tarjeta sea seleccionable?**  
Necesita el id del vuelo seleccionado y la función `onSeleccionarVuelo`. Así puede marcar la tarjeta y avisar a `App` cuando alguien la elige.

**¿Qué datos necesita guardar una reserva?**  
En esta app cada reserva guarda el id, el nombre, el id del vuelo, la cantidad de pasajeros, la clase, el total y la fecha:

```js
{ id, nombre, vueloId, pasajeros, clase, total, fecha }
```

Se guarda `vueloId` para identificar el vuelo sin duplicar todos sus datos.

**¿Dónde debe vivir el estado de las reservas y por qué?**  
En `App`, porque tanto el formulario como `MisReservas` lo necesitan. Así `App` puede agregar y eliminar reservas, y guardarlas en `localStorage`.

## 2. Árbol futuro con props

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
