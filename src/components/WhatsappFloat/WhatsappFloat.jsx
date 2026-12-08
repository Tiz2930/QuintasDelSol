import React from "react";
import { motion } from "framer-motion";

const WhatsappFloat = () => {
  const telefono = "5492284612081";
  const mensaje =
    "Hola! Vengo de la web de Quintas del Sol. Quisiera consultar disponibilidad y precios.";
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.8 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl shadow-[#102D46]/35 border-2 border-white/85 transition-colors duration-300"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/40 animate-ping opacity-60 group-hover:opacity-0"
      />
      <i className="bi bi-whatsapp text-2xl sm:text-3xl leading-none" />
    </motion.a>
  );
};

export default WhatsappFloat;