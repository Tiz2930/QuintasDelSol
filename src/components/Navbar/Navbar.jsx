import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../../assets/Logo.png";
import { slipeUp } from "../../utility/animation";

const navbarlinks = [
  {
    id: 1,
    title: "Quintas",
    link: "#quintas",
  },
  {
    id: 2,
    title: "Comodidades",
    link: "#comodidades",
  },
  {
    id: 3,
    title: "Precios",
    link: "#precios",
  },
  {
    id: 4,
    title: "Ubicación",
    link: "#ubicacion",
  },
  {
    id: 5,
    title: "Preguntas",
    link: "#faq",
  },
];

const navBarRedes = [
  {
    id: 1,
    title: "Instagram",
    link: "https://www.instagram.com/soltige/",
    icon: "bi bi-instagram",
  },
  {
    id: 2,
    title: "WhatsApp",
    link: "https://wa.me/5492284612081?text=Hola!%20Vengo%20de%20la%20web%20de%20Quintas%20del%20Sol.%20Quisiera%20consultar%20disponibilidad%20y%20precios%20de%20las%20quintas.",
    icon: "bi bi-whatsapp",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <motion.nav
      variants={slipeUp(0.1)}
      initial="initial"
      animate="animate"
      className="top-0 left-0 z-50 w-full"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center sm:px-12 sm:py-6 px-4 py-3">
        {/* Logo Navbar */}
        <div>
          <a href="#">
            <img src={Logo} alt="Logo del sitio" className="w-[100px]" />
          </a>
        </div>

        {/* Botón hamburguesa solo visible en móvil */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          className="md:hidden text-white hover:text-amber-500 transition-colors duration-300 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Navegación en desktop (centro) */}
        <div className="hidden md:block">
          <ul className="flex space-x-6 lg:space-x-8 items-center">
            {navbarlinks.map((link) => (
              <li key={link.id}>
                <a
                  className="text-white sm:text-base lg:text-lg hover:text-amber-500 transition-all hover:scale-110 inline-block duration-300 whitespace-nowrap"
                  href={link.link}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Iconos Redes sociales en desktop (derecha) */}
        <div className="hidden md:block">
          <ul className="flex space-x-4 items-center">
            {navBarRedes.map((link) => (
              <li key={link.id}>
                <a
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.title}
                  className="inline-block hover:scale-110 transition-all duration-300"
                >
                  <i
                    className={`${link.icon} sm:text-2xl text-lg text-white hover:text-amber-500 transition-all duration-300`}
                  ></i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Menú desplegable en móvil con Framer Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden mx-4 mb-4 p-4 rounded-2xl bg-stone-950/90 backdrop-blur-xl border border-amber-500/20 shadow-2xl shadow-black/60"
          >
            <ul className="flex flex-col divide-y divide-white/10">
              {navbarlinks.map((link) => (
                <li key={link.id}>
                  <a
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-3 py-3 text-white/90 text-base font-medium rounded-xl hover:bg-amber-500/10 hover:text-amber-400 transition-all duration-200"
                    href={link.link}
                  >
                    <span>{link.title}</span>
                    <i className="bi bi-chevron-right text-xs text-amber-400/70" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10">
              {navBarRedes.map((link) => (
                <a
                  key={link.id}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.title}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-amber-500 hover:text-stone-950 hover:border-amber-500 transition-all duration-300"
                >
                  <i className={`${link.icon} text-base`} />
                  <span>{link.title}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;