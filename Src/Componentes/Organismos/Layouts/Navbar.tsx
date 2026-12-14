import { RiContactsBook2Fill } from 'react-icons/ri'
import { AiFillPicture } from 'react-icons/ai'
import { FaPaperPlane, FaUserSecret } from 'react-icons/fa6'
import { IoMdHome } from 'react-icons/io'
import { FaCloud } from 'react-icons/fa'
import { GiTicket } from 'react-icons/gi'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import '../../../Css/Layout/Navbar.css'

function Navbar() {


    const [Activo, setActivo] = useState<string>('Inicio')

    return (

        <nav className='Bottom-Nav'>

            <ul className='Menu-Links'>

                <li className={Activo === 'Inicio' ? 'Nav-Link Activo' : 'Nav-Link'}>
                    <Link to='/' className='Link-A' onClick={(): void => setActivo('Inicio')}>
                        <IoMdHome className='Icon' />
                    </Link>
                </li>

                <li className={Activo === 'Estaciones' ? 'Nav-Link Activo' : 'Nav-Link'}>
                    <Link to='/Estaciones' className='Link-A' onClick={(): void => setActivo('Estaciones')}>
                        <FaCloud className='Icon' />
                    </Link>
                </li>

                <li className={Activo === 'Reserva' ? 'Nav-Link Activo' : 'Nav-Link'}>
                    <Link to='/Reserva' className='Link-A' onClick={(): void => setActivo('Reserva')}>
                        <GiTicket className='Icon' />
                    </Link>
                </li>

                <li className={Activo === 'Perfil' ? 'Nav-Link Centro Activo' : 'Nav-Link Centro'}>
                    <Link to='/Perfil' className='Link-A' onClick={(): void => setActivo('Perfil')}>
                        <FaUserSecret className='Icon' />
                    </Link>
                </li>

                <li className={Activo === 'Galeria' ? 'Nav-Link Activo' : 'Nav-Link'}>
                    <Link to='/Galeria' className='Link-A' onClick={(): void => setActivo('Galeria')}>
                        <AiFillPicture className='Icon' />
                    </Link>
                </li>

                <li className={Activo === 'Vuelo' ? 'Nav-Link Activo' : 'Nav-Link'}>
                    <Link to='/Vuelo' className='Link-A' onClick={(): void => setActivo('Vuelo')}>
                        <FaPaperPlane className='Icon' />
                    </Link>
                </li>

                <li className={Activo === 'Contacto' ? 'Nav-Link Activo' : 'Nav-Link'}>
                    <Link to='/Contacto' className='Link-A' onClick={(): void => setActivo('Contacto')}>
                        <RiContactsBook2Fill className='Icon' />
                    </Link>
                </li>

            </ul>

        </nav>

    )
}

export default Navbar