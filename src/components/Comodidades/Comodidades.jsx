import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "../../utility/animation";

const comodidadesList = [
  {
    id: 1,
    icon: "bi-water",
    titulo: "Pileta",
    descripcion: "Pileta con mantenimiento diario y lista para usar, acompañada de reposeras y sector de descanso.",
  },
  {
    id: 2,
    icon: "bi-fire",
    titulo: "Quincho y parrilla",
    descripcion: "Parrilla completa con mesada y espacio techado para disfrutar comidas cómodas en grupo.",
  },
  {
    id: 3,
    icon: "bi-tree",
    titulo: "Parque",
    descripcion: "Amplio espacio verde cercado con buena iluminación nocturna para disfrutar de día y de noche.",
  },
  {
    id: 4,
    icon: "bi-snow",
    titulo: "Calefacción y ventiladores",
    descripcion: "Ambientes preparados para mantener una temperatura agradable en cualquier época del año.",
  },
  {
    id: 5,
    icon: "bi-wifi",
    titulo: "Wi-Fi",
    descripcion: "Conexión a internet inalámbrica disponible durante toda la estadía.",
  },
  {
    id: 6,
    icon: "bi-cup-hot",
    titulo: "Cocina equipada",
    descripcion: "Heladera con freezer, cocina y vajilla completa para resolver comidas sin complicaciones.",
  },
  {
    id: 7,
    icon: "bi-car-front",
    titulo: "Estacionamiento",
    descripcion: "Ingreso vehicular dentro del predio con espacio cómodo para estacionar varios autos.",
  },
  {
    id: 8,
    icon: "bi-shield-check",
    titulo: "Privacidad total",
    descripcion: "Predio perimetrado y cerrado para mayor tranquilidad y privacidad en cada visita.",
  },
];

const Comodidades = () => {
  return (
    <section id="comodidades" className="py-20 bg-white text-[#102D46] border-y border-[#102D46]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        <motion.div {...fadeInUp(0.1)} className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#39769D] text-sm font-bold uppercase tracking-widest">
            Equipamiento
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-[#102D46]">
            Todo lo que necesitás para disfrutar
          </h2>
          <p className="text-[#102D46]/75 mt-3 text-base sm:text-lg">
            Nuestras quintas están equipadas para que solo te preocupes por traer
            ganas de pasarla bien.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {comodidadesList.map((item, index) => (
            <motion.div
              key={item.id}
              {...fadeInUp(0.1 + index * 0.05)}
              className="p-6 rounded-2xl bg-[#F3EDE2]/65 border border-[#102D46]/10 hover:border-[#39769D] hover:bg-[#F3EDE2] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#102D46] flex items-center justify-center text-[#8DC8E8] text-2xl mb-4">
                <i className={`bi ${item.icon}`} />
              </div>
              <h3 className="text-lg font-bold text-[#102D46]">{item.titulo}</h3>
              <p className="text-sm text-[#102D46]/80 mt-2 leading-relaxed">
                {item.descripcion}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Comodidades;