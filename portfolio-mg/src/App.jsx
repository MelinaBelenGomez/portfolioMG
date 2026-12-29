import Header from './components/Header'
import SobreMi from './components/SobreMi'
import Proyectos from './components/Proyectos'
import Contacto from './components/Contacto'
import { useState, useEffect } from 'react'
import Footer from './components/Footer'

const secciones = ['sobreMi', 'proyectos', 'contacto']

function seccionDesdeUrl() {
  const hash = window.location.hash.slice(1)
  return secciones.includes(hash) ? hash : 'sobreMi'
}

function App() {

  const [seccionActiva, setSeccionActiva] = useState(seccionDesdeUrl)

  useEffect(() => {
    function alCambiarHash() {
      setSeccionActiva(seccionDesdeUrl())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', alCambiarHash)
    return () => window.removeEventListener('hashchange', alCambiarHash)
  }, [])

  return (
    <>
      <div className="portada">
        <Header cambiarSeccion={setSeccionActiva} />

        <div className={seccionActiva === 'sobreMi' ? '' : 'oculta'}>
          <SobreMi cambiarSeccion={setSeccionActiva} />
        </div>

        <div className={seccionActiva === 'proyectos' ? '' : 'oculta'}>
          <Proyectos />
        </div>

        <div className={seccionActiva === 'contacto' ? '' : 'oculta'}>
          <Contacto />
        </div>

        <Footer />
      </div>
    </>
  )
}

export default App