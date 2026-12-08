import React from "react";
import Logo from "../../assets/Logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#102D46] text-white">
      {/* Banner CTA final */}
      <div className="max-w-7xl mx-auto px-4 sm:px-12 pt-16 pb-12">
        <div className="rounded-3xl bg-gradient-to-r from-[#39769D]/35 to-[#102D46] border border-[#8DC8E8]/25 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              ¿Listo para reservar tu fecha?
            </h2>
            <p className="text-[#F3EDE2] mt-2 text-sm sm:text-base">
              Escribinos por WhatsApp y te respondemos disponibilidad al
              instante.
            </p>
          </div>
          <a
            href="https://wa.me/5492284612081?text=Hola!%20Vengo%20de%20la%20web%20de%20Quintas%20del%20Sol.%20Quisiera%20consultar%20disponibilidad."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#8DC8E8] hover:bg-white text-[#102D46] font-bold px-7 py-3.5 rounded-full transition-all duration-300 shadow-lg"
          >
            <i className="bi bi-whatsapp text-lg" />
            Consultar disponibilidad
          </a>
        </div>
      </div>

      {/* Pie de página */}
      <div className="max-w-7xl mx-auto px-4 sm:px-12 py-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#F3EDE2]/75">
        <a href="#">
          <img src={Logo} alt="Quintas del Sol" className="w-24" />
        </a>

        <p>
          © {new Date().getFullYear()} Quintas del Sol · <span>Olavarría</span>,{" "}
          <span>Buenos Aires</span>.
        </p>

        <div className="flex items-center gap-4 text-lg text-white">
          <a
            href="https://www.instagram.com/soltige/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-[#8DC8E8] transition-colors"
          >
            <i className="bi bi-instagram" />
          </a>
          <a
            href="https://wa.me/5492284612081"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-[#8DC8E8] transition-colors"
          >
            <i className="bi bi-whatsapp" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
