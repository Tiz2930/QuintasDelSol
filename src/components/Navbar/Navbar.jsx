import React from 'react'
import Logo from '../../assets/Logo.png'

const navbarlinks = [
    {
        id: 1,
        title: "Inicio",
        link: "/"
    },
    {
        id: 2,
        title: "Sobre nosotros",
        link: "#"
    },
    {
        id: 3,
        title: "Nuestras quintas",
        link: "#"
    },
    {
        id: 4,
        title: "Servicios y comodidades",
        link: "#"
    },
    {
        id: 5,
        title: "Precios",
        link: "#"
    },
    {
        id: 6,
        title: "Experiencias",
        link: "#"
    },
    {
        id: 7,
        title: "Ubicación y contacto",
        link: "#"
    }
]

const navBarRedes = [
    {
        id: 1,
        title: "Instagram",
        link: "https://www.instagram.com/soltige/",
        icon: 'bi bi-instagram'
    }, {
        id: 2,
        title: "WhatsApp",
        link: "https://wa.me/5492284612081?text=Hola!%20Vengo%20de%20la%20web%20de%20Quintas%20del%20Sol.%20Quisiera%20consultar%20disponibilidad%20y%20precios%20de%20las%20quintas.",
        icon: 'bi bi-whatsapp'
    }
]

const Navbar = () => {
    return (
        <nav>
            <div className='flex justify-between'>
                <div>
                    <img src={Logo} alt='Logo del sitio' className='w-[100px]' />
                </div>
                <div>
                    <ul>
                        {navbarlinks.map((link) => (
                            <li key={link.id}>
                                <a href={link.link}>{link.title}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <ul>
                        {navBarRedes.map((link) => (
                            <li key={link.id}>
                                <a href={link.link}>
                                    <i className={`${link.icon}`}>

                                    </i>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
