
import React from "react";

export const CardAptitudEspecializada = ({
  nombre,
  dominio,
  descripcion,
  sistema,
  categoriaSabiduria = [],
  reglas = [],
  acciones = [],
}) => {
  return (
    <article className="group relative isolate overflow-hidden rounded-xl border border-[#665080]/50 bg-[#0d0b17] text-white shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-all duration-500 hover:border-[#a17bd1]/70 hover:shadow-[0_12px_45px_rgba(117,72,170,0.16)]">

      {/* AURA ARCANA */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-24 -top-28 h-72 w-72 rounded-full bg-violet-600/15 blur-[90px] transition-all duration-700 group-hover:bg-violet-500/25" />
        <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-indigo-600/[0.09] blur-[90px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(151,103,211,0.09),transparent_55%)]" />
      </div>

      {/* DETALLES ARCANOS */}
      <div className="pointer-events-none absolute right-5 top-5 select-none text-[42px] font-serif text-violet-300/[0.07] transition-all duration-700 group-hover:rotate-12 group-hover:text-violet-300/[0.13]">
        ✧
      </div>

      {/* CABECERA */}
      <header className="relative overflow-hidden border-b border-violet-300/15 bg-gradient-to-r from-[#21162f] via-[#171322] to-[#100e19] px-5 py-5 sm:px-6">

        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(115deg,transparent_35%,rgba(190,150,255,0.12)_50%,transparent_65%)]" />

        <div className="relative">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 rounded border border-violet-300/30 bg-violet-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#d3b4f5]">
              <span className="text-violet-300">✧</span>
              Habilidad especializada
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#82778f]">
              ZNK / ARCHIVO ARCANO
            </span>
          </div>

          <h3 className="text-xl font-bold tracking-wide text-[#f2eafa] sm:text-2xl">
            {nombre}
          </h3>

          {dominio && (
            <div className="mt-3 flex items-center gap-2">
              <span className="text-sm text-[#d1a85e]">✦</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#d1b477]">
                {dominio}
              </span>
            </div>
          )}

          <div className="mt-4 flex items-center gap-2">
            <div className="h-px w-12 bg-gradient-to-r from-violet-300/80 to-violet-300/0" />
            <span className="text-[10px] text-violet-300/70">✧</span>
            <div className="h-px w-12 bg-gradient-to-l from-violet-300/30 to-transparent" />
          </div>
        </div>
      </header>

      {/* DESCRIPCIÓN */}
      {descripcion && (
        <section className="relative px-5 py-5 sm:px-6">
          <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.19em] text-[#c5a0e9]">
            <span className="text-sm">✧</span>
            Descripción
          </h4>

          <p className="whitespace-pre-line text-[13px] leading-[1.85] text-[#c9c1d2]">
            {descripcion}
          </p>
        </section>
      )}

      {/* SISTEMA */}
      {sistema && (
        <section className="relative mx-4 mb-5 overflow-hidden rounded-lg border border-[#a17bd1]/25 bg-[#171322]/90 sm:mx-5">

          <div className="relative flex items-center gap-2 border-b border-violet-300/15 bg-gradient-to-r from-[#30213f] to-[#1c1729] px-4 py-3">
            <span className="text-sm text-[#d4b16e]">◈</span>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#e0c9f5]">
              Sistema
            </h4>
            <div className="ml-auto text-[10px] tracking-[0.25em] text-violet-300/40">
              ARCANA
            </div>
          </div>

          <div className="relative px-4 py-4 text-[13px] leading-[1.9] text-[#d1c8dc]">
            {sistema}
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />
        </section>
      )}

      {/* CATEGORÍA DE SABIDURÍA */}
      {categoriaSabiduria.length > 0 && (
        <section className="relative px-5 pb-5 sm:px-6">

          <div className="mb-3 flex items-center gap-2">
            <span className="text-sm text-[#d1a85e]">✧</span>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4b8ef]">
              Categoría de sabiduría
            </h4>
            <div className="h-px flex-1 bg-gradient-to-r from-violet-400/30 to-transparent" />
          </div>

          <div className="overflow-hidden rounded-lg border border-violet-300/20">
            <div className="grid grid-cols-[0.8fr_0.7fr_2fr] gap-2 bg-[#292039] px-3 py-3 text-[9px] font-bold uppercase tracking-wider text-[#d5b8ef]">
              <span>Sabiduría</span>
              <span className="text-center">Categoría</span>
              <span>Tiempo de estudio</span>
            </div>

            {categoriaSabiduria.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-[0.8fr_0.7fr_2fr] items-center gap-2 border-t border-violet-300/[0.07] px-3 py-3 text-[11px] ${
                  index % 2 === 0 ? "bg-[#15111f]" : "bg-[#1c1728]"
                }`}
              >
                <span className="font-semibold text-[#e3d5f2]">
                  {item.rango}
                </span>

                <span className="text-center">
                  <span className="inline-flex min-w-7 justify-center rounded border border-violet-300/30 bg-violet-400/10 px-2 py-1 font-bold text-[#d8b9f7] shadow-[0_0_12px_rgba(167,113,222,0.10)]">
                    {item.categoria}
                  </span>
                </span>

                <span className="leading-relaxed text-[#bcb2c9]">
                  {item.tiempo}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* REGLAS */}
      {reglas.length > 0 && (
        <section className="relative px-5 pb-5 sm:px-6">

          <div className="mb-3 flex items-center gap-2">
            <span className="text-sm text-[#d1a85e]">⚖</span>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d8bd91]">
              Consideraciones
            </h4>
            <div className="h-px flex-1 bg-gradient-to-r from-[#b99a60]/30 to-transparent" />
          </div>

          <div className="space-y-2">
            {reglas.map((regla, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg border border-[#a17b45]/25 bg-gradient-to-r from-[#292116] to-[#1b1720] p-3"
              >
                <div className="absolute bottom-0 left-0 top-0 w-[2px] bg-gradient-to-b from-[#d7b56d] to-transparent" />
                <p className="pl-2 text-[12px] leading-[1.8] text-[#d5c7ad]">
                  {regla}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ACCIONES */}
      {acciones.length > 0 && (
        <section className="relative px-5 pb-5 sm:px-6">

          <div className="mb-3 flex items-center gap-2">
            <span className="text-sm text-[#c6a0e9]">✦</span>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4b8ef]">
              Acciones especiales
            </h4>

            <span className="ml-auto rounded border border-violet-300/20 bg-violet-400/[0.08] px-2 py-1 text-[9px] font-semibold text-[#bda0dc]">
              {acciones.length} {acciones.length === 1 ? "TÉCNICA" : "TÉCNICAS"}
            </span>
          </div>

          <div className="space-y-3">
            {acciones.map((accion, index) => (
              <div
                key={index}
                className="group/accion relative overflow-hidden rounded-lg border border-violet-300/15 bg-gradient-to-br from-[#21192e] via-[#191523] to-[#14111d] p-4 transition-all duration-300 hover:border-violet-300/40 hover:shadow-[0_0_22px_rgba(139,92,190,0.10)]"
              >
                <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-violet-500/[0.08] blur-2xl transition-all group-hover/accion:bg-violet-400/15" />

                <div className="relative flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-violet-300/25 bg-violet-400/10 text-sm text-[#d8b7fa]">
                    ✧
                  </span>

                  <h5 className="text-[13px] font-bold tracking-wide text-[#e9d9f7]">
                    {accion.nombre}
                  </h5>
                </div>

                {accion.descripcion && (
                  <p className="relative mt-3 whitespace-pre-line border-l border-violet-300/25 pl-4 text-[12px] leading-[1.85] text-[#bdb4c9]">
                    {accion.descripcion}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CIERRE ARCANO */}
      <div className="relative flex items-center justify-center gap-3 border-t border-violet-300/10 py-2.5">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-violet-400/30" />
        <span className="text-[10px] text-[#b99a60]/70">✧</span>
        <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-violet-300/35">
          Zepiro no Kioku
        </span>
        <span className="text-[10px] text-[#b99a60]/70">✧</span>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-violet-400/30" />
      </div>

    </article>
  );
};
