import React, { useState } from "react";

export default function Carrusel({ children: slides, className = "" }) {
  const [curr, setCurr] = useState(0);
  const totalSlides = React.Children.count(slides);

  const prev = () => {
    if (totalSlides === 0) return;
    setCurr((curr) => (curr === 0 ? totalSlides - 1 : curr - 1));
  };

  const next = () => {
    if (totalSlides === 0) return;
    setCurr((curr) => (curr === totalSlides - 1 ? 0 : curr + 1));
  };

  return (
    <div className={`relative overflow-hidden bg-[#102D46] ${className}`}>
      {/* Pista horizontal de diapositivas */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${curr * 100}%)` }}
      >
        {React.Children.map(slides, (slide, index) => (
          <div key={index} className="w-full min-w-full shrink-0">
            {slide}
          </div>
        ))}
      </div>

      {/* Flechas prev / next */}
      {totalSlides > 1 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Foto anterior"
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#102D46] shadow-md backdrop-blur-xs transition-all duration-200 hover:bg-white hover:scale-105 cursor-pointer"
          >
            <i className="bi bi-chevron-left text-base leading-none" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Siguiente foto"
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#102D46] shadow-md backdrop-blur-xs transition-all duration-200 hover:bg-white hover:scale-105 cursor-pointer"
          >
            <i className="bi bi-chevron-right text-base leading-none" />
          </button>
        </div>
      )}

      {/* Indicadores inferiores */}
      {totalSlides > 1 && (
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#102D46]/70 px-2.5 py-1.5 backdrop-blur-xs">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurr(i)}
              aria-label={`Ir a foto ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                curr === i ? "w-5 bg-[#8DC8E8]" : "w-2 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}