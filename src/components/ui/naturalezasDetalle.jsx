export const NaturalezasDetalle = ({ naturaleza }) => {
  const colores = {
    Buena: {
      principal: "#D6AD55",
      borde: "rgba(214,173,85,0.35)",
      fondo: "rgba(214,173,85,0.07)",
      brillo: "rgba(214,173,85,0.16)",
    },
    Neutral: {
      principal: "#A5ADB8",
      borde: "rgba(165,173,184,0.32)",
      fondo: "rgba(165,173,184,0.07)",
      brillo: "rgba(165,173,184,0.14)",
    },
    Caótica: {
      principal: "#D65B48",
      borde: "rgba(214,91,72,0.35)",
      fondo: "rgba(214,91,72,0.07)",
      brillo: "rgba(214,91,72,0.16)",
    },
    Oscura: {
      principal: "#A875CC",
      borde: "rgba(168,117,204,0.35)",
      fondo: "rgba(168,117,204,0.07)",
      brillo: "rgba(168,117,204,0.16)",
    },
  };

  const tema = colores[naturaleza.nombre] || colores.Neutral;

  return (
    <article
      id={naturaleza.nombre.toLowerCase().replace(/\s+/g, "-")}
      className="group/detalle relative isolate mb-7 scroll-mt-24 overflow-hidden rounded-xl border bg-[#11121A] shadow-xl transition-all duration-300 hover:shadow-2xl"
      style={{
        borderColor: tema.borde,
      }}
    >
      {/* Iluminación ambiental */}
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-[90px] transition-opacity duration-300 group-hover/detalle:opacity-100"
        style={{ backgroundColor: tema.brillo }}
      />

      {/* Imagen lateral y contenido */}
      <div className="relative flex flex-col md:min-h-[390px] md:flex-row">

        {/* Imagen */}
        <div className="relative h-56 shrink-0 md:absolute md:inset-y-0 md:left-0 md:h-full md:w-[38%]">
          <img
            src={naturaleza.imagen}
            alt={`Naturaleza ${naturaleza.nombre}`}
            className="h-full w-full object-cover object-center"
          />

          {/* Desvanecimiento horizontal */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#11121A] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-[#11121A]/15 md:to-[#11121A]" />

          {/* Sombra inferior */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#11121A] to-transparent md:hidden" />

          {/* Línea de identidad */}
          <div
            className="absolute bottom-0 left-0 h-1 w-full md:bottom-0 md:h-full md:w-[3px]"
            style={{
              background: `linear-gradient(90deg, ${tema.principal}, transparent)`,
            }}
          />
        </div>

        {/* Contenido principal */}
        <div className="relative z-10 min-w-0 flex-1 p-5 md:ml-[34%] md:p-6">

          <div className="mb-5">
            <span
              className="mb-2 block text-[10px] font-bold uppercase tracking-[0.3em]"
              style={{ color: tema.principal }}
            >
              Naturaleza
            </span>

            <h2
              className="text-2xl font-black uppercase tracking-[0.12em] sm:text-3xl"
              style={{
                color: tema.principal,
                textShadow: `0 0 25px ${tema.brillo}`,
              }}
            >
              {naturaleza.nombre}
            </h2>

            <div
              className="mt-3 h-[2px] w-20 rounded-full"
              style={{ backgroundColor: tema.principal }}
            />
          </div>

          <div className="space-y-3">
            {naturaleza.descripcion.map((parrafo, index) => (
              <p
                key={index}
                className="text-[13px] leading-6 text-slate-300"
              >
                {parrafo}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Estereotipos */}
      <div
        className="relative border-t px-5 py-5 sm:px-6"
        style={{ borderColor: tema.borde }}
      >
        <div className="mb-4 flex items-center gap-3">
          <h3
            className="text-xs font-black uppercase tracking-[0.2em]"
            style={{ color: tema.principal }}
          >
            Estereotipos
          </h3>

          <div
            className="h-px flex-1"
            style={{
              background: `linear-gradient(90deg, ${tema.borde}, transparent)`,
            }}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {naturaleza.estereotipos.map((estereotipo) => (
            <article
              key={estereotipo.nombre}
              className="group/estereotipo relative rounded-lg border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{
                backgroundColor: tema.fondo,
                borderColor: tema.borde,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = tema.principal;
                e.currentTarget.style.boxShadow = `0 0 20px ${tema.brillo}, inset 0 0 12px ${tema.fondo}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = tema.borde;
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <h4
                className="mb-3 text-sm font-bold transition-colors duration-300"
                style={{ color: tema.principal }}
              >
                {estereotipo.nombre}
              </h4>

              <p className="mb-4 text-[12px] leading-6 text-slate-300">
                {estereotipo.descripcion}
              </p>

              <div
                className="border-l-2 pl-3"
                style={{ borderColor: tema.principal }}
              >
                <p className="text-[12px] leading-6 text-slate-400">
                  {estereotipo.comportamiento}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </article>
  );
};