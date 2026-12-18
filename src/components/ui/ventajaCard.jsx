
export const VentajaCard = ({ ventaja }) => {
  const esVentaja = ventaja.puntos > 0;
  const esLegendaria = ventaja.puntos >= 9;

  return (
    <article className={`
      group relative isolate overflow-hidden rounded-2xl border
      ${esLegendaria
        ? esVentaja
          ? "border-[#e5bd68]/70"
          : "border-[#d94b70]/70"
        : esVentaja
          ? "border-[#a98b4f]/30 hover:border-[#d0ad65]/70"
          : "border-[#873f50]/35 hover:border-[#bd5365]/70"
      }
      ${esLegendaria
        ? "bg-gradient-to-br from-[#38301e] via-[#211c1c] to-[#111015] shadow-[0_0_35px_rgba(217,173,91,0.22)] hover:shadow-[0_0_55px_rgba(217,173,91,0.35)]"
        : "bg-gradient-to-br from-[#252329] via-[#17171d] to-[#101015] shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
      }
      transition-all duration-300
      hover:-translate-y-1
    `}>

      {/* ILUMINACIÓN AMBIENTAL */}
      <div className={`
        pointer-events-none absolute -right-20 -top-24
        ${esLegendaria ? "h-80 w-80 blur-[75px] opacity-25" : "h-64 w-64 blur-[90px] opacity-[0.12]"}
        rounded-full
        ${esVentaja ? "bg-[#d9ad5b]" : "bg-[#a52f49]"}
      `} />

      {/* BRILLO SECUNDARIO */}
      {esLegendaria && (
        <div className={`
          pointer-events-none absolute -bottom-24 -left-20
          h-64 w-64 rounded-full blur-[90px] opacity-20
          ${esVentaja ? "bg-[#f0c66c]" : "bg-[#d82d61]"}
        `} />
      )}

      {/* TEXTURA */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.05] via-transparent to-black/40" />

      {/* ORNAMENTO */}
      <div className={`
        pointer-events-none absolute right-0 top-0
        h-24 w-24 rounded-bl-[100%] border-b border-l opacity-20
        ${esVentaja ? "border-[#d9ad5b]" : "border-[#bd5365]"}
      `} />

      {/* DISTINTIVO ESPECIAL */}
      {esLegendaria && (
        <div className={`
          absolute right-4 top-3 z-10
          rounded-full border px-3 py-1
          text-[8px] font-black uppercase tracking-[0.25em]
          ${esVentaja
            ? "border-[#e5bd68]/40 bg-[#d9ad5b]/15 text-[#f2d28c]"
            : "border-[#d94b70]/40 bg-[#bd3657]/15 text-[#f18ba0]"
          }
        `}>
          ✦ EXCEPCIONAL
        </div>
      )}

      {/* CABECERA */}
      <header className={`relative flex items-center justify-between gap-3 px-5 ${esLegendaria ? "pt-12" : "pt-5"} pb-4`}>

        <div className="flex min-w-0 items-center gap-3">

          <div className={`
            flex h-12 w-12 shrink-0 items-center justify-center
            rounded-xl border text-2xl shadow-inner
            ${esVentaja
              ? "border-[#d9ad5b]/50 bg-[#d9ad5b]/15 text-[#f0cc7d]"
              : "border-[#bd5365]/50 bg-[#bd5365]/15 text-[#ec8294]"
            }
            ${esLegendaria ? "shadow-[0_0_20px_rgba(217,173,91,0.2)]" : ""}
          `}>
            {esLegendaria ? "✹" : esVentaja ? "✦" : "✧"}
          </div>

          <div className="min-w-0">
            <h3 className={`
              text-sm font-black uppercase tracking-wider
              ${esLegendaria ? "text-white text-base" : "text-[#eee7d8]"}
            `}>
              {ventaja.nombre}
            </h3>

            <span className={`
              mt-1 block text-[9px] font-bold uppercase tracking-[0.2em]
              ${esVentaja ? "text-[#c9a65e]" : "text-[#c46a79]"}
            `}>
              {esVentaja ? "Ventaja" : "Desventaja"}
            </span>
          </div>
        </div>

        {/* PUNTUACIÓN */}
        <div className={`
          flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2
          ${esVentaja
            ? "border-[#d9ad5b]/40 bg-[#d9ad5b]/[0.12] text-[#f0cc7d]"
            : "border-[#bd5365]/40 bg-[#bd5365]/[0.12] text-[#ed8195]"
          }
          ${esLegendaria ? "scale-110 shadow-[0_0_20px_rgba(217,173,91,0.2)]" : ""}
        `}>
          <span className="text-xs opacity-70">◆</span>
          <span className="font-mono text-lg font-black leading-none">
            {esVentaja ? "+" : ""}{ventaja.puntos}
          </span>
          <span className="text-[9px] font-bold uppercase opacity-60">
            pts
          </span>
        </div>
      </header>

      {/* SEPARADOR */}
      <div className={`
        relative mx-5 h-px
        ${esLegendaria
          ? "bg-gradient-to-r from-[#e5bd68]/70 via-white/20 to-transparent"
          : "bg-gradient-to-r from-[#d9ad5b]/30 via-white/10 to-transparent"
        }
      `} />

      {/* DESCRIPCIÓN */}
      <div className="relative px-5 py-5">
        <p className={`leading-[1.85] ${esLegendaria ? "text-sm text-[#eee3d0]" : "text-[13px] text-[#c9c5c0]"}`}>
          {ventaja.descripcion}
        </p>

        {/* REGLAS DEL SISTEMA */}
        {ventaja.sistema && (
          <div className={`
            mt-5 overflow-hidden rounded-xl border bg-[#0c0c12]/75 shadow-inner shadow-black/30
            ${esLegendaria ? "border-[#d9ad5b]/35" : "border-[#b69a65]/20"}
          `}>
            <div className="flex items-center gap-2 border-b border-[#b69a65]/15 bg-white/[0.02] px-4 py-3">
              <span className="text-xs text-[#d0ae70]">◈</span>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#d0ae70]">
                Efecto en el sistema
              </span>
            </div>

            <p className="px-4 py-3 text-xs leading-[1.85] text-[#d5d0c6]">
              {ventaja.sistema}
            </p>
          </div>
        )}
      </div>

      {/* ACENTO INFERIOR */}
      <div className={`
        relative h-[3px] transition-all duration-500
        ${esLegendaria ? "w-full opacity-80" : "w-0 group-hover:w-full"}
        ${esVentaja ? "bg-[#d9ad5b]" : "bg-[#bd5365]"}
      `} />

    </article>
  );
};



