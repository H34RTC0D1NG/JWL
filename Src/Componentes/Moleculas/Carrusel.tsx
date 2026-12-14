import { Children, cloneElement, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import Indicator from '../Atomos/Indicator'

function Carrusel({ children } : { children : ReactNode }) {

    const Items = Children.toArray(children) as ReactElement <{ Position? : string }> []
    const Total = Items.length
    
    const [Inicio, setInicio] = useState(0)

    const Siguiente = () => setInicio(i => (i + 1) % Total)
    const Anterior  = () => setInicio(i => (i - 1 + Total) % Total)

    return (
        <>

            <div className = 'Slide'>
                {Items.map((Item, i) => {
                    const Lugar = (i - Inicio + Total) % Total
                    const Ultimo = Lugar === Total - 1 ? ' Ultimo' : ''
                    return cloneElement(Item, { Position : `P${Math.min(Lugar, 5)}${Ultimo}` })
                })}
            </div>
            <Indicator onPrev = {Anterior} onNext = {Siguiente} />

        </>
    )
} export default Carrusel