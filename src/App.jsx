import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import SelectorRuta from './components/SelectorRuta'
import ListaVuelos from './components/ListaVuelos'
import {CIUDADES, VUELOS} from './data/vuelos.js'
import FormularioReserva from './components/FormularioReserva'
import MisReservas from './components/MisReservas'

const RESERVAS_STORAGE_KEY = 'vuelos-app-mis-reservas'

function cargarReservas() {
  const guardadas = window.localStorage.getItem(RESERVAS_STORAGE_KEY)
  if (guardadas === null) {
    return []
  }

  const reservas = JSON.parse(guardadas)
  if (!Array.isArray(reservas)) {
    throw new TypeError('Las reservas guardadas deben estar en una lista.')
  }
  return reservas
}

function nombreCiudad(codigo) {
  return CIUDADES.find((c) => c.codigo === codigo)?.nombre ?? codigo
}

function minutosDesdeMedianoche(hora) {
  const [horas, minutos] = hora.split(':').map(Number)
  return horas * 60 + minutos
}

function App() {
  const [origen, setOrigen] = useState('')
  const [destino, setDestino] = useState('')
  const [vueloSeleccionado, setVueloSeleccionado] = useState(null)
  const [orden, setOrden] = useState('precio-asc')
  const [reservas, setReservas] = useState(cargarReservas)

  const ciudadesDestino = CIUDADES.filter((c) => c.codigo !== origen)

  useEffect(() => {
    window.localStorage.setItem(RESERVAS_STORAGE_KEY, JSON.stringify(reservas))
  }, [reservas])

  function cambiarOrigen(codigo) {
    setOrigen(codigo)
    setVueloSeleccionado(null)
  }

  function cambiarDestino(codigo) {
    setDestino(codigo)
    setVueloSeleccionado(null)
  }

  function agregarReserva(reserva) {
    const nuevaReserva = {
    ...reserva,
     id: crypto.randomUUID()
  }

  setReservas((actuales) => [...actuales, nuevaReserva])
}
  
  function eliminarReserva(id) {
    setReservas((actuales) => actuales.filter((reserva) => reserva.id !== id))
  }
  
  const vuelosEncontrados =
    origen !== '' && destino !== ''
      ? VUELOS.filter((v) => v.origen === origen && v.destino === destino)
      : []

  const vuelosOrdenados = [...vuelosEncontrados].sort((a, b) => {
    switch (orden) {
      case 'precio-desc':
        return b.precio - a.precio
      case 'hora':
        return minutosDesdeMedianoche(a.hora) - minutosDesdeMedianoche(b.hora)
      case 'avion':
        return a.avion.localeCompare(b.avion, 'es')
      case 'precio-asc':
      default:
        return a.precio - b.precio
    }
  })

  const vueloActual = vuelosEncontrados.find(
    (vuelo) => vuelo.id === vueloSeleccionado,
  )

  return (
    <main>
      <Header aerolinea="AeroCol" eslogan="Tu vuelo en un click" />

      <div className="contenido-principal">
        <div className="panel-vuelos">
          <section className="selector">
            <h2>✈️ Busca tu vuelo</h2>

            <SelectorRuta
              origen={origen}
              destino={destino}
              ciudades={CIUDADES}
              ciudadesDestino={ciudadesDestino}
              onOrigen={cambiarOrigen}
              onDestino={cambiarDestino}
            />
          </section>

          {!origen || !destino ? (
            <p className="mensaje">Elige origen y destino para buscar vuelos 🛫</p>
          ) : vuelosEncontrados.length === 0 ? (
            <p className="mensaje">No hay vuelos para esa ruta 🙃</p>
          ) : (
            <ListaVuelos
              vuelos={vuelosOrdenados}
              nombreOrigen={nombreCiudad(origen)}
              nombreDestino={nombreCiudad(destino)}
              vueloSeleccionado={vueloSeleccionado}
              onSeleccionarVuelo={setVueloSeleccionado}
              orden={orden}
              onCambiarOrden={setOrden}
            />
          )}

          {vueloActual && (
            <FormularioReserva
              vuelo={vueloActual}
              onReservar={agregarReserva}
            />
          )}
        </div>

        <MisReservas
          reservas={reservas}
          onEliminar={eliminarReserva}
        />
      </div>

      <Footer anio={2026} />
    </main>
  )
}

export default App
