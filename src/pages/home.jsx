
import React from "react";
import escudoZnk from "../assets/images/escudoZnk.jpeg";

const Home = () => {
  const [logoTilt, setLogoTilt] = React.useState({ x: 0, y: 0 });

  const moverLogo = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setLogoTilt({
      x: y * -18,
      y: x * 18,
    });
  };

  const pilares = [
    {
      titulo: "Fantasía",
      detalle: "Un universo medieval lleno de magia.",
      icono: "✧",
      color: "from-violet-500/30",
      simbolo: "魔",
    },
    {
      titulo: "Aventuras",
      detalle: "Desafíos, peligros y nuevas historias.",
      icono: "⚔",
      color: "from-amber-500/25",
      simbolo: "冒",
    },
    {
      titulo: "Determinación",
      detalle: "El esfuerzo por alcanzar los sueños.",
      icono: "✦",
      color: "from-blue-500/25",
      simbolo: "心",
    },
  ];

  return (
   <main className="relative min-h-screen overflow-hidden bg-[#080913] text-white selection:bg-violet-500/50 pt-20">

      {/* HERO */}
      <section
        id="inicio"
        className="relative isolate min-h-[650px] flex items-center overflow-hidden"
      >
        <div className="absolute inset-0 -z-30 bg-[#080913]" />

        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_45%,rgba(111,54,198,0.30),transparent_42%),radial-gradient(ellipse_at_15%_80%,rgba(35,73,151,0.22),transparent_45%)]" />

        <div
          className="absolute inset-0 -z-10 opacity-[0.055]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "5px 5px",
          }}
        />

        <div
          className="absolute inset-0 -z-10 opacity-[0.12]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(115deg, transparent 0px, transparent 80px, rgba(167,139,250,.5) 81px, transparent 82px)
            `,
          }}
        />

        <div className="absolute top-[14%] left-[8%] w-2 h-2 bg-violet-300 rotate-45 shadow-[0_0_25px_8px_rgba(167,139,250,.45)]" />
        <div className="absolute top-[30%] right-[12%] w-1 h-1 bg-amber-200 shadow-[0_0_20px_7px_rgba(251,191,36,.6)]" />
        <div className="absolute bottom-[20%] left-[48%] w-2 h-2 bg-violet-300 rotate-45 shadow-[0_0_20px_7px_rgba(167,139,250,.5)]" />

        <div className="absolute top-0 left-8 bottom-0 hidden xl:flex flex-col items-center gap-5 opacity-30">
          <div className="w-px flex-1 bg-gradient-to-b from-transparent via-violet-300 to-transparent" />
          <span className="text-[9px] tracking-[0.5em] [writing-mode:vertical-rl] text-violet-200">
            ZEPIRO NO KIOKU
          </span>
          <div className="w-px flex-1 bg-gradient-to-b from-transparent via-violet-300 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1300px] w-full mx-auto px-6 lg:px-16 py-16 grid lg:grid-cols-[1.1fr_0.9fr] items-center gap-2">

          {/* PRESENTACIÓN */}
          <div className="relative z-20 text-center lg:text-left">

            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-[#d5b56c]" />
              <p className="text-[#e4c77f] text-[9px] sm:text-[10px] font-black tracking-[0.35em] uppercase">
                Bienvenidos a un nuevo universo
              </p>
              <span className="w-8 h-[2px] bg-[#d5b56c] lg:hidden" />
            </div>

            <h1 className="relative font-black leading-[0.82] tracking-[-0.075em]">

              <span className="block text-[clamp(3rem,6.5vw,6.2rem)] text-white drop-shadow-[4px_5px_0px_rgba(93,57,151,.7)]">
                RECUERDOS
              </span>

              <span className="relative block mt-4 text-[clamp(2.8rem,6vw,5.8rem)] text-transparent bg-clip-text bg-gradient-to-b from-[#fff0bd] via-[#d5ad5d] to-[#94652d] drop-shadow-[0_5px_20px_rgba(197,164,91,.18)]">
                DEL ZEPIRO
              </span>

              <span className="block mt-5 h-[3px] w-3/4 mx-auto lg:mx-0 bg-gradient-to-r from-violet-500 via-[#d5ad5d] to-transparent skew-x-[-25deg]" />
            </h1>

            <p className="mt-6 text-base sm:text-xl tracking-[0.45em] text-violet-200 font-medium">
              ゼピロの思い出
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-3 mt-6">
              <span className="text-[#e2c47c]">✦</span>
              <span className="w-20 h-px bg-gradient-to-r from-[#c5a45b] to-transparent" />
              <span className="text-violet-300 text-xs">✧</span>
            </div>

            <h2 className="mt-6 text-lg sm:text-xl font-black tracking-wide">
              ¡Bienvenidos a Zepiro no Kioku!
            </h2>

            <p className="mt-4 max-w-lg mx-auto lg:mx-0 text-xs sm:text-sm leading-7 text-slate-300/75">
              Un juego de rol estilo anime donde nos sumergiremos en la
              fantasía de interpretar personajes adolescentes, quienes,
              bajo el dominio de su propio ki, se lanzarán a un sinfín
              de aventuras en la búsqueda de cumplir sus sueños.
            </p>

            <a
              href="#universo"
              className="
                group relative inline-flex items-center gap-4 mt-7
                px-6 py-3 overflow-hidden
                border border-[#e4c77f]/70
                bg-gradient-to-r from-[#b78b3f] to-[#e4c77f]
                text-[#17111b] font-black text-[10px]
                tracking-[0.18em] uppercase
                shadow-[4px_4px_0px_rgba(92,54,146,.55)]
                hover:translate-y-[-2px]
                transition-all duration-300
              "
            >
              <span className="absolute inset-0 bg-white/30 translate-x-[-110%] skew-x-[-25deg] group-hover:translate-x-[150%] transition-transform duration-700" />
              <span className="relative z-10">Descubrir el universo</span>
              <span className="relative z-10 text-lg group-hover:translate-x-2 transition-transform">→</span>
            </a>

          </div>

          {/* ESCUDO */}
          <div
            className="relative flex items-center justify-center min-h-[400px] lg:min-h-[550px] group/logo"
            onMouseMove={moverLogo}
            onMouseLeave={() => setLogoTilt({ x: 0, y: 0 })}
          >

            <div className="
              absolute w-[320px] h-[320px] sm:w-[500px] sm:h-[500px]
              rounded-full bg-violet-600/20 blur-[100px]
              group-hover/logo:bg-violet-500/35
              group-hover/logo:scale-125
              transition-all duration-700
            " />

            <div className="
              absolute w-[280px] h-[280px] sm:w-[430px] sm:h-[430px]
              rounded-full bg-blue-600/10 blur-[80px]
              group-hover/logo:bg-blue-500/25
              group-hover/logo:scale-125
              transition-all duration-700
            " />

            <div className="
              absolute w-[230px] h-[230px] sm:w-[380px] sm:h-[380px]
              rounded-full border-[2px] border-violet-400/20
              group-hover/logo:border-violet-300/60
              group-hover/logo:scale-125
              group-hover/logo:opacity-0
              transition-all duration-1000
            " />

            <div className="
              absolute w-[300px] h-[300px] sm:w-[480px] sm:h-[480px]
              rounded-full border border-dashed border-[#e5c77d]/40
              animate-[spin_35s_linear_infinite]
              group-hover/logo:animate-[spin_5s_linear_infinite]
            " />

            <div className="
              absolute w-[250px] h-[250px] sm:w-[390px] sm:h-[390px]
              rounded-full border-2 border-violet-400/25
              border-t-violet-300/80
              animate-[spin_18s_linear_infinite_reverse]
              group-hover/logo:border-violet-300/70
              group-hover/logo:animate-[spin_4s_linear_infinite]
            " />

            <div className="
              absolute w-[210px] h-[210px] sm:w-[330px] sm:h-[330px]
              border-2 border-[#e5c77d]/40 rotate-45
              group-hover/logo:rotate-[135deg]
              group-hover/logo:scale-110
              transition-all duration-1000
            " />

            <div className="
              absolute w-[190px] h-[190px] sm:w-[300px] sm:h-[300px]
              border border-violet-300/30 rotate-[22deg]
              group-hover/logo:rotate-[112deg]
              transition-all duration-1000
            " />

            <div className="
              absolute w-[350px] h-[2px]
              bg-gradient-to-r from-transparent via-violet-300/70 to-transparent
              rotate-45 blur-[1px]
              opacity-30 group-hover/logo:opacity-100
              group-hover/logo:scale-150
              transition-all duration-500
            " />

            <div className="
              absolute w-[350px] h-[2px]
              bg-gradient-to-r from-transparent via-[#f3d58d]/70 to-transparent
              -rotate-45 blur-[1px]
              opacity-20 group-hover/logo:opacity-100
              group-hover/logo:scale-150
              transition-all duration-500
            " />

            <span className="absolute top-[12%] left-[18%] text-2xl text-[#ffe5a0] animate-pulse drop-shadow-[0_0_15px_rgba(229,199,125,.9)]">✦</span>
            <span className="absolute top-[22%] right-[12%] text-xl text-violet-300 animate-pulse drop-shadow-[0_0_15px_rgba(167,139,250,.9)]">✧</span>
            <span className="absolute bottom-[15%] left-[12%] text-xl text-blue-300 animate-pulse">✦</span>
            <span className="absolute bottom-[18%] right-[15%] text-2xl text-[#ffe5a0] animate-pulse">✧</span>

            {/* LOGO: SE MANTIENE GRANDE */}
            <div className="
              relative z-10 w-full max-w-[490px] aspect-square
              flex items-center justify-center
              animate-[logoFloat_4s_ease-in-out_infinite]
            ">

              <div className="
                absolute inset-[12%] rounded-full
                bg-violet-500/20 blur-[45px]
                group-hover/logo:bg-violet-400/40
                group-hover/logo:blur-[65px]
                transition-all duration-500
              " />

              <img
                src={escudoZnk}
                alt="Escudo de ZNK"
                draggable="false"
                style={{
                  transform: `
                    perspective(900px)
                    rotateX(${logoTilt.x}deg)
                    rotateY(${logoTilt.y}deg)
                    scale(1.02)
                  `,
                }}
                className="
                  relative z-10
                  w-[90%] h-[90%]
                  object-contain
                  transition-transform duration-200 ease-out
                  drop-shadow-[0_0_20px_rgba(139,92,246,.55)]
                  group-hover/logo:drop-shadow-[0_0_45px_rgba(167,139,250,.85)]
                  group-hover/logo:scale-110
                "
              />

              <div className="
                absolute inset-0 z-20 pointer-events-none
                bg-gradient-to-tr from-transparent via-white/20 to-transparent
                opacity-0 group-hover/logo:opacity-100
                transition-opacity duration-300
                mix-blend-screen
              " />

            </div>

           

          </div>

        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-4 opacity-50">
          <span className="w-8 h-px bg-violet-300" />
          <span className="text-[8px] tracking-[0.4em] text-violet-200">SCROLL TO EXPLORE</span>
          <span className="w-8 h-px bg-violet-300" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0b0b15] to-transparent pointer-events-none" />

      </section>


      {/* EL UNIVERSO */}
      <section
        id="universo"
        className="relative isolate py-20 sm:py-24 px-6 overflow-hidden bg-[#0b0b15]"
      >

        <div className="absolute -left-40 top-20 w-[400px] h-[400px] bg-violet-800/15 rounded-full blur-[130px]" />
        <div className="absolute -right-40 bottom-0 w-[400px] h-[400px] bg-blue-800/10 rounded-full blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "5px 5px",
          }}
        />

        <div className="relative max-w-6xl mx-auto">

          <div className="text-center mb-12">

            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="w-10 h-[2px] bg-violet-400" />
              <p className="text-violet-300 text-[9px] tracking-[0.5em] uppercase font-black">
                Un mundo por descubrir
              </p>
              <span className="w-10 h-[2px] bg-violet-400" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.05em]">
              Un sinfín de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-[#d7b96d] to-[#a78bfa]">
                aventuras.
              </span>
            </h2>

            <div className="mt-5 flex justify-center gap-2">
              <span className="w-2 h-2 rotate-45 bg-[#d5b56c]" />
              <span className="w-12 h-[2px] bg-gradient-to-r from-[#d5b56c] to-violet-400" />
              <span className="w-2 h-2 rotate-45 bg-violet-400" />
            </div>

          </div>

          {/* TEXTO PRINCIPAL */}
          <div className="relative max-w-4xl mx-auto">

            <div className="absolute -top-5 -left-2 sm:-left-6 text-6xl text-violet-400/30 font-serif">“</div>
            <div className="absolute -bottom-10 -right-2 sm:-right-6 text-6xl text-violet-400/30 font-serif">”</div>

            <div className="
              relative overflow-hidden
              border-y border-violet-400/30
              bg-gradient-to-r from-[#21152f]/80 via-[#171426]/90 to-[#151c35]/80
              px-6 sm:px-12 py-9 sm:py-11
              shadow-[0_15px_60px_rgba(0,0,0,.25)]
            ">

              <div className="absolute top-0 left-0 w-24 h-[3px] bg-gradient-to-r from-[#d5b56c] to-transparent" />
              <div className="absolute bottom-0 right-0 w-24 h-[3px] bg-gradient-to-l from-violet-400 to-transparent" />

              <div className="absolute -right-10 -bottom-16 text-[140px] font-black text-white/[0.025] select-none">Z</div>

              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-5 bg-[#0b0b15] text-[#d6b76d] text-lg">✦</div>

              <p className="relative z-10 text-center text-xs sm:text-sm leading-8 text-slate-200/80">
                Las tramas que vivirán nuestros personajes transcurren
                en un universo medieval lleno de magia, peligros y acción.
                Allí, saga tras saga, con gran esfuerzo y determinación,
                superando un sinfín de desafíos, nuestros protagonistas
                acabarán descubriendo los secretos que les deparan las
                enigmáticas 108 Estrellas del Destino.
              </p>

            </div>

          </div>

          {/* PILARES */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">

            {pilares.map((item, index) => (
              <article
                key={item.titulo}
                className="
                  group relative isolate overflow-hidden
                  min-h-[175px]
                  border border-violet-300/15
                  bg-[#111321]
                  hover:border-[#d5b56c]/60
                  transition-all duration-500
                  hover:-translate-y-1
                  shadow-[0_12px_35px_rgba(0,0,0,.2)]
                "
              >

                <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${item.color} to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />

                <div
                  className="absolute inset-0 -z-10 opacity-[0.06]"
                  style={{
                    backgroundImage: "radial-gradient(white 1px, transparent 1px)",
                    backgroundSize: "5px 5px",
                  }}
                />

                <span className="absolute -right-2 -bottom-8 text-[110px] font-black text-white/[0.035] group-hover:text-violet-200/[0.08] transition-colors select-none">
                  {item.simbolo}
                </span>

                <div className="relative p-6">

                  <div className="flex items-center justify-between">
                    <span className="text-2xl text-[#d5b56c] group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                      {item.icono}
                    </span>

                    <span className="text-[8px] font-black tracking-[0.3em] text-violet-300/50">
                      ZNK / 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-black tracking-wide group-hover:text-[#e8ce91] transition-colors">
                    {item.titulo}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    {item.detalle}
                  </p>

                  <div className="mt-5 flex items-center gap-2">
                    <span className="w-7 h-[2px] bg-[#d5b56c] group-hover:w-12 transition-all duration-500" />
                    <span className="w-1 h-1 rotate-45 bg-violet-400" />
                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>


   
{/* 108 ESTRELLAS DEL DESTINO */}
<section
  id="estrellas"
  className="relative isolate overflow-hidden px-5 py-14 sm:py-16 bg-[#100d20]"
>
  {/* FONDO */}
  <div className="absolute inset-0 -z-30 bg-[#100d20]" />

  <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_45%,rgba(100,55,190,.25),transparent_65%)]" />

  {/* NEBLINA */}
  <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
    <div className="absolute -left-24 top-10 h-64 w-[70%] rounded-full bg-violet-600/20 blur-[90px] animate-pulse" />
    <div className="absolute -right-24 top-24 h-72 w-[70%] rounded-full bg-indigo-500/20 blur-[100px] animate-pulse" />
    <div className="absolute -bottom-20 left-[15%] h-64 w-[75%] rounded-full bg-fuchsia-600/20 blur-[100px]" />

    <div className="absolute top-[35%] -left-[20%] h-32 w-[140%] rotate-[-12deg] bg-gradient-to-r from-transparent via-violet-300/15 to-transparent blur-3xl animate-[fog_14s_ease-in-out_infinite_alternate]" />
    <div className="absolute bottom-[15%] -right-[20%] h-40 w-[140%] rotate-[10deg] bg-gradient-to-r from-transparent via-blue-300/15 to-transparent blur-3xl animate-[fog_18s_ease-in-out_infinite_alternate]" />

    {/* DESTELLOS EN LA NEBLINA */}
    {Array.from({ length: 35 }).map((_, i) => (
      <span
        key={i}
        className="absolute rounded-full bg-violet-100 animate-pulse"
        style={{
          width: `${2 + (i % 3)}px`,
          height: `${2 + (i % 3)}px`,
          top: `${(i * 37) % 100}%`,
          left: `${(i * 61) % 100}%`,
          opacity: 0.25 + (i % 4) * 0.15,
          boxShadow: "0 0 12px 3px rgba(190,140,255,.8), 0 0 24px rgba(130,70,255,.5)",
          animationDelay: `${i * 0.2}s`,
          animationDuration: `${2 + (i % 4)}s`,
        }}
      />
    ))}

    {/* DESTELLOS DORADOS */}
    {[18, 43, 71, 88].map((pos, i) => (
      <span
        key={i}
        className="absolute h-1 w-1 rounded-full bg-amber-100 animate-ping"
        style={{
          top: `${pos}%`,
          left: `${[20, 78, 43, 88][i]}%`,
          boxShadow: "0 0 15px 5px rgba(255,205,110,.8)",
          animationDelay: `${i * 0.7}s`,
        }}
      />
    ))}
  </div>

  {/* CONTENIDO */}
  <div className="relative z-10 max-w-4xl mx-auto">

    <div className="flex items-center justify-center gap-3 mb-5">
      <span className="w-8 h-px bg-[#d5b56c]" />
      <p className="text-[#e4c77f] text-[9px] tracking-[0.45em] uppercase font-black">
        El misterio del destino
      </p>
      <span className="w-8 h-px bg-[#d5b56c]" />
    </div>

    {/* NÚCLEO DE LAS 108 ESTRELLAS */}
    <div className="relative flex justify-center items-center mb-5">

      <div className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-violet-300/10" />
      <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-[#d5b56c]/20 border-dashed animate-[spin_50s_linear_infinite]" />
      <div className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-violet-500/10 blur-2xl" />

   <div className="relative text-center">
  <div className="
    inline-block min-w-[220px]
    text-[76px] sm:text-[105px]
    leading-none font-black
    tracking-[-0.06em]
    text-transparent bg-clip-text
    bg-gradient-to-b from-white via-violet-200 to-violet-500/50
    drop-shadow-[0_0_25px_rgba(167,139,250,.55)]
  ">
    108
  </div>

  <div className="text-[9px] tracking-[0.5em] text-[#e4c77f] font-bold mt-2">
    ✦ ESTRELLAS ✦
  </div>
</div>

      {/* ESTRELLAS ORBITALES */}
      {[
        "top-[8%] left-[25%]",
        "top-[22%] right-[18%]",
        "bottom-[15%] left-[19%]",
        "bottom-[8%] right-[27%]",
      ].map((position, i) => (
        <span
          key={i}
          className={`absolute ${position} text-[#f5d98c] text-lg animate-pulse drop-shadow-[0_0_12px_rgba(255,215,130,.9)]`}
          style={{ animationDelay: `${i * 0.6}s` }}
        >
          ✦
        </span>
      ))}
    </div>

    <div className="text-center">
      <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
        Estrellas{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f0d58f] via-[#d5ad5d] to-violet-300">
          del Destino
        </span>
      </h2>

      <div className="flex justify-center items-center gap-3 my-4">
        <span className="w-10 h-px bg-gradient-to-r from-transparent to-[#c5a45b]" />
        <span className="text-[#e3c477]">✧</span>
        <span className="w-10 h-px bg-gradient-to-l from-transparent to-[#c5a45b]" />
      </div>

      <p className="max-w-lg mx-auto text-xs sm:text-sm leading-6 text-slate-300/75">
        Un enigma que aguarda ser descubierto. El destino de
        nuestros protagonistas se encuentra ligado a los secretos
        que estas estrellas esconden.
      </p>
    </div>

    {/* CONSTELACIÓN */}
    <div className="relative max-w-xs h-16 mx-auto mt-7 opacity-80">
      <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible" fill="none">
        <path
          d="M25 55 L85 15 L145 65 L205 22 L265 58 L325 12 L375 50"
          stroke="rgba(197,164,91,.65)"
          strokeWidth="1.5"
        />
        <path
          d="M85 15 L105 85 L205 22 L235 85 L325 12"
          stroke="rgba(167,139,250,.45)"
          strokeWidth="1"
        />
        {[
          [25, 55], [85, 15], [145, 65], [205, 22],
          [265, 58], [325, 12], [375, 50], [105, 85], [235, 85],
        ].map(([cx, cy], index) => (
          <g key={index}>
            <circle cx={cx} cy={cy} r="9" fill="#c5a45b" opacity=".2" />
            <circle cx={cx} cy={cy} r="3" fill="#f0d58f" />
            <circle cx={cx} cy={cy} r="1.2" fill="white" />
          </g>
        ))}
      </svg>
    </div>
  </div>

  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
</section>


    </main>
  );
};

export default Home;

