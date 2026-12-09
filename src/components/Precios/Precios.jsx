import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "../../utility/animation";
import BotonAgua from "../BotonAgua/BotonAgua";

const modalidades = [
  {
    id: 1,
    titulo: "Pasar el día",
    precio: "$100.000",
    unidad: "/ día",
    subtitulo: "Lunes a domingo · Jornada completa",
    seña: "Seña de $20.000",
    destacado: false,
    items: [
      "Ingreso 10:00 hs · Egreso 21:00 hs",
      "Uso exclusivo de pileta, quincho y parque",
      "Ideal para juntadas familiares o con amigos",
    ],
    mensaje:
      "Hola! Vengo de la web de Quintas del Sol. Quisiera consultar disponibilidad para alquilar una quinta por el día.",
  },
  {
    id: 2,
    titulo: "Promo 3 días o más",
    precio: "$80.000",
    unidad: "/ día",
    subtitulo: "Estadía mínima de 3 días",
    seña: "Seña de $20.000",
    destacado: true,
    items: [
      "Estadía completa a partir de 3 días",
      "Acceso total a cocina, salón, pileta y parrilla",
      "Ahorro de $20.000 por día respecto a la tarifa diaria",
    ],
    mensaje:
      "Hola! Vengo de la web de Quintas del Sol. Quisiera consultar disponibilidad para la promo de 3 días o más.",
  },
];

const Precios = () => {
  return (
    <section id="precios" className="py-20 bg-[#F3EDE2] text-[#102D46]">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        <motion.div
          {...fadeInUp(0.1)}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-[#39769D] text-sm font-bold uppercase tracking-widest">
            Modalidades y tarifas
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-[#102D46]">
            Opciones a medida de tu plan
          </h2>
          <p className="text-[#102D46]/80 mt-3 text-base sm:text-lg">
            Las tarifas pueden variar según temporada, fechas especiales y
            cantidad de personas. Consultanos tu fecha sin compromiso.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {modalidades.map((plan, index) => (
            <motion.div
              key={plan.id}
              {...fadeInUp(0.15 + index * 0.1)}
              className={`rounded-3xl p-8 flex flex-col justify-between border transition-all duration-300 ${plan.destacado
                ? "bg-[#102D46] text-white border-[#39769D] shadow-xl shadow-[#102D46]/20"
                : "bg-white text-[#102D46] border-[#102D46]/10 hover:border-[#39769D]/50 shadow-md"
                }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl font-bold">{plan.titulo}</h3>
                  {plan.destacado && (
                    <span className="shrink-0 bg-[#8DC8E8] text-[#102D46] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      Más elegido
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    {plan.precio}
                  </span>
                  <span
                    className={`text-sm font-medium ${plan.destacado ? "text-[#8DC8E8]" : "text-[#102D46]/65"
                      }`}
                  >
                    {plan.unidad}
                  </span>
                </div>

                <p
                  className={`text-sm mt-1.5 font-medium ${plan.destacado ? "text-[#8DC8E8]" : "text-[#39769D]"
                    }`}
                >
                  {plan.subtitulo}
                </p>
                <p className={`text-sm mt-1.5 font-medium ${plan.destacado ? "text-[#8DC8E8]" : "text-[#39769D]"
                  }`}
                >{plan.seña}</p>

                <ul
                  className={`space-y-3.5 mt-6 pt-6 border-t text-sm ${plan.destacado
                    ? "border-white/15 text-[#F3EDE2]"
                    : "border-[#102D46]/10 text-[#102D46]/85"
                    }`}
                >
                  {plan.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <i
                        className={`bi bi-check-circle-fill mt-0.5 ${plan.destacado ? "text-[#8DC8E8]" : "text-[#39769D]"
                          }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <BotonAgua
                  href={`https://wa.me/5492284612081?text=${encodeURIComponent(
                    plan.mensaje
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={plan.destacado ? "celeste" : "agua"}
                  className="w-full"
                >
                  <i className="bi bi-whatsapp text-lg" />
                  <span>Consultar disponibilidad</span>
                </BotonAgua>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Precios;