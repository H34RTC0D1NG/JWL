import Carrusel from '../Componentes/Moleculas/Carrusel'
import Slide from '../Componentes/Moleculas/Slide'
import Live from '../Componentes/Atomos/Live'
import '../Css/Paginas/Galeria.css'

function Galeria() {
    return (

        <section id = 'Galeria'>
            <Live Enlace = '../../Src/Assets/Lives/Purple_Live.mp4' />
            <div className = 'Container'>
                <Carrusel>
                    <Slide 
                        Enlace = '/Imagenes/Fondo_10.jpg'
                        Titulo = 'Tokyo Tower'
                        Descripcion = 'La Torre de Tokio (Tokyo Tower) es una icónica torre de comunicaciones y observación situada en el barrio de Minato, en Tokio, Japón. Inaugurada en 1958, mide 333 metros de altura, lo que la convirtió en la estructura más alta del país hasta la finalización de la Tokyo Skytree en 2012.'
                    />
                    <Slide 
                        Enlace = '/Imagenes/Fondo_23.jpg'
                        Titulo = 'Hokkaido, Japón'
                        Descripcion = 'En primer plano aparece una clásica máquina expendedora iluminada junto a una carretera rural, montículos de nieve y construcciones de la zona bajo un cielo azul profundo, creando un contraste muy característico entre la vida cotidiana japonesa y un paisaje volcánico nevado.'
                    />
                    <Slide 
                        Enlace = '/Imagenes/Fondo_19.jpg'
                        Titulo = 'Castillo de Osaka'
                        Descripcion = 'El Castillo de Osaka es una emblemática fortaleza japonesa construida originalmente en 1583 por Toyotomi Hideyoshi. Famoso por su imponente base de piedra, tejados verdes y adornos dorados, su torre actual (reconstruida en 1931) alberga un museo histórico y un mirador sobre la ciudad.'
                    />
                    <Slide 
                        Enlace = '/Imagenes/Fondo_26.jpeg'
                        Titulo = 'Río Katsura'
                        Descripcion = 'También conocido como río Hozu en este tramo, a su paso por el distrito de Arashiyama, en Kioto, Japón.'
                    />
                    <Slide 
                        Enlace = '/Imagenes/Fondo_21.jpg'
                        Titulo = 'Bosque de Bambú'
                        Descripcion = 'A diferencia de los árboles tradicionales, el bambú pertenece a la familia de las gramíneas (es una hierba gigante de crecimiento rápido) y es muy valorado en Japón tanto por la atmósfera serena de sus senderos como por su versatilidad en construcción, artesanía y diseño.'
                    />
                    <Slide 
                        Enlace = '/Imagenes/Fondo_24.jpg'
                        Titulo = 'Castillo de Himeji'
                        Descripcion = 'Con la luz rosada y violácea del crepúsculo y las montañas al fondo, sus muros blancos y tejados escalonados resaltan sobre la colina arbolada, ofreciendo una vista mucho más panorámica y atmosférica que la toma anterior desde los pinos.'
                    />
                    <Slide 
                        Enlace = '/Imagenes/Fondo_1.jpg'
                        Titulo = 'Monte Fuji Nevado'
                        Descripcion = 'Esta pagoda de cinco pisos forma parte del complejo del santuario Arakura Sengen, situado en la ladera de una colina desde donde se obtiene esta composición clásica que reúne arquitectura tradicional japonesa, vida urbana en el valle y el perfil icónico del volcán.'
                    />
                </Carrusel>
            </div>
        </section>

    )
} export default Galeria