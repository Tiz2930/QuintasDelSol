import React from "react";

const BotonAgua = ({
  href,
  children,
  className = "",
  target,
  rel,
  onClick,
  variant = "agua",
}) => {
  if (variant === "amarillo") {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#102D46] border border-amber-200/60 px-7 py-3.5 font-semibold transition-all duration-300 shadow-lg hover:shadow-amber-400/25 ${className}`}
      >
        <span className="inline-flex items-center gap-2">{children}</span>
      </a>
    );
  }

  const esCeleste = variant === "celeste";

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      className={`btn-ola-qds group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-semibold transition-colors duration-500 shadow-lg ${
        esCeleste
          ? "bg-[#8DC8E8] border border-white/40 text-[#102D46] hover:text-[#102D46]"
          : "bg-[#102D46] border border-[#8DC8E8]/40 text-white hover:text-[#102D46]"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="ola-nivel pointer-events-none absolute inset-x-0 top-full h-[140%] w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        <svg
          className="h-full w-[200%] max-w-none"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            className="ola-onda-trasera"
            fill={esCeleste ? "#BCE3F7" : "#39769D"}
            d="M0,24 C150,4 300,44 450,24 C600,4 750,44 900,24 C1050,4 1150,24 1200,24 L1200,120 L0,120 Z"
          />
          <path
            className="ola-onda-delantera"
            fill={esCeleste ? "#FFFFFF" : "#8DC8E8"}
            d="M0,32 C150,52 300,12 450,32 C600,52 750,12 900,32 C1050,52 1150,32 1200,32 L1200,120 L0,120 Z"
          />
        </svg>
      </span>

      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </a>
  );
};

export default BotonAgua;