import Navbar from './Componentes/Organismos/Layouts/Navbar'

import { Routes, Route } from 'react-router-dom'

import '../Src/Css/Global/Html.css'

import Estaciones  from  './Japon/Estaciones'
import Contact     from     './Japon/Contact'
import Galeria     from     './Japon/Galeria'
import Account     from     './Japon/Account'
import Inicio      from      './Japon/Inicio'
import Perfil      from      './Japon/Perfil'
import Vuelo       from       './Japon/Vuelo'
import Ticket     from       './Japon/Ticket'

function App() {
    return (
        <>

            <Navbar />

            <Routes>
                <Route 
                
                    path = '/Perfil'
                    element = { <Perfil /> }
                
                />
                <Route 
                
                    path = '/'
                    element = {<Inicio />}
                    
                />
                <Route 
                
                    path = '/Estaciones'
                    element = {<Estaciones />}
                    
                />
                <Route 
                
                    path = '/Galeria'
                    element = {<Galeria />}

                />
                <Route 
                
                    path = '/Vuelo'
                    element = { <Vuelo /> }
                
                />
                <Route 
                
                    path = '/Reserva'
                    element = { <Ticket /> }
                
                />
                <Route 
                
                    path = '/Contacto'
                    element = { <Contact /> }
                
                />
                <Route 
                
                    path = '/Account'
                    element = { <Account /> }
                
                />
            </Routes>

        </>
    )
} export default App