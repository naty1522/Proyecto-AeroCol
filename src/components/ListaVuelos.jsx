import TarjetaVuelo from './TarjetaVuelo'

function ListaVuelos({
  vuelos,
  nombreOrigen,
  nombreDestino,
  vueloSeleccionado,
  onSeleccionarVuelo,
  orden,
  onCambiarOrden,
}) {
  return (
    <section className="lista">
      <h2>🛫 {vuelos.length} vuelo{vuelos.length !== 1 ? 's' : ''} · {nombreOrigen} →{' '}
        {nombreDestino}</h2>
      <label className="orden-control" htmlFor="orden-vuelos">
        Ordenar por
        <select
          id="orden-vuelos"
          value={orden}
          onChange={(event) => onCambiarOrden(event.target.value)}
        >
          <option value="precio-asc">Precio: menor a mayor</option>
          <option value="precio-desc">Precio: mayor a menor</option>
          <option value="hora">Hora de salida</option>
          <option value="avion">Avión (A–Z)</option>
        </select>
      </label>
      <ul>
        {vuelos.map((v) => (
          <TarjetaVuelo
            key={v.id}
            vuelo={v}
            seleccionada={vueloSeleccionado === v.id}
            onSeleccionar={() => onSeleccionarVuelo(v.id)}
          />
        ))}
      </ul>
    </section>
  )
}

export default ListaVuelos