import "./Contacto.scss";
import { useState } from 'react'
import { Mail } from 'lucide-react'

function Contacto() {
    const [copiado, setCopiado] = useState(false)
    const [enviado, setEnviado] = useState(false)
    const [error, setError] = useState(false)
    const [errorCopia, setErrorCopia] = useState(false)
    const [enviando, setEnviando] = useState(false)

    async function copiarMail() {
        try {
            await navigator.clipboard.writeText(atob('bWVsaW5hYmVsZW5nb21lekBnbWFpbC5jb20='))
            setCopiado(true)
            setTimeout(() => setCopiado(false), 2000)
        } catch {
            setErrorCopia(true)
            setTimeout(() => setErrorCopia(false), 3000)
        }
    }
    async function enviarMail(e) {
        e.preventDefault()
        const formulario = e.target
        setEnviando(true)

        try {
            const respuesta = await fetch('https://formspree.io/f/xkjreygy', {
                method: 'POST',
                body: new FormData(formulario),
                headers: { Accept: 'application/json' }
            })

            if (respuesta.ok) {
                formulario.reset()
                setEnviado(true)
                setTimeout(() => setEnviado(false), 3000)
            } else {
                setError(true)
                setTimeout(() => setError(false), 3000)
            }
        } catch {
            setError(true)
            setTimeout(() => setError(false), 3000)
        }
        finally {
            setEnviando(false)
        }
    }

    return (
        <section id="contacto" className="containerContacto">

            <div className="contactoInfo">
                <h2 className="txtContacto">¿Nos ponemos en <span>contacto?</span></h2>
                <h3 className="txtLogoMail">Hacé click en el botón para copiar mi email</h3>
                <button type="button" className="social-logo btnMail" onClick={copiarMail}>
                    <Mail size={20} />
                    Copiar mail
                </button>
                <h3 className="txtForm">¡O podrías utilizar el formulario completando los datos y yo me pondré en contacto!</h3>
            </div>

            {copiado && <span className="mailCopiado">¡Mail copiado!</span>}
            {errorCopia && <span className="mailCopiado mailError">No se pudo copiar el mail. Podés usar el formulario.</span>}

            <form className="contact-form" onSubmit={enviarMail}>

                <div className="form-header">
                    <h2>Envíame un mensaje</h2>
                    <p>
                        Completá el formulario y te responderé
                        a la brevedad.
                    </p>
                </div>

                <div className="filaInputs">
                    <div>
                        <label htmlFor="nombre">Nombre</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            placeholder="Tu nombre"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="tu@mail.com"
                            required
                        />
                    </div>
                </div>

                <label htmlFor="mensaje">Mensaje</label>
                <textarea
                    id="mensaje"
                    name="mensaje"
                    placeholder="Escribí tu mensaje..."
                    rows={3}
                    required
                />

                <button type="submit" disabled={enviando}>
                    {enviando ? 'Enviando...' : 'Enviar'}
                </button>
                {enviado && <span className="mailCopiado">¡Mail enviado!</span>}
                {error && <span className="mailCopiado mailError">No se pudo enviar el mensaje. Por favor, intentá de nuevo o copiá mi mail.</span>}

            </form>

        </section>

    );


}
export default Contacto