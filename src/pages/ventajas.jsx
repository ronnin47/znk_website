
import { Hero } from "../components/ui/hero";
import { Section } from "../components/sections/section";
import { PageContainer } from "../components/ui/pageContainer";

import ventajasImage from "../assets/images/heroVentajas.jpg";

const Ventajas = () => {
  return (
    <main>
      <Hero
        image={ventajasImage}
        imagePosition="center 35%"
        title="Ventajas y desventajas"
        subtitle="Fortalezas, debilidades y particularidades"
        description="Cada elección define una parte de aquello que hace único a un personaje."
      />

      <PageContainer>
        <Section
          id="ventajas-desventajas"
          title="Ventajas y desventajas"
          subtitle="Recursos para la creación del personaje"
          variant="default"
          imagePosition="text"
          textSize="sm"
        >
          <div className="space-y-7">

            {/* INTRODUCCIÓN */}
            <div className="leading-relaxed">
              <p>
                Las ventajas y desventajas son recursos de juego positivos y negativos con los que los jugadores cuentan a la hora de armar sus personajes, seleccionarlas es el segundo paso en la creación del personaje.
              </p>
            </div>

            {/* CLASIFICACIONES */}
            <div className="relative overflow-hidden rounded-xl border border-violet-500/30 bg-gradient-to-br from-[#171827] via-[#1C2035] to-[#171827] p-5 shadow-lg shadow-violet-950/20">
              <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-6 w-1 rounded-full bg-violet-400 shadow-[0_0_12px_#A78BFA]" />
                  <h3 className="font-bold tracking-wider text-violet-200 uppercase">
                    Clasificaciones
                  </h3>
                </div>

                <p className="mb-5 text-slate-300 leading-relaxed">
                  Existen cinco clasificaciones para estas ventajas y desventajas; físicas, mentales, trasfondos, mágicas y bizarras.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {["Físicas", "Mentales", "Trasfondos", "Mágicas", "Bizarras"].map((categoria, index) => (
                    <div
                      key={categoria}
                      className="group rounded-lg border border-violet-400/20 bg-[#252940]/80 px-2 py-4 text-center transition-all hover:border-violet-400/70 hover:bg-violet-500/15"
                    >
                      <span className="block mb-2 text-xs font-bold text-violet-400">
                        0{index + 1}
                      </span>
                      <span className="font-semibold text-slate-100">
                        {categoria}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PUNTOS */}
            <div className="grid md:grid-cols-[1fr_auto] gap-6 items-center">
              <p className="leading-relaxed">
                Al generar sus personajes los jugadores contarán con tres puntos gratuitos para comprar ventajas, tambien si lo desean podran asociar desventajas, las cuales sumaran mas puntos para la adquisicion de nuevas ventajas. El máximo puntaje de desventajas a adquirir será de 5 puntos.
              </p>

              <div className="flex items-center justify-center gap-5 rounded-xl border border-cyan-400/20 bg-[#171F30] px-6 py-4">
                <div className="text-center min-w-[75px]">
                  <span className="block text-4xl font-black text-cyan-400 drop-shadow-[0_0_10px_#22D3EE55]">
                    3
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-cyan-100/60">
                    Puntos gratuitos
                  </span>
                </div>

                <div className="h-12 w-px bg-cyan-400/20" />

                <div className="text-center min-w-[75px]">
                  <span className="block text-4xl font-black text-fuchsia-400 drop-shadow-[0_0_10px_#E879F955]">
                    5
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-fuchsia-100/60">
                    Máximo
                  </span>
                </div>
              </div>
            </div>

            {/* RESTRICCIÓN */}
            <div className="flex gap-4 rounded-lg border border-rose-500/20 border-l-4 border-l-rose-500 bg-rose-500/[0.07] px-5 py-4">
              <span className="shrink-0 text-xl font-black text-rose-400">
                !
              </span>
              <p className="font-medium leading-relaxed">
                Aquellos personajes que no cuenten con una historia no podran acceder a la compra de desventajas.
              </p>
            </div>

            <p className="leading-relaxed">
              Cada ventaja o desventaja deberá de justificarse en la historia de un personaje.
            </p>

            {/* HISTORIA Y RECOMPENSAS */}
            <div className="border-t border-violet-500/20 pt-6">

              <div className="flex items-center gap-3 mb-4">
                <span className="h-6 w-1 rounded-full bg-cyan-400 shadow-[0_0_10px_#22D3EE]" />
                <h3 className="font-bold tracking-wider text-slate-100 uppercase">
                  Recompensa por historia
                </h3>
              </div>

              <p className="leading-relaxed">
                Los jugadores que presenten una historia escrita para sus personajes tendrán la oportunidad de recibir puntos adicionales los cuales podrán utilizar en la creación de sus personajes. Este sistema premia la narración creativa y el desarrollo del trasfondo del personaje con uno, dos y hasta tres puntos adicionales a consideracion del narrador.
              </p>

              <div className="flex justify-center gap-4 sm:gap-8 py-7">
                {[1, 2, 3].map((punto) => (
                  <div
                    key={punto}
                    className="relative flex flex-col items-center justify-center w-20 h-20 rounded-xl border border-cyan-400/30 bg-gradient-to-br from-[#172638] to-[#171827] shadow-[0_0_18px_rgba(34,211,238,0.07)]"
                  >
                    <span className="text-3xl font-black text-cyan-300">
                      +{punto}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-slate-400">
                      Punto{punto > 1 ? "s" : ""}
                    </span>
                  </div>
                ))}
              </div>

              {/* DOMINIO DE KI */}
              <div className="relative overflow-hidden rounded-xl border border-amber-400/30 bg-gradient-to-br from-[#282319] to-[#1C1B25] p-5">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-400/10 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xl text-amber-400">✦</span>
                    <h3 className="font-bold tracking-wide text-amber-200">
                      Ventaja gratuita por dominio
                    </h3>
                  </div>

                  <p className="font-medium leading-relaxed text-amber-50/80">
                    El dominio de ki escogido para un personaje incluira una ventaja gratuita. Una misma ventaja o desventaja solo podrá ser comprada una única vez, siendo solo posible repetir la adquisición de la misma si fuera por ventaja gratuita de dominio del personaje o estar anexada de manera gratuita a una ventaja o desventaja seleccionada.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </Section>
      </PageContainer>
    </main>
  );
};

export default Ventajas;
