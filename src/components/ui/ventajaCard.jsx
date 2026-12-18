
export const VentajaCard = ({ ventaja }) => {
  const esVentaja = ventaja.puntos > 0;

  return (
    <article className={`
      group relative isolate overflow-hidden
      rounded-2xl border
      ${esVentaja
        ? "border-[#a98b4f]/30 hover:border-[#d0ad65]/70"
        : "border-[#873f50]/35 hover:border-[#bd5365]/70"
      }
      bg-gradient-to-br from-[#252329] via-[#17171d] to-[#101015]
      shadow-[0_10px_35px_rgba(0,0,0,0.45)]
      transition-all duration-300
      hover:-translate-y-1
      hover:shadow-[0_16px_40px_rgba(0,0,0,0.6)]
    `}>

      {/* ILUMINACIÓN AMBIENTAL */}
      <div className={`
        pointer-events-none absolute -right-20 -top-24
        h-64 w-64 rounded-full blur-[90px] opacity-[0.12]
        ${esVentaja ? "bg-[#d9ad5b]" : "bg-[#a52f49]"}
      `} />

      {/* TEXTURA Y PROFUNDIDAD */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.035] via-transparent to-black/30" />

      {/* DETALLE ORNAMENTAL */}
      <div className={`
        pointer-events-none absolute right-0 top-0
        h-24 w-24 rounded-bl-[100%] border-b border-l opacity-20
        ${esVentaja ? "border-[#d9ad5b]" : "border-[#bd5365]"}
      `} />

      {/* CABECERA */}
      <header className="relative flex items-center justify-between gap-3 px-5 pt-5 pb-4">

        <div className="flex min-w-0 items-center gap-3">

          <div className={`
            flex h-11 w-11 shrink-0 items-center justify-center
            rounded-xl border text-xl shadow-inner
            ${esVentaja
              ? "border-[#d9ad5b]/35 bg-[#d9ad5b]/[0.09] text-[#e2bd72]"
              : "border-[#bd5365]/35 bg-[#bd5365]/[0.09] text-[#d66b7b]"
            }
          `}>
            {esVentaja ? "✦" : "✧"}
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#eee7d8] transition-colors group-hover:text-white">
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
          flex shrink-0 items-center gap-1.5
          rounded-lg border px-3 py-2
          ${esVentaja
            ? "border-[#d9ad5b]/30 bg-[#d9ad5b]/[0.07] text-[#e0ba6b]"
            : "border-[#bd5365]/30 bg-[#bd5365]/[0.07] text-[#d66b7b]"
          }
        `}>
          <span className="text-xs opacity-60">◆</span>
          <span className="font-mono text-lg font-black leading-none">
            {esVentaja ? "+" : ""}{ventaja.puntos}
          </span>
          <span className="text-[9px] font-bold uppercase opacity-50">
            pts
          </span>
        </div>
      </header>

      {/* SEPARADOR */}
      <div className="relative mx-5 h-px bg-gradient-to-r from-[#d9ad5b]/30 via-white/10 to-transparent" />

      {/* DESCRIPCIÓN */}
      <div className="relative px-5 py-5">
        <p className="text-[13px] leading-[1.85] text-[#c9c5c0]">
          {ventaja.descripcion}
        </p>

        {/* REGLAS DEL SISTEMA */}
        {ventaja.sistema && (
          <div className="mt-5 overflow-hidden rounded-xl border border-[#b69a65]/20 bg-[#0c0c12]/75 shadow-inner shadow-black/30">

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
        relative h-[2px] w-0 transition-all duration-500
        group-hover:w-full
        ${esVentaja ? "bg-[#d9ad5b]" : "bg-[#bd5365]"}
      `} />

    </article>
  );
};



