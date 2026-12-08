import React from "react";
import Logo from "../../assets/Logo2.png";
import Fondo from "../../assets/quinta4.webp";
import { motion } from "framer-motion";
import { slipeUp } from "../../utility/animation";
import BotonAgua from "../BotonAgua/BotonAgua";

const Hero = () => {
    return (
        <section
            id="inicio"
            style={{ backgroundImage: `url(${Fondo})` }}
            className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center pt-28"
        >
            {/* Capa oscura para que resalte el texto blanco */}
            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-center px-4 sm:px-12">
                {/* Imagen */}
                <div className="flex justify-center">
                    <motion.img
                        src={Logo}
                        alt="Logo de Quintas del Sol"
                        className="w-72 sm:w-80 md:w-[420px] object-contain"
                        variants={slipeUp(0.2)}
                        initial="initial"
                        animate="animate"
                    />
                </div>

                {/* Textos */}
                <div className="text-white p-6 sm:p-10">
                    <motion.h1
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
                        variants={slipeUp(0.4)}
                        initial="initial"
                        animate="animate"
                    >
                        El lugar donde los buenos momentos suceden.
                    </motion.h1>

                    <motion.p
                        className="py-4 text-base sm:text-lg text-white/90"
                        variants={slipeUp(0.6)}
                        initial="initial"
                        animate="animate"
                    >
                        Disfrutá del aire libre, compartí con los tuyos y viví experiencias
                        únicas en Quintas del Sol.
                    </motion.p>

                    <motion.div
                        className="pt-2"
                        variants={slipeUp(0.8)}
                        initial="initial"
                        animate="animate"
                    >
                        <BotonAgua href="#comodidades" variant="amarillo">
                            <span>Nuestras comodidades</span>
                            <i className="bi bi-arrow-down-circle" />
                        </BotonAgua>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;