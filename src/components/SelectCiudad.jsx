function SelectCiudad({ label, value, ciudades, onCambio }) {
  return (
    <label className="campo">
      {label}
      <select value={value} onChange={(evento) => onCambio(evento.target.value)}>
        <option value="">Selecciona una ciudad</option>
        {ciudades.map((ciudad) => (
          <option key={ciudad.codigo} value={ciudad.codigo}>
            {ciudad.nombre}
          </option>
        ))}
      </select>
    </label>
  )
}

export default SelectCiudad