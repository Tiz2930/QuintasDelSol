import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "../../utility/animation";

const Ubicacion = () => {
  return (
    <section id="ubicacion" className="py-20 bg-white text-[#102D46] border-y border-[#102D46]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Información */}
          <motion.div {...fadeInUp(0.1)} className="space-y-5">
            <span className="text-[#39769D] text-sm font-bold uppercase tracking-widest">
              Ubicación
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102D46]">
              Cerca de la ciudad, rodeado de tranquilidad
            </h2>
            <p className="text-[#102D46]/80 text-base sm:text-lg leading-relaxed">
              Ubicadas en Olavarría, Buenos Aires, con acceso rápido y cómodo
              para que llegues en pocos minutos desde el centro sin perder la
              paz del entorno natural.
            </p>

            <ul className="space-y-4 pt-2">
              <li className="flex items-start gap-3">
                <i className="bi bi-geo-alt-fill text-[#39769D] text-xl mt-0.5" />
                <div>
                  <strong className="block text-[#102D46]">Zona de quintas · Olavarría</strong>
                  <span className="text-sm text-[#102D46]/75">
                    Calle201 y Velez Sarfield, Olavarria.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <i className="bi bi-signpost-2-fill text-[#39769D] text-xl mt-0.5" />
                <div>
                  <strong className="block text-[#102D46]">Desconexión real</strong>
                  <span className="text-sm text-[#102D46]/75">
                    Un entorno abierto, silencioso y rodeado de verde en las afueras de Olavarría, ideal para cortar con la rutina y relajarse de verdad.
                  </span>
                </div>
              </li>
            </ul>

            <div className="pt-3">
              <a
                href="https://wa.me/5492284612081?text=Hola!%20Quisiera%20pedir%20la%20ubicaci%C3%B3n%20exacta%20de%20Quintas%20del%20Sol."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#39769D] hover:bg-[#102D46] text-white font-semibold px-6 py-3 rounded-full transition-all duration-300"
              >
                <i className="bi bi-geo-alt" />
                Pedir ubicación por WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Mapa embebido */}
          <motion.div
            {...fadeInUp(0.25)}
            className="w-full h-80 sm:h-96 rounded-3xl overflow-hidden border-2 border-[#102D46]/15 shadow-xl"
          >
            <iframe
              title="Ubicación Quintas del Sol Olavarría"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1896.0564819080153!2d-60.269043558248626!3d-36.94356273057817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2sar!4v1796692885308!5m2!1ses-419!2sar%22%20width=%22400%22%20height=%22300%22%20style=%22border:0;%22%20allowfullscreen=%22%22%20loading=%22lazy%22%20referrerpolicy=%22strict-origin-when-cross-origin"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Ubicacion;