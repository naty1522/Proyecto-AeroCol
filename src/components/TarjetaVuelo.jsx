function formatoPrecio(precio){

  return `$ ${precio.toLocaleString('es-CO')}`
   
}

function TarjetaVuelo({ vuelo, seleccionada, onSeleccionar }) {
  return (
    <li>
      <button
        type="button"
        className={`tarjeta${seleccionada ? ' seleccionada' : ''}`}
        aria-pressed={seleccionada}
        onClick={onSeleccionar}
      >
        <strong>🛩️ {vuelo.avion}</strong>
        <span>🕐 {vuelo.hora}</span>
        <b>{formatoPrecio(vuelo.precio)}</b>
        {seleccionada && <span className="etiqueta-seleccion">Seleccionado</span>}
      </button>
    </li>
  )
}

export default TarjetaVuelo