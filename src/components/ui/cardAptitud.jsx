
import React from "react";

export const CardAptitud = ({
  nombre,
  tipo = "Conocimiento",
  descripcion,
  sistema,
  categoriaSabiduria = [],
  reglas = [],
  acciones = [],
  maestria,
  aptitudImg,
}) => {
  const esConocimiento = tipo === "Conocimiento";

  const tema = esConocimiento
    ? {
        // CONOCIMIENTO — VERDE ESMERALDA
        borde: "border-[#26875b]/50",
        hover: "hover:border-[#4ade80]/80",
        brillo: "bg-emerald-500/[0.14]",
        acento: "text-[#4ade80]",
        acentoClaro: "text-[#a7f3c5]",
        texto: "text-[#d0f5df]",
        fondo: "bg-[#10231c]",
        fondoAlternativo: "bg-[#163026]",
        panel: "bg-[#142b22]",
        panelHeader: "bg-[#1c3d2e]",
        panelBorde: "border-[#328b61]/40",
        gradiente: "from-[#16432e] via-[#183025] to-[#10151e]",
        linea: "from-[#4ade80] via-[#16a34a] to-transparent",
        hoverPanel: "hover:border-[#4ade80]/60",
      }
    : {
        // HABILIDAD — ROJO CARMESÍ
        borde: "border-[#a83243]/50",
        hover: "hover:border-[#fb536b]/80",
        brillo: "bg-rose-600/[0.14]",
        acento: "text-[#ff657b]",
        acentoClaro: "text-[#ffc0ca]",
        texto: "text-[#f8d5da]",
        fondo: "bg-[#28151b]",
        fondoAlternativo: "bg-[#351b23]",
        panel: "bg-[#2b191f]",
        panelHeader: "bg-[#48212c]",
        panelBorde: "border-[#a83243]/40",
        gradiente: "from-[#521d2b] via-[#301a21] to-[#10151e]",
        linea: "from-[#fb536b] via-[#e11d48] to-transparent",
        hoverPanel: "hover:border-[#fb536b]/60",
      };

  return (
    <article className={`group relative overflow-hidden rounded-xl border ${tema.borde} ${tema.hover} bg-[#10151e] text-white shadow-[0_8px_28px_rgba(0,0,0,0.4)] transition-all duration-300`}>

      <div className={`pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full ${tema.brillo} blur-[75px]`} />

      {/* IMAGEN Y DESCRIPCIÓN */}
      <div className="grid grid-cols-1 border-b border-white/10 md:grid-cols-[minmax(280px,0.85fr)_1.4fr]">

        {aptitudImg && (
          <div className="relative min-h-[300px] overflow-hidden bg-[#10151e] md:min-h-full">

            <img
              src={aptitudImg}
              alt={nombre}
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />

            {/* ESFUMADO HACIA LA DESCRIPCIÓN */}
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-40 bg-gradient-to-r from-transparent via-[#10151e]/70 to-[#10151e] md:block" />

            {/* ESFUMADO INFERIOR */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#10151e]/70 to-transparent md:hidden" />

          </div>
        )}

        {/* INFORMACIÓN */}
        <div className="relative flex flex-col justify-center bg-[#10151e] px-6 py-7 md:px-8 md:py-9">

          <div className="mb-4 flex items-center gap-2">
            <span className={`rounded border ${tema.panelBorde} ${tema.fondo} px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${tema.acentoClaro}`}>
              {tipo}
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
              ZNK · APTITUD
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-wide text-white sm:text-3xl">
            {nombre}
          </h2>

          <div className={`mt-3 mb-5 h-[2px] w-24 bg-gradient-to-r ${tema.linea}`} />

          {descripcion && (
            <section>
              <h3 className={`mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] ${tema.acento}`}>
                <span>✦</span>
                Descripción
              </h3>

              <p className="whitespace-pre-line text-[13px] leading-[1.8] text-[#d0d8e2]">
                {descripcion}
              </p>
            </section>
          )}

        </div>
      </div>

      {/* SISTEMA */}
      {sistema && (
        <section className={`relative mx-4 mb-5 mt-5 overflow-hidden rounded-lg border ${tema.panelBorde} ${tema.panel}`}>
          <div className={`flex items-center gap-2 border-b ${tema.panelBorde} ${tema.panelHeader} px-4 py-3`}>
            <span className={`text-sm ${tema.acento}`}>◈</span>
            <h3 className={`text-[10px] font-bold uppercase tracking-[0.18em] ${tema.acentoClaro}`}>
              Sistema
            </h3>
          </div>

          <div className="px-4 py-4 text-[13px] leading-[1.8] text-[#d0d8e2]">
            {sistema}
          </div>
        </section>
      )}

      {/* CATEGORÍA DE SABIDURÍA */}
      {categoriaSabiduria.length > 0 && (
        <section className="relative px-5 pb-5">
          <div className="mb-3 flex items-center gap-2">
            <span className={tema.acento}>◈</span>
            <h3 className={`text-[11px] font-bold uppercase tracking-[0.16em] ${tema.acentoClaro}`}>
              Categoría de sabiduría
            </h3>
          </div>

          <div className={`overflow-hidden rounded-lg border ${tema.panelBorde}`}>
            <div className={`grid grid-cols-[1fr_0.7fr_2fr] gap-2 ${tema.panelHeader} px-3 py-3 text-[9px] font-bold uppercase tracking-wider ${tema.acentoClaro}`}>
              <span>Sabiduría</span>
              <span className="text-center">Categoría</span>
              <span>Tiempo de estudio</span>
            </div>

            {categoriaSabiduria.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-[1fr_0.7fr_2fr] items-center gap-2 px-3 py-3 text-[11px] ${
                  index % 2 === 0 ? tema.fondo : tema.fondoAlternativo
                }`}
              >
                <span className="font-semibold text-[#e3eaf2]">
                  {item.rango}
                </span>

                <span className="text-center">
                  <span className={`inline-flex min-w-7 justify-center rounded border ${tema.panelBorde} ${tema.panelHeader} px-2 py-1 font-bold ${tema.acentoClaro}`}>
                    {item.categoria}
                  </span>
                </span>

                <span className="leading-relaxed text-[#c4ced9]">
                  {item.tiempo}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* REGLAS GENERALES */}
      {reglas.length > 0 && (
        <section className="relative px-5 pb-5">
          <div className={`mb-3 flex items-center gap-2 border-b border-white/10 pb-2 ${tema.acentoClaro}`}>
            <span>⚖</span>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.17em]">
              Reglas y consideraciones
            </h3>
          </div>

          <div className="space-y-2">
            {reglas.map((regla, index) => (
              <div
                key={index}
                className={`rounded-lg border ${tema.panelBorde} ${tema.panel} p-3`}
              >
                <p className="text-[12px] leading-[1.8] text-[#d0d8e2]">
                  {regla}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ACCIONES */}
      {acciones.length > 0 && (
        <section className="relative px-5 pb-5">
          <div className={`mb-3 flex items-center justify-between gap-3 border-b border-white/10 pb-2 ${tema.acentoClaro}`}>
            <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em]">
              <span className="text-sm">⚔</span>
              Acciones de {nombre}
            </h3>

            <span className="text-[10px] text-white/50">
              {acciones.length} {acciones.length === 1 ? "acción" : "acciones"}
            </span>
          </div>

          <div className="space-y-2">
            {acciones.map((accion, index) => (
              <div
                key={index}
                className={`rounded-lg border border-white/[0.07] ${tema.panel} p-4 transition-colors ${tema.hoverPanel}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-[13px] font-semibold text-[#e5eaf0]">
                    {accion.nombre}
                  </h4>

                  {accion.dificultad && (
                    <span className={`shrink-0 rounded border ${tema.panelBorde} ${tema.panelHeader} px-2 py-1 text-[9px] font-bold ${tema.acentoClaro}`}>
                      Dif. {accion.dificultad}
                    </span>
                  )}
                </div>

                {accion.descripcion && (
                  <p className="mt-2 whitespace-pre-line text-[12px] leading-[1.8] text-[#c4ced9]">
                    {accion.descripcion}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* MAESTRÍA */}
      {maestria && (
        <section className={`relative overflow-hidden border-t ${tema.panelBorde} bg-gradient-to-br ${tema.gradiente} px-5 py-5`}>

          <div className={`pointer-events-none absolute -right-10 -bottom-16 h-40 w-40 rounded-full ${tema.brillo} blur-[55px]`} />

          <div className="relative">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] ${tema.acentoClaro}`}>
                <span className="text-base">✧</span>
                Maestría
              </h3>

              <span className={`rounded border ${tema.panelBorde} ${tema.panelHeader} px-2.5 py-1 text-[10px] font-bold tracking-wide ${tema.acentoClaro}`}>
                {maestria.requisito ?? 60} puntos
              </span>
            </div>

            <h4 className="text-xl font-bold text-white">
              {maestria.nombre}
            </h4>

            {maestria.descripcion && (
              <p className="mt-3 whitespace-pre-line text-[13px] leading-[1.85] text-[#d0d8e2]">
                {maestria.descripcion}
              </p>
            )}

            {/* REGLAS DE MAESTRÍA */}
            {maestria.reglas?.length > 0 && (
              <div className={`mt-4 border-t ${tema.panelBorde} pt-4`}>
                <h5 className={`mb-3 text-[10px] font-bold uppercase tracking-[0.16em] ${tema.acentoClaro}`}>
                  Condiciones y reglas
                </h5>

                <div className="space-y-2">
                  {maestria.reglas.map((regla, index) => (
                    <div
                      key={index}
                      className={`rounded-lg border ${tema.panelBorde} ${tema.fondo}/70 p-3`}
                    >
                      <p className="text-[12px] leading-[1.8] text-[#d0d8e2]">
                        {regla}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SEPARADOR FINAL */}
      <div className={`h-[2px] bg-gradient-to-r from-transparent ${
        esConocimiento ? "via-[#4ade80]/70" : "via-[#fb536b]/70"
      } to-transparent`} />

    </article>
  );
};
