import { useState } from 'react'
import { CLASES } from '../data/vuelos.js'

function formatoPrecio(precio) {
  return `$ ${precio.toLocaleString('es-CO')}`
}

function FormularioReserva({ vuelo, onReservar }) {
  const [nombrePasajero, setNombrePasajero] = useState('')
  const [pasajeros, setPasajeros] = useState(1)
  const [clase, setClase] = useState(CLASES[0].id)
  const [reservaConfirmada, setReservaConfirmada] = useState(false)
  const claseSeleccionada = CLASES.find((opcion) => opcion.id === clase)
  const total = vuelo.precio * pasajeros * claseSeleccionada.factor

  function reservar(event) {
    event.preventDefault()
    if (!nombrePasajero.trim()) {
      return
    }

    onReservar({
      nombre: nombrePasajero.trim(),
      vueloId: vuelo.id,
      pasajeros,
      clase: claseSeleccionada.nombre,
      total,
      fecha: new Date().toISOString(),
    })
    setReservaConfirmada(true)
  }

  return (
    <section className="reserva" aria-labelledby="titulo-reserva">
      <h2 id="titulo-reserva">Reserva tu vuelo</h2>

      <div className="reserva-vuelo">
        <strong>{vuelo.origen} → {vuelo.destino}</strong>
        <span>{vuelo.avion} · {vuelo.hora}</span>
        <span>Precio por pasajero: {formatoPrecio(vuelo.precio)}</span>
      </div>

      <form
        className="formulario-reserva"
        onSubmit={reservar}
      >
        <label className="reserva-campo" htmlFor="nombre-pasajero">
          Nombre del pasajero
          <input
            id="nombre-pasajero"
            type="text"
            autoComplete="name"
            value={nombrePasajero}
            onChange={(event) => {
              setNombrePasajero(event.target.value)
              setReservaConfirmada(false)
            }}
            required
          />
        </label>

        <div className="reserva-campo">
          <span id="cantidad-pasajeros-label">Cantidad de pasajeros</span>
          <div
            className="pasajeros-control"
            role="group"
            aria-labelledby="cantidad-pasajeros-label"
          >
            <button
              type="button"
              onClick={() => {
                setPasajeros((actuales) => Math.max(1, actuales - 1))
                setReservaConfirmada(false)
              }}
              disabled={pasajeros <= 1}
              aria-label="Disminuir pasajeros"
            >
              −
            </button>
            <output aria-live="polite">{pasajeros}</output>
            <button
              type="button"
              onClick={() => {
                setPasajeros((actuales) => actuales + 1)
                setReservaConfirmada(false)
              }}
              aria-label="Aumentar pasajeros"
            >
              +
            </button>
          </div>
        </div>

        <fieldset className="reserva-clases">
          <legend>Clase</legend>
          <div className="clases-opciones">
            {CLASES.map((opcion) => (
              <label className="clase-opcion" key={opcion.id}>
                <input
                  type="radio"
                  name="clase"
                  value={opcion.id}
                  checked={clase === opcion.id}
                  onChange={(event) => {
                    setClase(event.target.value)
                    setReservaConfirmada(false)
                  }}
                />
                <span>{opcion.nombre} ×{opcion.factor}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className="reserva-total" aria-live="polite">
          Total: <strong>{formatoPrecio(total)}</strong>
        </p>
        <button
          className="reserva-boton"
          type="submit"
          disabled={!nombrePasajero.trim()}
        >
          ✅ Reservar
        </button>
        {reservaConfirmada && (
          <p className="reserva-confirmacion" role="status">
            Reserva realizada para {nombrePasajero.trim()}.
          </p>
        )}
      </form>
    </section>
  )
}

export default FormularioReserva
