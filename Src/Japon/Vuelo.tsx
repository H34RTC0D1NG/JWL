import Live from '../Componentes/Atomos/Live'
import { FaBurst } from 'react-icons/fa6'

import '../Css/Paginas/Vuelo.css'

function Vuelo() {
    return (

        <>

            <section id = 'Vuelo'>
                <Live Enlace = '../../Src/Assets/Lives/Mount_Live.mp4' />
                <div className = 'Contenido-V'>
                    <p className = 'Etiqueta-V'> <FaBurst /> Una Nueva Odisea</p>
                    <h1 className = 'Titulo-V'>¿ Porque Deberias Viajar a Japón ?</h1>
                    <p className = 'Parrafo-V'>
                        Para organizar tu viaje a Japón con éxito, conviene reservar vuelos con 3 a 6 meses de anticipación, priorizando aerolíneas de buen servicio y rutas de una sola escala para equilibrar precio y descanso. Además, lo ideal es aterrizar en Tokio (Haneda o Narita) y regresar desde Osaka para aprovechar mejor el tiempo sin repetir trayectos.
                    </p>
                </div>
            </section>

        </>

    )
} export default Vuelo