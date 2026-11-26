function formatoPrecio(precio) {
  return `$ ${precio.toLocaleString('es-CO')}`
}

function formatoFecha(fecha) {
  return new Date(fecha).toLocaleString('es-CO')
}

function MisReservas({ reservas, onEliminar }) {
  return (
    <section className="mis-reservas" aria-labelledby="titulo-mis-reservas">
      <h2 id="titulo-mis-reservas">Mis reservas</h2>

      {reservas.length === 0 ? (
        <p className="reservas-vacias">Aún no tienes reservas 👀</p>
      ) : (
        <ul
          className={`reservas-lista${reservas.length > 2 ? ' reservas-lista-scroll' : ''}`}
          tabIndex={reservas.length > 2 ? 0 : undefined}
        >
          {reservas.map((reserva) => (
            <li className="reserva-item" key={reserva.id}>
              <div className="reserva-detalles">
                <strong>{reserva.nombre}</strong>
                <span>Vuelo: {reserva.vueloId}</span>
                <span>Pasajeros: {reserva.pasajeros}</span>
                <span>Clase: {reserva.clase}</span>
                <span>Total: {formatoPrecio(reserva.total)}</span>
                <span>Fecha: {formatoFecha(reserva.fecha)}</span>
              </div>
              <button
                className="reserva-eliminar"
                type="button"
                onClick={() => onEliminar(reserva.id)}
                aria-label={`Eliminar reserva de ${reserva.nombre}`}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default MisReservas
