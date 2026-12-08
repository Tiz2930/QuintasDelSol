import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "../../utility/animation";
import { fotosQuinta1, fotosQuinta2 } from "../../data/imgQuintas/imgQuintas";
import Carrusel from "../Carrusel/Carrusel";
import BotonAgua from "../BotonAgua/BotonAgua";

const quintasCards = [
  {
    id: 1,
    nombre: "Quinta del Sol I",
    tag: "Ideal familias y reuniones",
    fotos: fotosQuinta1,
    descripcion:
      "Amplio parque con pileta privada, quincho cerrado con parrilla y todas las comodidades para disfrutar el día o el fin de semana.",
    detalles: [
      { icon: "bi-people", texto: "Hasta 30 personas" },
      { icon: "bi-water", texto: "Pileta con solárium" },
      { icon: "bi-house-door", texto: "Cocina y salon · 1 baños" },
    ],
    mensajeWsp:
      "Hola! Vengo de la web de Quintas del Sol. Quisiera consultar disponibilidad y precio para Quinta del Sol I.",
  },
  {
    id: 2,
    nombre: "Quinta del Sol II",
    tag: "Escapadas y eventos íntimos",
    fotos: fotosQuinta2,
    descripcion:
      "Espacio moderno rodeado de verde, galería semicubierta frente a la pileta, sector de fogón y equipamiento completo para descansar sin preocupaciones.",
    detalles: [
      { icon: "bi-people", texto: "Hasta 30 personas" },
      { icon: "bi-water", texto: "Pileta con solárium" },
      { icon: "bi-house-door", texto: "Cocina y salon · 1 baño" },
    ],
    mensajeWsp:
      "Hola! Vengo de la web de Quintas del Sol. Quisiera consultar disponibilidad y precio para Quinta del Sol II.",
  },
];

const Quintas = () => {
  return (
    <section id="quintas" className="py-20 bg-[#F3EDE2] text-[#102D46]">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        <motion.div
          {...fadeInUp(0.1)}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-[#39769D] text-sm font-bold uppercase tracking-widest">
            Nuestros espacios
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-[#102D46]">
            Elegí tu quinta ideal
          </h2>
          <p className="text-[#102D46]/80 mt-3 text-base sm:text-lg">
            Dos opciones pensadas para disfrutar al aire libre con privacidad,
            confort y excelente ubicación en Olavarría.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {quintasCards.map((quinta, index) => (
            <motion.article
              key={quinta.id}
              {...fadeInUp(0.2 + index * 0.15)}
              className="rounded-2xl overflow-hidden bg-white border border-[#102D46]/10 shadow-md hover:shadow-xl hover:border-[#39769D]/40 transition-all duration-300 flex flex-col"
            >
              <div className="relative">
                <Carrusel className="h-64 sm:h-72">
                  {quinta.fotos.map((foto, i) => (
                    <img
                      key={i}
                      src={foto}
                      alt={`${quinta.nombre} - Foto ${i + 1}`}
                      className="h-64 sm:h-72 w-full object-cover"
                    />
                  ))}
                </Carrusel>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-[#102D46]">
                    {quinta.nombre}
                  </h3>
                  <p className="text-[#102D46]/80 mt-2.5 text-sm sm:text-base leading-relaxed">
                    {quinta.descripcion}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-[#102D46]/10">
                    {quinta.detalles.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm font-medium text-[#102D46]"
                      >
                        <i className={`bi ${item.icon} text-[#39769D] text-base`} />
                        <span>{item.texto}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <BotonAgua
                    href={`https://wa.me/5492284612081?text=${encodeURIComponent(
                      quinta.mensajeWsp
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <i className="bi bi-whatsapp text-lg" />
                    <span>Consultar</span>
                  </BotonAgua>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Quintas;