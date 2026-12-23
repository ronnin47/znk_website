
import { Hero } from "../components/ui/hero";
import { Section } from "../components/sections/section";

import estrellasHero from "../assets/images/estrellasHero.jpg";
import imagenVoluntades from "../assets/images/imagenVoluntades.jpg";
import imagenConviccion from "../assets/images/imagenConviccion.jpg";

const proezas = [
  {
    nombre: "Incrementar esfuerzos",
    descripcion: "Si un personaje deseara con ímpetu realizar una acción, la cual seguramente tuviera una dificultad imposible para sus capacidades, este podrá volcar su ken para aumentar su habilidad increíblemente, consiguiendo así superar dicha situación.",
    sistema: "Consumiendo 10 puntos de ken, un personaje podrá en la tirada de cualquier tipo de acción adicionar 2d10. Usar el Ken de esta manera podrá resolverse antes o después de ver el resultado de dicha tirada.",
    costo: "10 Ken",
  },
  {
    nombre: "Ki inagotable",
    descripcion: "Un luchador al agotar todo su ki podrá tomar energías de su ken, alimentando con su espíritu de lucha sus invocaciones mágicas.",
    sistema: "Un personaje al dar uso de esta acción del Ken, tras haber consumido todo su ki, podrá extraer energía de su ken para sus invocaciones mágicas. El personaje al no tener puntos de ki en su reserva o requerir más puntos de los que tiene para realizar una invocación, podrá consumir puntos de ken como si fueran puntos de ki. Esto no aumentará la consumición de ki del personaje.",
    costo: "Equivalente al Ki requerido",
  },
  {
    nombre: "Resurgir",
    descripcion: "Tras haber recibido numerosas lesiones y haber caído en combate, un personaje podrá manifestar su ken para despertar y reincorporarse, continuando en batalla pese a las graves heridas de su cuerpo.",
    sistema: "Tras consumir 20 puntos de ken, un personaje que haya caído derribado (quedando inconsciente o hasta moribundo), podrá incorporarse e ignorar sus lesiones para seguir luchando. Al finalizar la escena caerá inconsciente producto de sus terribles lesiones.",
    costo: "20 Ken",
  },
  {
    nombre: "Temple",
    descripcion: "Un personaje al recibir un letal impacto, podrá manifestar su ken para templar su resistencia, logrando así soportar el daño de dicho ataque.",
    sistema: "Tras consumir 10 puntos de ken, realizando una tirada de fortaleza, un personaje incrementará su absorción a una fuente de daño, el resultado obtenido en sus dados se sumará a su absorción.",
    costo: "10 Ken",
  },
  {
    nombre: "Potenciar técnica especial",
    descripcion: "Al invocar su técnica especial un personaje, podrá potenciar el nivel de poder de su magia, logrando así expandir impactantemente su efecto.",
    sistema: "Tras consumir 50 puntos de ken, realizando la invocación de su técnica especial, un personaje podrá potenciar el nivel de poder de la técnica invocada. Una técnica que fuera potenciada adicionará la bonificación de nivel de poder de técnica nuevamente, respetando siempre su efecto definido. Ver capítulo “técnicas especiales”.",
    costo: "50 Ken",
  },
  {
    nombre: "Velocidad extraordinaria",
    descripcion: "Un personaje haciendo uso de su ken podrá elevar su velocidad a nivel extraordinario, para así confrontar a un adversario que posea esta increíble capacidad.",
    sistema: "Tras consumir 50 puntos de ken, en una escena donde el personaje confrontara a un oponente que posea velocidad extraordinaria, el personaje elevará su nivel de velocidad asumiendo la hipervelocidad, con el fin de alcanzar y equilibrar a su adversario.",
    costo: "50 Ken",
  },
  {
    nombre: "Voluntad inquebrantable",
    descripcion: "Al caer bajo algún tipo de magia que sugestione o domine la voluntad del personaje, este podrá usar su ken para romper y liberarse de dicho efecto.",
    sistema: "Un personaje que fuera afectado por el efecto de una magia que sugestione o domine su voluntad podrá romper este efecto con su ken, haciéndolo esta magia no podrá volver a afectarlo por el resto de la escena. Para realizar esta acción el personaje deberá consumir una equivalente cantidad de Ken como el nivel de poder de dicha magia opresiva.",
    costo: "Equivalente al nivel de poder",
  },
];

const nivelesDestino = [
  {
    nivel: "Nivel 1",
    acciones: [
      ["Incrementar esfuerzos", "Una vez por sesión"],
      ["Temple", "Una vez por sesión"],
    ],
  },
  {
    nivel: "Nivel 2",
    acciones: [
      ["Incrementar esfuerzos", "Dos veces por sesión"],
      ["Temple", "Dos veces por sesión"],
      ["Resurgir", "Una vez por sesión"],
    ],
  },
  {
    nivel: "Nivel 3",
    acciones: [
      ["Incrementar esfuerzos", "Tres veces por sesión"],
      ["Temple", "Tres veces por sesión"],
      ["Resurgir", "Dos veces por sesión"],
      ["Velocidad extraordinaria", "Una vez por sesión"],
      ["Voluntad inquebrantable", "Una vez por sesión"],
    ],
  },
  {
    nivel: "Nivel 4",
    acciones: [
      ["Incrementar esfuerzos", "Cuatro veces por sesión"],
      ["Temple", "Sin límite"],
      ["Ki inagotable", "Una invocación por sesión"],
      ["Resurgir", "Sin límite"],
      ["Velocidad extraordinaria", "Sin límite"],
      ["Voluntad inquebrantable", "Sin límite"],
    ],
  },
];

const nivelesEvolucion = [
  {
    nombre: "Iniciado",
    nivel: "Nivel I",
    ken: "100 a 199",
    descripcion: "Aunque aún no seas completamente consciente, tu personaje posee una voluntad incomparable a la de quienes le rodean. Esta desconocida fuerza, aunque oculta, puede haberse manifestado en momentos críticos de tu vida, dejándote extrañas sensaciones y recuerdos de proezas en las que alcanzaste capacidades increíbles. Aquellos que ya han definido su meta suprema, ese deseo que buscan conquistar, al confrontar difíciles situaciones antagónicas en donde esta se manifieste, podrán comenzar a percibir que esa misma fuerza —a la que algunos llaman Ken— habita dentro de ellos. A medida que se manifiesta en situaciones críticas, estos personajes podrían ir comprendiendo más de su poder e incluso hasta intentar controlarlo.",
    dificultad: "Este es el nivel inicial de un personaje, en el cual se enfrentará a diversas situaciones problemáticas del mundo que lo rodea, poniendo a prueba su verdadera naturaleza con desafíos morales de todo tipo y formando así las bases de su convicción. En este nivel, los antagonistas incluirán seres naturales propios de la fantasía a una etapa inicial, bestias Kaiju comunes y poco comunes, así como practicantes y maestros de antiguos dominios, quienes podrían poseer técnicas únicas.",
  },
  {
    nombre: "Determinado",
    nivel: "Nivel II",
    ken: "200 a 299",
    descripcion: "Tu personaje se mueve ya con sólida determinación hacia su convicción, enfrentando continuamente situaciones que intentan obstaculizar su avance y, muchas veces, pagando el precio de sus decisiones en situaciones de vida o muerte.",
    dificultad: "En este nivel, el personaje deberá actuar con determinación, reflejando tanto su verdadera naturaleza como su convicción. Los antagonistas incluirán bestias Kaiju poco comunes y raras, antagonistas de la raza demoníaca, y maestros de antiguos dominios con un nivel de aura especial y habilidades únicas. También pueden aparecer algunos antagonistas de nivel de aura extraordinaria, si la trama lo requiere.",
    restriccion: "Aquellos personajes sin una convicción clara no podrán adquirir más puntos de Ken después de alcanzar este nivel; solo al definir su convicción podrán continuar fortaleciéndose.",
  },
  {
    nombre: "Indómito",
    nivel: "Nivel III",
    ken: "300 a 399",
    descripcion: "En este nivel de destino, la determinación del personaje domina completamente la fuerza de su Ken, controlando su voluntad y teniendo un impacto significativo en los eventos de toda la trama. A este nivel de dificultad, la historia de la saga girará en torno a la convicción del personaje, enfrentando enemigos y problemas complejos que deberán resolverse, ya sea para bien o para mal.",
    dificultad: "La dificultad en esta etapa incluirá antagonistas de diversa índole, con habilidades extraordinarias que pondrán a prueba la fuerza del personaje.",
  },
  {
    nombre: "Estrella del Destino",
    nivel: "Nivel IV",
    ken: "400 o superior",
    descripcion: "Has despertado una identidad latente que siempre estuvo en ti; ahora eres una verdadera estrella del destino. En ocasiones, podrías soñar o tener visiones de eventos relacionados con aquellos que, en eras pasadas, portaron tu misma estrella o compartieron historias similares. Eres consciente de que un enorme mal se cierne sobre ti y sobre otros como tú, y que tus decisiones son capaces de cambiar el futuro de todos en esta era.",
    dificultad: "En este nivel, los personajes enfrentan sin límite alguno los problemas más antiguos y catastróficos del universo celeste. Toda saga en esta etapa involucrará la influencia de alguna manifestación del mal que ha reaparecido en el mundo. Ciento ocho sagas esperan a estos protagonistas.",
  },
];

const sucesosDestino = [
  {
    nombre: "Suerte del destino",
    costo: "3 puntos",
    descripcion: "Cuando un personaje se encuentre al borde de la muerte, ya sin ningún recurso para cambiar su fatal final, el jugador podrá gastar tres puntos de destino provocando un suceso fortuito que salvará su vida. Siendo el caso que dicho personaje no contase con los puntos suficientes, otros jugadores podrían aportarle puntos de destino de sus personajes para recurrir a este suceso. Utilizar este uso sólo podrá darse una vez por saga.",
  },
  {
    nombre: "Destello",
      costo: "1 punto",
    descripcion: "Un personaje podrá realizar una acción extraordinaria impulsado por la fuerza de su destino. Utilizando el suceso de destello un jugador podrá adicionar 10d10 a una tirada en alguna de sus acciones.",
  },
  {
    nombre: "Aliado sobrenatural",
    costo: "1 a 4 puntos",
    descripcion: "Bajo este uso de destino un jugador podría provocar la aparición fortuita de un posible bakemono o espíritu aliado. El jugador en conjunto del narrador deberá establecer de qué bestias o espíritu se tratará, el jugador podrá seleccionar su aliado deseado, y el narrador deberá establecer la historia que provocará su alianza. Un bakemono o espíritu común tendrá un coste de un punto de destino, uno poco común tres puntos y el coste de uno raro será de cuatro puntos.",
    detalle: [
      ["Común", "1 punto"],
      ["Poco común", "3 puntos"],
      ["Raro", "4 puntos"],
    ],
  },
  {
    nombre: "Tesoros del universo",
    costo: "1 a 4 puntos",
    descripcion: "Con este uso de destino un jugador podrá provocar para su personaje la adquisición fortuita de un objeto mágico. El jugador podrá seleccionar un objeto mágico del segmento “Objetos mágicos, tesoros del universo celeste”, y el narrador deberá establecer como el personaje lo adquirirá.",
    detalle: [
      ["Común", "1 punto"],
      ["Poco común", "2 puntos"],
      ["Raro", "3 puntos"],
      ["Único", "4 puntos"],
    ],
  },
  {
    nombre: "Gran maestro",
    costo: "2 puntos",
    descripcion: "Un jugador con este uso de destino acordará con el narrador la vinculación con un maestro para su personaje. El jugador y el narrador establecerán la naturaleza y el o los dominios de ki del gran maestro. El nivel de poder de dicho PNJ siempre será superior al del personaje.",
  },
  {
    nombre: "Estrella guardiana",
    costo: "2 puntos",
    descripcion: "Con este uso de destino un jugador podrá provocar la aparición inesperada de una estrella del destino relacionada con su personaje. El jugador nombrará a una estrella del destino la cual esté vinculada a su personaje, el narrador entonces deberá introducirla de manera inmediata a la escena, resolviendo la argumentación inesperada de su aparición. El coste de este suceso de destino será de dos puntos, si un jugador deseara invocar en escena la presencia de un personaje estrella del destino de otro jugador, este deberá estar de acuerdo.",
  },
];

const criteriosKen = [
  "Se premiará a aquellos personajes que logren una interpretación nítida de su naturaleza y estereotipo, tanto en narrativas como manifestándolo en sus acciones.",
  "Se premiará a aquellos personajes que destacan por la buena interpretación de voz y caracterización de su estilo de personaje.",
  "Se premiará a aquellos personajes que toman el protagonismo con decisión e iniciativa, dado que estos son el vector por el cual se desarrollará la saga.",
  "Se premiará a aquellos personajes que logren en la sesión una liberación de ken la cual demuestre su determinación hacia su convicción, pese a las peligrosas adversidades.",
  "Se premiará a aquellos personajes que han protagonizado el máximo clima de la sesión, ya sea de humor, drama, acción o romance.",
];

const Parrafo = ({ children }) => (
  <p className="mb-2 text-[12px] leading-[1.65] text-slate-300 last:mb-0">
    {children}
  </p>
);

const Panel = ({ children, className = "" }) => (
  <div className={`rounded-lg border border-indigo-300/15 bg-[#11172c] p-3 text-white shadow-[0_5px_20px_rgba(0,0,0,0.12)] ${className}`}>
    {children}
  </div>
);

const ProezaCard = ({ proeza }) => (
  <article className="group relative overflow-hidden rounded-lg border border-indigo-300/15 bg-[#121a32] p-3 transition-all duration-200 hover:border-amber-400/40 hover:bg-[#17213c]">
    <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-amber-300 to-purple-500" />

    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 pl-2">
      <h3 className="text-[13px] font-bold text-white">{proeza.nombre}</h3>
      <span className="rounded border border-amber-300/25 bg-amber-300/[0.07] px-2 py-1 text-[10px] font-semibold text-amber-200">
        {proeza.costo}
      </span>
    </div>

    <p className="mb-2 pl-2 text-[12px] leading-[1.65] text-slate-300">
      {proeza.descripcion}
    </p>

    <div className="ml-2 rounded-md border border-purple-300/15 bg-[#090e1e] p-2.5">
      <span className="mb-1 block text-[9px] font-bold uppercase tracking-wider text-purple-300">
        Sistema
      </span>
      <p className="text-[11px] leading-[1.65] text-slate-300">
        {proeza.sistema}
      </p>
    </div>
  </article>
);

const TarjetaSuceso = ({ suceso }) => (
  <article className="rounded-lg border border-indigo-300/15 bg-[#121a32] p-3 transition-colors hover:border-amber-300/35">
    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
      <h3 className="text-[13px] font-bold text-white">{suceso.nombre}</h3>
      {suceso.costo && (
        <span className="rounded border border-amber-300/25 bg-amber-300/[0.07] px-2 py-1 text-[10px] font-semibold text-amber-200">
          {suceso.costo}
        </span>
      )}
    </div>

    <p className="text-[12px] leading-[1.65] text-slate-300">
      {suceso.descripcion}
    </p>

    {suceso.detalle && (
      <div className="mt-2 space-y-1 border-t border-white/10 pt-2">
        {suceso.detalle.map(([nombre, coste]) => (
          <div key={nombre} className="flex justify-between gap-3 text-[11px]">
            <span className="text-slate-400">{nombre}</span>
            <span className="font-semibold text-amber-300">{coste}</span>
          </div>
        ))}
      </div>
    )}
  </article>
);

const TarjetaNivelDestino = ({ nivel, index }) => (
  <article className="overflow-hidden rounded-lg border border-indigo-200/15 bg-[#11182e] transition-colors hover:border-amber-300/30">
    <div className="flex flex-col sm:flex-row">
      <div className="relative flex shrink-0 items-center gap-3 border-b border-indigo-200/10 bg-[#192342] px-3 py-2.5 sm:w-36 sm:flex-col sm:justify-center sm:border-b-0 sm:border-r sm:text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent" />
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-amber-300/35 bg-amber-300/[0.08] text-base font-black text-amber-200">
          {index + 1}
        </span>
        <h3 className="relative text-[12px] font-bold text-white">{nivel.nivel}</h3>
      </div>

      <div className="min-w-0 flex-1 p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-purple-300">
            Acciones disponibles
          </span>
          <span className="text-[9px] text-slate-500">
            {nivel.acciones.length} habilidades
          </span>
        </div>

        <div className="space-y-1">
          {nivel.acciones.map(([nombre, frecuencia]) => (
            <div key={nombre} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-white/[0.05] bg-white/[0.025] px-2.5 py-1.5">
              <span className="text-[11px] text-slate-300">{nombre}</span>
              <span className="text-[10px] font-semibold text-amber-300">{frecuencia}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </article>
);

const TarjetaEvolucion = ({ nivel, index }) => {
  const colores = [
    "border-sky-400/50",
    "border-emerald-400/50",
    "border-amber-400/50",
    "border-purple-400/60",
  ];

  const acentos = [
    "text-sky-300",
    "text-emerald-300",
    "text-amber-300",
    "text-purple-300",
  ];

  return (
    <article className={`overflow-hidden rounded-lg border-l-[3px] ${colores[index]} border-y border-r border-white/10 bg-[#11182e]`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.025] px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className={`text-xl font-black ${acentos[index]}`}>
            {nivel.nivel}
          </span>
          <h3 className="text-[13px] font-bold text-white">{nivel.nombre}</h3>
        </div>

        <span className="rounded border border-amber-300/25 bg-amber-300/[0.07] px-2.5 py-1 text-[10px] font-semibold text-amber-200">
          Ken: {nivel.ken}
        </span>
      </div>

      <div className="space-y-3 p-3">
        <div>
          <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-slate-500">
            Desarrollo del personaje
          </p>
          <p className="text-[12px] leading-[1.7] text-slate-300">
            {nivel.descripcion}
          </p>
        </div>

        <div className="rounded-md border border-indigo-300/10 bg-[#090f20] p-2.5">
          <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-amber-300">
            Desafíos y antagonistas
          </p>
          <p className="text-[11px] leading-[1.7] text-slate-400">
            {nivel.dificultad}
          </p>
        </div>

        {nivel.restriccion && (
          <div className="rounded-md border border-red-400/20 bg-red-950/20 p-2.5">
            <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-red-300">
              Restricción
            </p>
            <p className="text-[11px] leading-[1.7] text-red-200">
              {nivel.restriccion}
            </p>
          </div>
        )}
      </div>
    </article>
  );
};

const EstrellasDelDestino = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#080d1a] text-slate-200 [&_p]:!text-[12px] [&_p]:!leading-[1.7]">

      <Hero
        title="Estrellas del Destino"
        subtitle="Las voluntades que trascienden las eras"
        description="La fuerza de voluntad de aquellos destinados a cambiar el rumbo del universo celeste."
        image={estrellasHero}
        imagePosition="center 30%"
      />

      <div className="mx-auto w-full max-w-[1450px] px-3 pb-6 sm:px-5 lg:px-8">

        <Section
          id="voluntades"
          title="Voluntades heredadas"
          variant="default"
          image={imagenVoluntades}
          imageAlt="Las voluntades heredadas de las estrellas del destino"
          imagePosition="left"
        >
          <div className="w-full space-y-2">
            <Parrafo>
              A lo largo de las eras, infinidad de sucesos marcaron el rumbo del universo celeste; acontecimientos caóticos y terribles catástrofes se presentaron en cientos de oportunidades en cada una de ellas. Muchas veces, las fuerzas del mal triunfaron, aplastando rotundamente la esperanza de los inocentes, pero en aquellos momentos donde el abismo parecía infinito para todos, destellantemente la voluntad de unos pocos despertó, desencadenando lo inesperado.
            </Parrafo>
            <Parrafo>
              Estas figuras de personalidades únicas eran dueños de un poder indiferente a su raza, amos de una fuerza voluntad decidida a intentar lo imposible para mostrar la verdad de sus corazones. Estos fueron quienes, manifestando la fuerza de su Ken, trascendieron la historia, despertando nuevas y distantes voluntades en las futuras eras.
            </Parrafo>
          </div>
        </Section>

        <Section id="ken" title="Ken" variant="default">
          <div className="w-full space-y-2">
            <Parrafo>
              El ken es la fuerza oculta de nuestros jóvenes protagonistas, quienes seguramente a lo largo de su vida han tenido que afrontar difíciles situaciones, momentos donde estos forjaron sus valores. Los personajes de los jugadores al nacer bajo las enigmáticas influencias de las marcas del destino, desde su infancia posiblemente han percibido dicha fuerza oculta, una inexplicable esencia compuesta de poderosas emociones que en las situaciones más cruciales de su vida podría haberse liberado manifestándose para reafirmar sus genuinos deseos.
            </Parrafo>
            <Parrafo>
              El Ken es la característica más importante que posee un personaje, este representará su voluntad de superación para cumplir sus metas e ideales, y así algún día alcanzar sus sueños en la vida. Esta característica estará expresada en la ficha de un personaje con un valor que irá incrementando sesión a sesión, producto de su esfuerzo y desarrollo protagónico dentro de las historias.
            </Parrafo>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Panel className="border-amber-300/25">
              <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-300">
                Reserva inicial
              </span>
              <div className="mt-1 text-2xl font-black text-amber-300">100</div>
              <p className="text-[11px] text-slate-400">Puntos de Ken iniciales</p>
            </Panel>

            <Panel>
              <span className="block text-[9px] font-bold uppercase tracking-wider text-purple-300">
                Esencia
              </span>
              <div className="mt-1 text-lg font-bold text-white">Voluntad</div>
              <p className="text-[11px] text-slate-400">
                Superación, ideales y sueños personales.
              </p>
            </Panel>
          </div>

          <Panel className="mt-2">
            <Parrafo>
              Un personaje inicial comenzará con un puntaje de 100 puntos de ken.
            </Parrafo>
            <Parrafo>
              Un personaje que posea convicción podrá dar uso de su ken, manifestándolo en dos formas narrativas posibles, la liberación total de ken o el uso parcial de ken por nivel de destino. La liberación total de ken será posible cuando un personaje confronte las situaciones antagónicas relacionadas con su propia convicción, siendo así este podrá utilizar su ken totalmente. Mientras que el uso parcial de ken por nivel de destino, será propio de escenas en donde el personaje expresando sus deseos relacionados o no a su convicción en la vida, podrá manifestar parte de su voluntad.
            </Parrafo>
          </Panel>
        </Section>

        <Section id="liberacion-heroica" title="Liberación heroica" variant="default">
          <Panel className="mb-3 border-amber-300/25">
            <Parrafo>
              Al presentarse las terribles injusticias frente aquellos jóvenes bienhechores, sus corazones explotarán llenos de una emoción violenta, en aquellas escenas estos podrán despertar la fuerza de su ken demostrando que el bien nunca callará. Únicamente aquellos personajes que posean naturaleza buena, podrán justificar una liberación total de ken por medio de su naturaleza, para esto deberán cumplir con la fase interpretativa propia de la liberación total de ken. Siendo así podrán dar uso libre de las diferentes proezas del ken.
            </Parrafo>
            <p className="mt-2 text-[11px] font-semibold text-amber-200">
              Un personaje al liberar totalmente su Ken bajo su convicción, podrá realizar las siguientes proezas:
            </p>
          </Panel>

          <div className="flex w-full flex-col gap-2">
            {proezas.map((proeza) => (
              <ProezaCard key={proeza.nombre} proeza={proeza} />
            ))}
          </div>
        </Section>

        <Section id="uso-parcial" title="Uso parcial del Ken" variant="default">
          <div className="mb-3 w-full">
            <Parrafo>
              Un personaje que posea convicción de manera libre podrá utilizar su ken parcialmente, dependiendo su nivel de destino, según lo indicado en la siguiente tabla:
            </Parrafo>
          </div>

          <div className="space-y-2">
            {nivelesDestino.map((nivel, index) => (
              <TarjetaNivelDestino key={nivel.nivel} nivel={nivel} index={index} />
            ))}
          </div>
        </Section>

        <Section id="vacio" title="Vacío" variant="default">
          <Panel className="w-full border-purple-400/25">
            <Parrafo>
              Cuando un personaje consuma todo su ken este caerá en un estado de vacío, donde su mente, su cuerpo y su espíritu de lucha se habrán agotado. En este estado el personaje quedará ido, mostrándose inexpresivo y con sus ojos en blanco.
            </Parrafo>
            <Parrafo>
              Un personaje que consumiera todo su ken, quedando su reserva en cero puntos, quedará instantáneamente en un estado inanimado, completamente nulo para cualquier interacción narrativa o para realizar cualquier tipo de acción.
            </Parrafo>

            <div className="mt-3 border-t border-purple-300/15 pt-2">
              <h3 className="mb-1 text-[12px] font-bold text-purple-200">
                Recuperación del estado
              </h3>
              <Parrafo>
                Si un personaje cayera en este estado requerirá la ayuda de algún efecto para recuperar puntos de ken (ejemplo: "Fuerza espiritual" - técnica intermedia de maestro espiritual), si no la tuviera solo al inicio de su siguiente sesión recupera 1d10 puntos de ken, despertando de su estado de vacío.
              </Parrafo>
            </div>
          </Panel>
        </Section>

        <Section
          id="conviccion"
          title="Convicción"
          image={imagenConviccion}
          imageAlt="La convicción de un personaje"
          imagePosition="left"
          variant="default"
        >
          <div className="w-full space-y-2">
            <Parrafo>
              No importando tu carencia de cualidades, o lo que otros puedan decir de ti, no importando que tan lejano o imposible pueda ser tu sueño, tú has definido desde temprana edad lo que buscas en la vida, la razón que le das a tu existencia, tu convicción. Un personaje que posea una convicción se habrá embarcado en la búsqueda de sus sueños en la vida, bajo una poderosa emoción de certeza absoluta, perseguirá dicho sueño sin importar las dificultades y penurias que deba afrontar, este protagonista valientemente jamás se dará por vencido.
            </Parrafo>
            <Parrafo>
              La convicción de un personaje es su máximo deseo, este ideal podría haber sido definido durante su historia prelúdica o también podría definirse en sus primeras historias de juego, siempre surgiendo a base de fuertes acontecimientos emocionales para este.
            </Parrafo>
            <Parrafo>
              Un personaje que cuente con una convicción habrá marcado el rumbo de su vida, este sesión a sesión buscará acercarse cada vez más a dicha meta, tomando decisiones y manifestando acciones para demostrar que su sueño puede ser real.
            </Parrafo>
            <Parrafo>
              Un personaje desde sus inicios podrá contar con esta importante característica interpretativa, la cual en complemento con su naturaleza y estereotipo marcará su personalidad. La convicción de un personaje deberá tener sus bases desarrolladas en la historia prelúdica, de esta manera se tendrán asentado el cómo y por qué surgió dicho ideal.
            </Parrafo>
            <Parrafo>
              La convicción del personaje se expresará en su ficha con una definida leyenda tal como "Me convertiré en el señor de las bestias" o "Destruiré al emperador demonio", pero tras de estas palabras habrá un desarrollo de contenidos que un jugador sesión a sesión deberá exponer en juego.
            </Parrafo>
            <Parrafo>
              Siempre el desarrollo tanto de emociones como de pensamientos de un personaje en relación a sus sueños deberá ser expuesto narrativamente, esta exposición siempre será en primera persona, jamás se dará como una explicación del jugador sobre lo que piensa o siente su personaje.
            </Parrafo>
          </div>

          <Panel className="mt-3 border-amber-300/25">
            <h3 className="mb-1 text-[12px] font-bold text-amber-200">
              Meta final suprema
            </h3>
            <p className="text-[11px] leading-[1.7] text-slate-300">
              La convicción en un personaje es su deseo más genuino y una certeza absoluta hacia la meta máxima de su vida. No se trata de simples aspiraciones o tareas intermedias, como cazar ladrones o luchar contra monstruos, sino de un objetivo final y significativo, como convertirse en el rey de su reino o lograr la paz en su tierra natal. Es un ideal claro y definido que guía todas las acciones del personaje, una meta final suprema.
            </p>
          </Panel>
        </Section>

        <Section id="liberacion-ken" title="Liberación de Ken" variant="default">
          <div className="w-full">
            <Parrafo>
              Un personaje al enfrentarse contra una verdadera situación antagónica a su convicción, podrá liberar su ken totalmente, manifestando así la genuina fuerza de voluntad de sus sueños. Tras una acción tal como una introspectiva o diálogo donde el personaje expresara el contenido narrativo de su convicción, debiendo ser habilitado por el narrador, el personaje liberará totalmente su ken, permitiéndole dar uso total de este para activar cualquier acción del ken.
            </Parrafo>
          </div>

          <Panel className="mt-3 border-purple-300/20">
            <h3 className="mb-2 text-[12px] font-bold text-purple-200">
              Exposición introspectiva y diálogo
            </h3>

            <div className="space-y-2">
              <Parrafo>
                Un personaje al enfrentarse contra cruciales situaciones las cuales este debiera superar para acercarse a su convicción, ya sean peligrosos antagonistas o circunstancias de increíble dificultad que se interpongan en su camino, siempre tendrá un importante pensamiento o una intensa emoción la cual podría llegar a expresar en una introspectiva narrativa o en un diálogo en dicha escena.
              </Parrafo>
              <Parrafo>
                Cuando un personaje se enfrenta a situaciones que afectan directamente el contenido de su convicción, este podrá tener justificación para desatar la liberación de su ken. Los personajes de anime no liberan su poder real por cualquier razón, sino por circunstancias que directamente se interponen ante sus sueños.
              </Parrafo>
              <Parrafo>
                Más allá de tener la justificación para poder liberar el Ken, un jugador deberá superar una fase interpretativa. Los personajes de anime constantemente nos muestran de forma narrativa sus convicciones, su manera de pensar y sus sentimientos, nunca callan.
              </Parrafo>
              <Parrafo>
                Ya sea mediante narrativas introspectivas en donde el personaje nos expresará sus verdaderas emociones y su percepción de la situación o en diálogos donde esto se exteriorizará. El jugador deberá dar la representación narrativa de su convicción, demostrando el contenido de su personaje, exhibiéndolo siempre con una interpretación en primera persona.
              </Parrafo>
              <Parrafo>
                Esta interpretación quedará bajo la aprobación del narrador, si es aprobada el personaje podrá liberar totalmente su ken. Para aquellos personajes de un único nivel de destino existirán dos posibles intentos de liberación de Ken dentro de una escena, pero ya teniendo su segundo nivel de destino solo existirá una única oportunidad en la escena para la liberación de ken.
              </Parrafo>
              <Parrafo>
                El narrador deberá guiar a los jugadores para alcanzar una interpretación inmersiva en sus personajes, un grado lógico e interpretativo como el que se representa dentro del mundo del anime cuando un personaje desata su máximo potencial.
              </Parrafo>
            </div>

            <p className="mt-3 rounded-r border-l-2 border-purple-400 bg-white/[0.03] py-2 pl-3 text-[11px] leading-[1.7] text-slate-300">
              Se le recomienda al narrador dar tiempo y una dificultad acorde al nivel interpretativo de sus jugadores para las liberaciones de ken, siempre una buena capacidad interpretativa surge de una pulida colección de errores.
            </p>
          </Panel>

          <Panel className="mt-2 border-amber-300/25">
            <h3 className="mb-1 text-[12px] font-bold text-amber-200">
              El verdadero camino a tu convicción
            </h3>
            <Parrafo>
              La liberación del Ken es la expresión máxima de la voluntad de un personaje y solo puede surgir en momentos en los que su convicción esté directamente en juego. Para que este recurso sea válido, el personaje debe enfrentarse a una situación que represente un paso claro y significativo hacia su meta final. Esto significa que el evento debe estar intrínsecamente conectado con su convicción, sin espacio para interpretaciones ambiguas o justificaciones indirectas.
            </Parrafo>
            <Parrafo>
              Por ejemplo, un personaje cuya meta es "convertirse en una leyenda heroica" no puede liberar su Ken simplemente para sobrevivir a un peligro común argumentando "no puedo morir, debo convertirme en una leyenda".
            </Parrafo>
            <Parrafo>
              La fuerza del Ken no responde a excusas vagas ni a manipulaciones narrativas; se activa únicamente cuando el personaje demuestra, mediante acciones y decisiones claras, que está avanzando con determinación hacia el cumplimiento de su convicción.
            </Parrafo>
            <Parrafo>
              Esto refuerza la importancia de la narrativa coherente y evita abusos del recurso, manteniendo la integridad del sistema y el impacto emocional del Ken.
            </Parrafo>
          </Panel>
        </Section>

        <Section id="destino" title="Destino" variant="default">
          <Panel className="w-full border-amber-300/20">
            <Parrafo>
              Narran las antiguas creencias del shinto que ciento ocho figuras despertarán en cada una de las eras para contrarrestar las fuerzas de todo mal, definiendo así el destino de todos en el universo celeste. Tu personaje desde su nacimiento o provocado por el karma, ha sido elegido sin saberlo ni desearlo por las enigmáticas marcas sembradas por la antigua diosa Amaterasu. Bajo dichas inentendibles influencias tú has pasado por situaciones cruciales, riesgos y difíciles pérdidas, todo esto ha desencadenado en ti una poderosa voluntad decidida a cumplir sus sueños en la vida.
            </Parrafo>
            <Parrafo>
              Dado que dichas marcas siempre te tendrán a prueba, constantemente tú y aquellos como tú, transitarán juntos bajo una difícil vida, donde perseverantemente deberán crecer y superarse, pero también donde tendrán la oportunidad de conquistar sus sueños sin importar lo imposible que estos sean.
            </Parrafo>
          </Panel>
        </Section>

        <Section id="nivel-destino" title="Nivel de destino" variant="default">
          <div className="mb-3 w-full">
            <Parrafo>
              Cada personaje interpretado por un jugador habrá nacido bajo las influencias sobrenaturales de las ciento ocho marcas del destino, siendo así desde su historia prelúdica sus vidas fueron trazadas para ser tanto difíciles como trascendentales. Un personaje iniciará con un nivel de destino y a medida que su ken crezca este incrementará, teniendo un nivel de destino cada 100 puntos de ken. Cuando un personaje alcance el cuarto nivel de destino, teniendo cuatrocientos puntos de ken, este se convertirá en una de las ciento ocho estrellas del destino renacidas en la era.
            </Parrafo>
          </div>

          <div className="space-y-2">
            {nivelesEvolucion.map((nivel, index) => (
              <TarjetaEvolucion key={nivel.nombre} nivel={nivel} index={index} />
            ))}
          </div>
        </Section>

        <Section id="puntos-destino" title="Puntos de destino" variant="default">
          <div className="mb-3 w-full">
            <Parrafo>
              Esta cualidad sobrenatural trata de las fuerzas kármicas conspirando a favor de los personajes protagónicos, apoyándolos para alcanzar su convicción. Por cada nivel de destino un personaje tendrá un punto de destino el cual podrá utilizar para que ciertas situaciones fortuitas se le presenten en el curso de la saga.
            </Parrafo>
            <Parrafo>
              Cuando un jugador quiera utilizar sus puntos de destino deberá acordar con el narrador, este entonces tendrá que introducir a la saga el suceso en el cual el jugador consumió sus puntos. Un personaje dispondrá de sus puntos de destino nuevamente al inicio de cada saga.
            </Parrafo>
          </div>

          <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[1, 2, 3, 4].map((nivel) => (
              <Panel key={nivel} className="p-2.5 text-center">
                <span className="text-[10px] text-slate-400">Nivel {nivel}</span>
                <div className="mt-1 text-xl font-black text-amber-300">
                  {nivel}
                </div>
                <span className="text-[10px] text-slate-400">Puntos de destino</span>
              </Panel>
            ))}
          </div>

          <h3 className="mb-2 text-[13px] font-bold text-white">
            Sucesos del destino
          </h3>

          <div className="grid w-full gap-2 lg:grid-cols-2">
            {sucesosDestino.map((suceso) => (
              <TarjetaSuceso key={suceso.nombre} suceso={suceso} />
            ))}
          </div>
        </Section>

        <Section id="constelaciones" title="Constelaciones fantásticas" variant="default">
          <Panel className="w-full">
            <Parrafo>
              Así como tú, otros también han nacido bajo un importante destino lleno de vertiginosas circunstancias, una nueva generación nacida y unificada por las enigmáticas fuerzas antiguas del universo. Tú y estos jóvenes estarán destinados a cruzar sus vidas bajo cientos de historias, ya sea apoyándose o rivalizando unos contra otros, templarán su ken ante las adversidades que se les presenten en cada una de las sagas.
            </Parrafo>
            <Parrafo>
              Los personajes de los jugadores al haber nacido bajo las influencias sobrenaturales de las antiguas marcas, estarán bajo un entretejido de trama que los volverá a unir una y mil veces, para probarse en nuevas e inesperadas aventuras. Pero también al crecer juntos su voluntad se elevará increíblemente, enfrentando y superando adversidades que cada vez serán de mayores magnitudes, volviéndose de esta manera protagonistas únicos de las sagas del universo.
            </Parrafo>
          </Panel>

          <Panel className="mt-2 border-purple-300/20">
            <h3 className="mb-1 text-[12px] font-bold text-purple-200">
              Hoshiryoku
            </h3>
            <Parrafo>
              El Hoshiryoku, es la fuerza que una generación estelar es capaz de proyectar sobre el mundo que los rodea, el universo conspirando en silencio, favoreciendo las voluntades de aquellos que buscan respuestas en los designios de las estrellas.
            </Parrafo>
            <Parrafo>
              Esta fuerza invisible estará compuesta por la suma de todos los niveles de destino de aquellos personajes nacidos bajo la misma saga, considerándose a estos de la misma generación. Cada vez que uno de sus integrantes suba un nivel de destino, el Hoshiryoku de la generación se elevará, desencadenando al ocurrir esto uno o varios acontecimientos favorables que afectarán a toda la generación, pudiendo tratarse de la aparición de un misterioso PNJ aliado, una importante revelación de la trama, o tal vez el reconocimiento inesperado por sus hazañas.
            </Parrafo>
            <Parrafo>
              Generalmente estos sucesos deberán ser de carácter narrativo, afectando a todos los personajes, posiblemente también generando vínculos comunes.
            </Parrafo>
          </Panel>

          <Panel className="mt-2 border-amber-300/20">
            <h3 className="mb-2 text-[12px] font-bold text-amber-200">
              Nota para el narrador
            </h3>
            <div className="space-y-2">
              <Parrafo>
                Para reconocer una generación el narrador le otorgará un nombre a la misma, pudiendo tratarse de alguna palabra clave del título de su saga de apertura o algún aspecto común entre los personajes que la integran.
              </Parrafo>
              <Parrafo>
                Es importante conceptualizar que al aumentar el Hoshiryoku de una generación de personajes, esto atraerá desafíos de mayor peligro debiendo sentirse dichos saltos de dificultad, además de que la presencia de los personajes de dicha generación tenga mayor injerencia en los acontecimientos del mundo que los rodea.
              </Parrafo>
              <Parrafo>
                Cada aumento de Hoshiryoku deberá desatar un suceso favorable que relacione cada vez más a los personajes de dicha generación. Si un personaje del grupo muriera, el nivel del Hoshiryoku de su generación no descenderá, las historias vividas no pueden borrarse.
              </Parrafo>
            </div>
          </Panel>
        </Section>

        <Section id="asignacion-ken" title="Final de sesión y asignación de puntos de Ken" variant="default">
          <div className="w-full">
            <Parrafo>
              El ken de un personaje incrementará sesión a sesión, esta característica principal tiene un valor similar al nivel de protagonismo alcanzado por el personaje. Al finalizar la sesión cada jugador otorgará un punto de ken por nivel de destino de su personaje, a cualquier personaje de los otros jugadores o inclusive a un PNJ de la historia. Dichos puntos recibidos aumentarán el valor de ken permanentemente de los personajes escogidos.
            </Parrafo>
            <Parrafo>
              El jugador será libre de otorgar sus puntos de ken a quien desee, pudiendo ser que le agradara la graciosa interpretación de un personaje cómico, una frase dicha en una introspectiva, o por el desarrollo contundente de un combate.
            </Parrafo>
            <Parrafo>
              Además, en el caso de tener espectadores durante la sesión, los mismos podrán otorgar 1p de ken de manera libre a cualquier PJ o PNJ que deseen.
            </Parrafo>
            <Parrafo>
              El narrador tras finalizar la fase de asignación de ken por los jugadores, también deberá otorgar puntos de ken, teniendo una reserva de puntos equivalente a la suma de los niveles de destino de todos los personajes presentes.
            </Parrafo>
          </div>

          <div className="mt-3">
            <h3 className="mb-1 text-[13px] font-bold text-white">
              Criterios de asignación del narrador
            </h3>
            <p className="mb-2 text-[11px] text-slate-400">
              La asignación de puntos de Ken del narrador deberá valorar los siguientes parámetros:
            </p>

            <div className="overflow-hidden rounded-lg border border-indigo-300/15 bg-[#11172d] px-3">
              {criteriosKen.map((criterio, index) => (
                <div key={index} className="flex gap-2.5 border-b border-white/[0.07] py-2.5 last:border-0">
                  <span className="shrink-0 text-[11px] font-bold text-amber-300">
                    0{index + 1}
                  </span>
                  <p className="text-[11px] leading-[1.65] text-slate-300">
                    {criterio}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Panel className="mt-3 border-amber-300/20">
            <h3 className="mb-1 text-[12px] font-bold text-amber-200">
              Sin verdadero esfuerzo, no hay protagonismo
            </h3>
            <Parrafo>
              Cuando un personaje alcance los 200 puntos de Ken, es decir, su segundo nivel de destino, solo podrá seguir recibiendo puntos de Ken de los jugadores y espectadores. La narración dejará de otorgarle puntos de Ken si no posee una convicción verdadera.
            </Parrafo>
            <Parrafo>
              En este nivel, el personaje debe tener una determinación firme respecto a sus deseos en la vida, su meta suprema, ya que son esas emociones genuinas los pilares de su voluntad y desconociéndolo la fuente que alimenta para bien o para mal su marca en el destino.
            </Parrafo>
          </Panel>
        </Section>
      </div>

      <footer className="mt-6 border-t border-indigo-300/10 bg-[#090e1c] px-4 py-6 text-center">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400">
          Estrellas del Destino
        </span>
        <h2 className="mt-1 text-base font-bold text-slate-200">
          La voluntad trasciende las eras.
        </h2>
      </footer>
    </main>
  );
};

export default EstrellasDelDestino;
