import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp } from "../../utility/animation";
import BotonAgua from "../BotonAgua/BotonAgua";

const preguntas = [
  {
    id: 1,
    pregunta: "¿Cómo se reserva una fecha?",
    respuesta:
      "Nos escribís por WhatsApp indicando el día que buscás, verificamos disponibilidad y congelás la fecha mediante una seña por transferencia o efectivo.",
  },
  {
    id: 2,
    pregunta: "¿Qué elementos tenemos que llevar?",
    respuesta:
      "Las quintas cuentan con heladera, parrilla y mobiliario completo. El resto de los elementos personales, comida o vajilla extra lo podés traer vos.",
  },
  {
    id: 3,
    pregunta: "¿Cuáles son los horarios de ingreso y salida?",
    respuesta:
      "Para alquiler por el día, el horario es de 09:00 a 22:00 hs. En caso de estadías de varios días, coordinamos el ingreso y egreso por WhatsApp.",
  },
  {
    id: 4,
    pregunta: "¿Se puede alquilar para pasar la noche?",
    respuesta:
      "Sí, ofrecemos tanto alquiler por el día como estadías de 3 días o más con promo especial. Consultanos disponibilidad según la cantidad de personas.",
  },
  {
    id: 5,
    pregunta: "¿Cómo se entrega la quinta y la pileta?",
    respuesta:
      "Entregamos las instalaciones limpias y la pileta lista para usar. Solo pedimos devolver el espacio ordenado y con la basura en bolsas al finalizar la estadía.",
  },
  {
    id: 6,
    pregunta: "¿Hay lugar para estacionar autos adentro?",
    respuesta:
      "Sí, ambas quintas cuentan con espacio amplio dentro del parque para estacionar varios vehículos con total comodidad y seguridad.",
  },
  {
    id: 7,
    pregunta: "¿Se puede escuchar música?",
    respuesta:
      "Sí, podés disfrutar de música durante tu estadía a un volumen razonable y respetando las normas municipales vigentes.",
  },
  {
    id: 8,
    pregunta: "¿Qué pasa si llueve el día de la reserva?",
    respuesta:
      "Contamos con quincho cerrado y galería cubierta para disfrutar igual. En caso de temporal severo, evaluamos la reprogramación según disponibilidad.",
  },
];

const Faq = () => {
  const [openId, setOpenId] = useState(1);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-[#F3EDE2] text-[#102D46]">
      <div className="max-w-4xl mx-auto px-4 sm:px-12">
        <motion.div {...fadeInUp(0.1)} className="text-center mb-12">
          <span className="text-[#39769D] text-sm font-bold uppercase tracking-widest">
            Dudas frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-[#102D46]">
            Preguntas habituales
          </h2>
          <p className="text-[#102D46]/80 mt-3 text-base sm:text-lg">
            Todo lo que necesitás saber antes de reservar tu fecha en Olavarría.
          </p>
        </motion.div>

        <div className="space-y-3.5">
          {preguntas.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                {...fadeInUp(0.05 * index)}
                className={`rounded-2xl bg-white border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-[#39769D]/50 shadow-md"
                    : "border-[#102D46]/10 shadow-sm hover:border-[#39769D]/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-bold text-base sm:text-lg text-[#102D46] hover:text-[#39769D] transition-colors cursor-pointer"
                >
                  <span>{item.pregunta}</span>
                  <span
                    className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 ${
                      isOpen
                        ? "bg-[#102D46] text-[#8DC8E8]"
                        : "bg-[#8DC8E8]/25 text-[#39769D]"
                    }`}
                  >
                    <i
                      className={`bi bi-chevron-down text-sm leading-none transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-[#102D46]/80 leading-relaxed border-t border-[#102D46]/10 pt-4">
                        {item.respuesta}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Cierre con consulta directa */}
        <motion.div
          {...fadeInUp(0.2)}
          className="mt-12 text-center rounded-3xl bg-white/70 border border-[#102D46]/10 p-6 sm:p-8"
        >
          <p className="text-[#102D46] font-semibold text-base sm:text-lg">
            ¿Tenés otra consulta antes de reservar?
          </p>
          <p className="text-[#102D46]/75 text-sm mt-1 mb-5">
            Escribinos directo por WhatsApp y te respondemos a la brevedad.
          </p>
          <BotonAgua
            href="https://wa.me/5492284612081?text=Hola!%20Vengo%20de%20la%20web%20de%20Quintas%20del%20Sol.%20Ten%C3%ADa%20una%20consulta%20antes%20de%20reservar."
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-whatsapp text-lg" />
            <span>Hacer otra consulta</span>
          </BotonAgua>
        </motion.div>
      </div>
    </section>
  );
};

export default Faq;