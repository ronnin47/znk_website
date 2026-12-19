import React from "react";
import { Hero } from "../components/ui/hero";
import { CardAptitud } from "../components/ui/cardAptitud";
import { CardAptitudEspecializada } from "../components/ui/cardAptitudEspecializada";
import capacidadesImage from "../assets/images/heroCapacidades.jpg";
import { Section } from "../components/sections/section";
import { PageContainer } from "../components/ui/pageContainer";




import academicismoImg from "../assets/images/academicismoImg.jpg";
import conocimientoEsferasImg from "../assets/images/conocimientoEsferasImg.jpg";
import medicinaImg from "../assets/images/medicinaImg.jpg";
import conocimientoDemonioImg from "../assets/images/conocimientoDemonioImg.jpg";
import herbolariaImg from "../assets/images/herbolariaImg.jpg";
import conocimientoLeyendasImg from "../assets/images/conocimientoLeyendasImg.jpg";
import conocimientoObjetosMagicosImg from "../assets/images/conocimientoObjetosMagicosImg.jpg";
import conocimientoEspiritualImg from "../assets/images/conocimientoEspiritualImg.jpg";
import conocimientoBakemonoImg from "../assets/images/conocimientoBakemonoImg.jpg";
import cocinaImg from "../assets/images/cocinaImg.jpg";

import alertaImg from "../assets/images/alertaImg.jpg";
import mentirImg from "../assets/images/mentirImg.jpg";
import artesMarcialesImg from "../assets/images/artesMarcialesImg.jpg";
import manejoArmaImg from "../assets/images/manejoArmaImg.jpg";
import atletismoImg from "../assets/images/atletismoImg.jpg";
import forjaImg from "../assets/images/forjaImg.jpg";
import sigiloImg from "../assets/images/sigiloImg.jpg";




const Capacidades = () => {
  const irASeccion = (id) => {
    const elemento = document.getElementById(id);
    if (!elemento) return;

    window.scrollTo({
      top: elemento.getBoundingClientRect().top + window.scrollY - 90,
      behavior: "smooth",
    });
  };






  
  const introduccion = [
    {
      titulo: "Capacidades y entrenamiento:",
      texto: "En el contexto del universo celeste encontraremos diversos reinos donde comenzarán nuestras aventuras, regularmente en las historias de las sagas iniciales los personajes se encontrarán en regiones habitadas por civilizaciones tales como la humana y de demás razas inferiores. La mayoría de los habitantes de estos reinos serán seres de capacidades ordinarias, quienes desconocen totalmente la presencia de su propio ki, y también poco podrán entender de la magia y de los peligros que existen y proliferan a su alrededor. Pero a excepción de esto nuestros personajes protagonistas son jóvenes entrenados que han evolucionado notoriamente sus capacidades, permitiéndoles destacar ya sea en su velocidad, fuerza, percepción, etc. Pero a medida que estos vayan avanzando en la trama y madurando sus capacidades, comenzarán a entender que no son los únicos, los riesgos y antagonistas que se irán presentando serán cada vez mayores y hasta inclusive podrían llamar la atención de presencias de capacidades que ni siquiera ellos mismos podrían imaginar que existieran. En este capítulo comprenderemos cómo son los diferentes niveles de capacidades de un personaje, así como también cómo será su posible evolución.",
    },
    {
      titulo: "Capacidades de un personaje:",
      texto: "Dentro de la ficha de personaje encontraremos características principales o ramas del tronco, así como también características secundarias denominadas aptitudes. Desde la creación de personaje, a cada una de estas características principales y secundarias se les asignará un puntaje, con el cual se reflejará el nivel de capacidad del personaje en dichos campos. Regularmente a la hora de resolver acciones en el juego, se combinará una característica principal con una característica secundaria, siendo ambas las más idóneas para resolver la acción en cuestión. Un personaje entonces también podrá esforzarse añadiendo una tirada de dados que dependerá de su característica principal, la cual se sumará al puntaje base. Dependiendo del resultado obtenido y la dificultad marcada por el narrador, como se dará la resolución de dicha acción efectuada. Pese a tener éxito o no, en dichas acciones, sesión a sesión, el personaje esforzando al máximo sus capacidades, gradualmente incrementara las características que utilice, reflejándose así el crecimiento del mismo.",
    },
    {
      titulo: "Características principales:",
      texto: "Las características principales son las capacidades fundamentales de un personaje, dado que las mismas se combinarán con diferentes aptitudes para medir el nivel de habilidad en dicha acción. Existen características del tipo físicas y mentales. Las cuatro ramas físicas son: Fuerza, Fortaleza, Destreza y Agilidad. Por otro lado, se encuentran cuatro ramas mentales las cuales son: Sabiduría, Sentidos, Principio y Presencia. A continuación, se detallará el campo de acción de cada rama principal.",
    },
  ];

  const caracteristicas = [
    {
      nombre: "Fuerza", tipo: "Física", simbolo: "拳", color: "#FF654F",
      descripcion: "Se trata de la capacidad física que mide qué tan fuerte es un personaje, que tan potentes son sus golpes y qué nivel de proezas de fuerza este alcanzara. Un personaje que se desarrolle y evolucione en esta rama principal será alguien considerado un ser de extraordinaria fuerza, alguien que a pesar de su aparente aspecto humano será capaz de realizar impresionantes proezas sin siquiera la necesidad del uso de la magia, pudiendo compararse con las colosales criaturas del universo celeste.",
    },
    {
      nombre: "Fortaleza", tipo: "Física", simbolo: "盾", color: "#FFB943",
      descripcion: "Esta característica marcará cual es el nivel de aguante de un personaje ante diferentes situaciones de lesiones que le infrinjan, pudiendo resistir golpes normales, espadazos, impactos de bolas de energía o también resistiendo letales venenos. Además de esto a base de su fortaleza un personaje aumentará su vitalidad, pudiendo tener un impresionante aguante en el combate. Un personaje que alcanzara máximos niveles en esta característica principal no solo tendrá una resistencia más allá del acero, sino que también sus heridas sanaran sin necesidad de medicina alguna, no importando que sus lesiones lo hayan llevado al borde de la muerte.",
    },
    {
      nombre: "Destreza", tipo: "Física", simbolo: "刀", color: "#F4D45C",
      descripcion: "Destreza es la característica principal que marcará qué tan capaz es un personaje en una pericia física, podría tratarse de montar un caballo, nadar en un río o efectuar un certero ataque con su katana. A la hora del combate con armas o un combate de artes marciales, esta característica medirá el nivel de precisión de sus ataques, así como también que tan bueno es en la defensa desviando los ataques de su oponente. Un personaje al elevar su nivel destreza lograra alcanzar impresionantes niveles en el combate, convirtiéndose en un verdadero maestro de su estilo de lucha.",
    },
    {
      nombre: "Agilidad", tipo: "Física", simbolo: "風", color: "#35D9F2",
      descripcion: "La agilidad es la característica principal que medirá qué tan rápido es un personaje, una cualidad muy importante en el mundo del anime. Esta rama medirá también el grado de habilidad en todo tipo de acciones de movimiento, ya sea trepar una montaña, saltar de techo en techo, acciones de sigilo o inclusive caídas de altura. También la agilidad es una característica que medirá el nivel de esquiva con el cual un personaje podrá evadir ataques en un combate. Un personaje que evolucione esta rama del tronco tendrá una velocidad notoriamente sobrenatural, desplazándose de un sitio a otro en unos instantes, inclusive desvaneciéndose de la vista de un adversario al momento de recibir un impacto.",
    },
    {
      nombre: "Sentidos", tipo: "Mental", simbolo: "眼", color: "#48E6A0",
      descripcion: "Ésta rama medirá los niveles de percepción de un personaje, ya sea para avistar a la distancia, mantener la alerta en un combate, reaccionar rápidamente para responder a un ataque sorpresivo, o percibir enemigos y trampas ocultas en el escenario. También en el uso de armamentos como el arco o armas de fuego medirá el nivel de precisión de sus disparos. Un personaje que evolucione esta rama del tronco contará con una capacidad de percepción sorprendente, ya sea en el uso del Kido para percibir las energías, así como también en la invocación de todo tipo de técnicas sensoriales.",
    },
    {
      nombre: "Sabiduría", tipo: "Mental", simbolo: "知", color: "#8D9BFF",
      descripcion: "La sabiduría es la característica principal que medirá el nivel de intelecto de un personaje, ya sea para aplicar sus conocimientos o para estudiar nuevos. Un personaje medirá con esta característica el tiempo y la eficacia que tendrá a la hora de aprender diversos manuscritos y hasta hechizos arcanos de antiguas eras. Un personaje académico que se desarrolle en esta característica se convertirá en un erudito, una mente brillante y de gran autocontrol, alguien capaz de contener una respuesta para cada una de las diferentes situaciones y enigmas que se le presenten en el curso de la saga.",
    },
    {
      nombre: "Principio", tipo: "Mental", simbolo: "術", color: "#D47AFF",
      descripcion: "Ésta característica mental se considera la destreza mágica que posee un personaje, la cual medirá su capacidad a la hora de dominar nuevas técnicas, hechizos, activar objetos mágicos o inclusive lanzar descargas de poder. También será fundamental a la hora de desarrollar sus propias técnicas especiales, donde este deberá esforzar su principio para lograr dominarla. Aquellos personajes que transitan el camino de la magia y de las antiguas artes del ki, de manera determinada desarrollarán esta característica principal, logrando así convertirse en grandes eruditos de la hechicería como los que han existido en eras pasadas.",
    },
    {
      nombre: "Presencia", tipo: "Mental", simbolo: "気", color: "#FF78B2",
      descripcion: "La presencia es la característica que mide el coraje de un personaje, dado que cuando una verdadera situación de riesgo se presente este deberá medir con esta característica si tiene el valor para enfrentarse a ella, de lo contrario deberá escapar o solo podrá intentar defenderse. Además, esta característica la cual está íntimamente relacionada con el genuino nivel de poder de un personaje, al liberarse es capaz de generar a voluntad una tensión en la escena, manifestándose como un aura que tomará aspecto, y reflejará la intención y la naturaleza del poder de dicho personaje. A medida que un personaje crezca saga tras saga, esta característica recibirá grados de incremento, esto se dará siempre que el personaje logre evolucionar su categoría de ki, controlara la técnica superior de su dominio, dominará una técnica especial o inclusive lograra alcanzar niveles maestros en otras características.",
    },
  ];

  const niveles = [
    {
      nombre: "Nivel ordinario", rango: "1 a 9", dados: "1d10",
      descripcion: "Éste es el nivel de capacidad propio de seres humanos y demás razas inferiores, el cual no va más allá de lo común y corriente, dado que dicha característica no ha tenido entrenamiento. Por ejemplo, un campesino quien podría tener 5 p en su característica Sabiduría. Generalmente el puntaje de 1 p a 4 p corresponde a niños pequeños o personas incompetentes en dicha característica. Aquellos personajes que tengan capacidad a este nivel recibirán 1d10 a los esfuerzos de dicha característica.",
    },
    {
      nombre: "Nivel entrenado", rango: "10 a 19", dados: "2d10",
      descripcion: "Un personaje para alcanzar este grado de capacidad en una característica seguramente se haya entrenado en la misma, volviéndose calificado para aquellas acciones que se pudieran relacionar con dicha rama del tronco, por ejemplo, un leñador podría tener 17 p en su característica de Fuerza, mientras un bibliotecario podría tener 14 p en su característica de Sabiduría. Aquellos personajes que tengan capacidad a este nivel recibirán 2d10 a los esfuerzos de dicha característica.",
    },
    {
      nombre: "Nivel determinado", rango: "20 a 29", dados: "3d10",
      descripcion: "Éste es el grado de capacidad que deben enfrentar y superar aquellos seres que se han determinado a convertirse en maestros del ki. Seguramente nuestros jóvenes protagonistas al iniciar sus aventuras poseerán este nivel en su atributo principal. el cual los dejará resaltar en todo tipo de acciones que se relacionen con dicha rama. Aquellos personajes que tengan capacidad a este nivel recibirán 3d10 a los esfuerzos de dicha característica.",
    },
    {
      nombre: "Nivel sobrehumano", rango: "30 a 39", dados: "4d10",
      descripcion: "Éste nivel de capacidad es propio de un verdadero maestro del ki, alguien quien ha superado la barrera de lo natural y que seguramente continuará su evolución dominando un nivel único en dicha rama del tronco. Aquellos personajes que tengan capacidad a este nivel recibirán 4d10 a los esfuerzos de dicha característica.",
    },
    {
      nombre: "Nivel experto", rango: "40 a 49", dados: "5d10",
      descripcion: "Al alcanzar este grado de capacidad un personaje se habrá vuelto un experto en las acciones que se realicen con dicha rama del tronco, aquellos que alcanzan este nivel seguramente son seres de capacidades increíbles, quienes han dominado su propia técnica especial, un poder único y sorprendente. Aquellos personajes que tengan capacidad a este nivel recibirán 5d10 a los esfuerzos de dicha característica.",
    },
    {
      nombre: "Nivel maestro", rango: "50 a 59", dados: "6d10",
      descripcion: "este nivel de capacidad es propio de aquellos maestros del ki que se han adentrado en los dominios legendarios: asesinos, cazadores, centinelas y maestros de la forja mágica. Además, aquellos personajes que hayan alcanzado el nivel de entrenamiento maestro en varias de sus características, dominaran la hipervelocidad, moviéndose y atacando a una velocidad superhumana imposible de visualizar para otros seres. Aquellos personajes que tengan capacidad a este nivel recibirán 6d10 a los esfuerzos de dicha característica.",
    },
    {
      nombre: "Nivel extraordinario", rango: "60 a 99", dados: "1d10 + adicional",
      descripcion: "Aquellos personajes que alcancen este grado de capacidad han llegado a superar la barrera de lo sobrenatural, iniciando su camino de evolución para algún día compararse con las presencias épicas del universo. Aquellos personajes que tengan capacidad a este nivel recibirán 1d10 base + 1d10 adicional por cada 10 puntos a los esfuerzos de dicha característica.",
    },
  ];

  const reglas = [
    {
      titulo: "Resolución de acciones:",
      texto: "Un personaje a la hora de resolver una acción deberá sumar el valor de una determinada característica principal con una determinada aptitud, consiguiendo así su “valor base” para realizar dicha acción. Si el valor base igualará o superará la dificultad marcada por el narrador no se requerirá una tirada. Las tiradas de dados de esfuerzo, se aplicarán generalmente cuando el personaje no alcanzara la dificultad de la acción, esforzando al máximo su característica principal. Un personaje al esforzarse añadirá 1d10+1d10 adicional cada 10 puntos en la característica principal que se está combinando en dicha acción.",
    },
    {
      titulo: "Significado de esfuerzo:",
      texto: "Cuando un personaje se esfuerza para lograr el exito en una accion especifica, ya sea elevar su alerta en una escena de peligro (tirada de Sentidos + Alerta), notandose talvez en el movimiento de sus ojos y en su mirada espectante preparandose ante cualquier acontecimiento inesperado, o en otro ejemplo tras impactar un golpe descargando toda su potencia de fuerza contra un oponente, un ataque energico acompañado del sonido de un grito interior (tirada de Fuerza), esto es sumamente notorio. El esfuerzo en una accion significa que el personaje esta sobreexigiendose al maximo posible, es importante que los jugadores y el narrador tengan presente que esa es la vision correcta para estas acciones.",
    },
    {
      titulo: "Incremento de capacidades:",
      texto: "Al realizarse una tirada esforzando una característica, no sólo importará el valor obtenido de la suma de los d10, sino que será importante también contar los 10 obtenidos, dado que estos serán éxitos de incremento. Si un personaje obtuviera cierta cantidad de éxitos de incremento (dependiendo del nivel de su característica principal), este conseguirá un incremento permanente en su rama del tronco. Además, al mismo tiempo los éxitos de incremento obtenidos, también incrementarán la aptitud utilizada en combinación de dicha característica. Todos los incrementos obtenidos durante la sesión se sumarán a la ficha de personaje al finalizar la misma, pudiendo notarse la evolución en el siguiente capítulo de la saga. A continuación, se encuentran las reglas que el narrador deberá conocer para registrar dichos incrementos:",
    },
  ];

  const incrementos = [
    "Característica de 1 p a 19 p: Se requerirá de sólo un 10 en la tirada para incrementar 1 p.",
    "Característica de 20 p a 59 p: Se requerirá de dos 10 para incrementar 1 p.",
    "Característica de 60 p a 99 p: Se requerirá de tres 10 para incrementar 1 p.",
    "Característica de 100 p a 159 p: Se requerirá de cuatro 10 para incrementar 1 p.",
    "Característica de 160 p a 199 p: Se requerirá de cinco 10 para incrementar 1 p. Luego, al alcanzar la centena, y también cuando llegue a la sexta decena de dicha centena, se requerirá un éxito adicional, y asi consecutivamente.",
    "En el caso de las aptitudes cada 10 incrementará 1 p siempre que estas tengan un puntaje menor a 40 p. En caso de ser mayor a 40 p y hasta 99 se incrementará 1 p cada dos 10. Luego, al alcanzar la centena, y también cuando llegue a la sexta decena de dicha centena, se requerirá un éxito adicional, y asi consecutivamente. Ejemplo: 100 necesitara 3 éxitos, 160 necesitara 3 éxitos, 200 necesitara 5 éxitos.",
  ];

  const creacion = {
    titulo: "Puntos de características de un nuevo personaje:",
    texto: "Al crear un personaje básico el jugador contara con 100 puntos para repartir en las ocho características principales, ademas de esto contara también con 120 puntos para repartir en sus características secundarais ( aptitudes de habilidad y conocimiento). El mínimo puntaje que podrá asignar a una característica principal o secundaria sera de 5 puntos, el máximo sera de 20 puntos.",
  };

  const notas = [
    {
      titulo: "Nota para el narrador:",
      texto: "Será vital comprender que el acceso a una tirada de esfuerzo implica que el personaje se enfocará decididamente en lograr dicha acción, la cual deberá siempre tener una dificultad más allá de su capacidad normal. Si existieran acciones que busquen tiradas de esfuerzo sin un sentido válido para el narrador, el personaje podría realizar la tirada de esfuerzo, pero no se le otorgarán puntajes de incremento si estos se ganaran por el resultado de su tirada. Recuerda hacer comprender a los jugadores la importancia del sentido narrativo que implica que un personaje se esfuerce en una acción.",
    },
    {
      titulo: "Incremento de Presencia extraordinario:",
      texto: "cuando un personaje alcanza un nivel extraordinario (60 puntos o superior) en alguna de sus características principales, excluyendo Presencia (Fuerza, Fortaleza, Destreza, Agilidad, Sabiduría, Principio, Sentidos), recibirá un incremento de +10 puntos en su característica Presencia, reflejandose asi el vasto poder que ha llegado a controlar.",
    },
  ];

  const fisicas = caracteristicas.filter((c) => c.tipo === "Física");
  const mentales = caracteristicas.filter((c) => c.tipo === "Mental");

  const Encabezado = ({ children, detalle }) => (
    <div className="mb-3 flex items-center gap-3 border-b border-[#263D5A] pb-2">
      <span className="h-5 w-1 rounded-full bg-gradient-to-b from-[#FF654F] via-[#F4B943] to-[#35D9F2]" />
      <h3 className="text-xs font-black uppercase tracking-[0.12em] text-[#142943]">
        {children}
      </h3>
      {detalle && (
        <span className="ml-auto text-[9px] uppercase tracking-wider text-[#647A96]">
          {detalle}
        </span>
      )}
    </div>
  );

  const CaracteristicaCard = ({ item }) => (
    <article
      id={item.nombre.toLowerCase()}
      className="group relative isolate scroll-mt-24 overflow-hidden rounded-[20px] border border-[#304967] bg-gradient-to-br from-[#172C46] via-[#101F35] to-[#1B1B38] shadow-[0_9px_22px_rgba(10,25,48,0.24)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--tono)] hover:shadow-[0_14px_30px_rgba(10,25,48,0.32)]"
      style={{ "--tono": item.color }}
    >
      <div className="absolute -right-12 -top-14 -z-10 h-40 w-40 rounded-full opacity-[0.17] blur-2xl" style={{ backgroundColor: item.color }} />
      <div className="absolute bottom-0 left-0 top-0 w-[3px]" style={{ backgroundColor: item.color }} />
      <div className="absolute right-0 top-0 h-16 w-16 opacity-[0.08]" style={{ background: `linear-gradient(135deg, transparent 50%, ${item.color} 50%)` }} />

      <div className="flex items-center gap-3 px-4 pt-4">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[15px] border text-2xl shadow-[inset_0_0_15px_rgba(255,255,255,0.1),0_0_16px_rgba(0,0,0,0.2)]"
          style={{
            color: item.color,
            borderColor: `${item.color}90`,
            background: `linear-gradient(145deg, ${item.color}35, #101E32)`,
          }}
        >
          {item.simbolo}
        </span>
        <div className="min-w-0 flex-1">
          <span className="block text-[8px] font-black uppercase tracking-[0.22em]" style={{ color: item.color }}>
            {item.tipo}
          </span>
          <h4 className="text-sm font-black uppercase tracking-wider text-white">
            {item.nombre}
          </h4>
        </div>
        <span className="h-2.5 w-2.5 rounded-full shadow-[0_0_12px_var(--tono)]" style={{ backgroundColor: item.color }} />
      </div>

      <div className="mx-4 mt-3 h-px bg-gradient-to-r from-transparent via-[#68809E] to-transparent opacity-70" />
      <p className="px-4 py-4 text-[11px] leading-[1.8] text-[#DCE8F7]">
        {item.descripcion}
      </p>
      <div className="h-[3px] w-full opacity-90" style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }} />
    </article>
  );

const NivelCard = ({ nivel, index }) => {
  const tonos = [
    "#A5B8D0", "#42C6ED", "#42E0C0", "#F0D05B",
    "#FF984D", "#D77AFF", "#FF626D",
  ];

  const tono = tonos[index];

  return (
    <article className="group relative grid overflow-hidden rounded-[17px] border border-[#252A35] bg-gradient-to-br from-[#030508] via-[#070A10] to-[#090A12] shadow-[0_5px_20px_rgba(0,0,0,0.8)] transition-all hover:-translate-y-0.5 hover:border-[#414958] hover:shadow-[0_9px_25px_rgba(0,0,0,0.9)] md:grid-cols-[180px_1fr]">

      <div className="relative flex items-center gap-3 overflow-hidden bg-black/35 px-4 py-3 md:flex-col md:items-start md:justify-center md:gap-1">

        <div
          className="absolute -right-8 -top-10 h-28 w-28 rounded-full opacity-[0.10] blur-3xl"
          style={{ backgroundColor: tono }}
        />

        <span
          className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full"
          style={{ backgroundColor: tono }}
        />

        <div className="relative flex min-w-0 flex-1 flex-col md:flex-none">
          <span
            className="text-[9px] font-bold uppercase tracking-wider"
            style={{ color: tono }}
          >
            {nivel.rango} puntos
          </span>

          <h4 className="text-xs font-black uppercase tracking-wide text-[#FFFFFF]">
            {nivel.nombre}
          </h4>
        </div>

        <div className="relative flex shrink-0 items-center gap-2 rounded-xl border border-white/[0.10] bg-[#020305] px-3 py-1.5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.9)] md:mt-2">
          <span
            className="text-xl font-black"
            style={{ color: tono }}
          >
            {nivel.dados}
          </span>

          <span className="text-[8px] font-semibold uppercase tracking-wider text-[#D0D6E2]">
            Esfuerzo
          </span>
        </div>
      </div>

      <div className="flex items-center border-t border-white/[0.07] bg-[#050609] px-4 py-3 md:border-l md:border-t-0">
        <p className="text-[11px] font-medium leading-[1.8] text-[#E2E7F0]">
          {nivel.descripcion}
        </p>
      </div>

    </article>
  );
};


const aptitudes = [
  {
    nombre: "Academisismo",
    aptitudImg: academicismoImg,
    tipo: "Conocimiento",
    descripcion: "Aquellos personajes dedicados al descubrimiento del conocimiento tales como exploradores, hechiceros, monjes y personajes de la nobleza, son quienes se desarrollan en esta aptitud. Este conocimiento marcará el nivel académico de un personaje y su capacidad a la hora de asimilar nuevos conocimientos a través del estudio de todo tipo de manuscritos. Vale destacar que la ausencia de academicismo podría ser muy común en el contexto medieval, siendo así el personaje sería una analfabeta.",
    sistema: "Un personaje podrá asimilar conocimientos a través del estudio de manuscritos, para esto el personaje estudiará de estos durante un tiempo el cual estará marcado por su categoría de sabiduría y el nivel de manuscrito.",
    categoriaSabiduria: [
      { rango: "Sab 1 a 9", categoria: 0, tiempo: "Diez días por nivel del manuscrito." },
      { rango: "Sab 10 a 19", categoria: 1, tiempo: "Cuatro días por nivel del manuscrito." },
      { rango: "Sab 20 a 29", categoria: 2, tiempo: "Dos días por nivel del manuscrito." },
      { rango: "Sab 30 a 39", categoria: 3, tiempo: "Un día por nivel del manuscrito." },
      { rango: "Sab 40 a 49", categoria: 4, tiempo: "Doce horas por nivel del manuscrito." },
      { rango: "Sab 50 a 59", categoria: 5, tiempo: "Una hora por nivel del manuscrito." }
    ],
    reglas: [
      "Al transcurrir dicho tiempo dentro de juego el jugador podrá realizar una tirada de Sab+ Academicismo, la dificultad dependerá del nivel de manuscrito (20+20 por nivel de manuscrito). Si logra superar dicha acción de interpretación de lo estudiado obtendrá un puntaje de incremento de 1p por nivel de manuscrito a dicho conocimiento en cuestión.",
      "Un personaje que cuenta con Sabiduría 21 y Academicismo 25, estudiará conocimientos de leyendas de un manuscrito antiguo nivel 2. El tiempo de estudio será de cuatro días, luego el jugador podrá realizar la tirada.",
      "No será necesario que el personaje pase estudiando de corrido el tiempo de estudio requerido, con que este durante dicho tiempo intérprete en sus momentos libres de aventura las escenas de estudio será válido.",
      "Cuando un personaje en su base de conocimiento tenga 20 puntos no podrá obtener nuevos conocimientos de un manuscrito nivel 1, si tuviera 40 no asimilara nuevos conocimientos de un manuscrito nivel 2, y así consecutivamente."
    ],
    acciones: [
      {
        nombre: "Lectura e interpretación de mapas",
        descripcion: "Un personaje con academicismo podra leer e interpretar diferentes mapas de viaje, obteniendo información crucial para la navegación y el reconocimiento del terreno. Esta habilidad es especialmente útil en situaciones donde la orientación precisa es vital para el éxito de la misión.",
        dificultad: "40"
      },
      {
        nombre: "Obtener nuevas lenguas",
        descripcion: "Los manuscritos de nuevas lenguas pueden tener diferentes niveles de categoría. Pero en el caso de las antiguas lenguas, ya sea el Densetsu, lengua de los dragones o el Shikon, lengua demoníaca, se considerarán manuscritos nivel 3 o superior. Una vez superado con éxito su estudio el personaje adquirirá la ventaja “Lengua antigua”. El puntaje de incremento será asignado a “Academicismo”."
      }
    ],
    maestria: {
      nombre: "Erudito",
      requisito: 60,
      descripcion: "Un personaje que cuente con 60 puntos en esta aptitud conseguirá la maestría erudito. Obtendrá 3d10 adicionales en todas sus tiradas de esfuerzo a la característica sabiduría."
    }
  },
  {
    nombre: "Conocimiento de esferas",
    aptitudImg: conocimientoEsferasImg,
    tipo: "Conocimiento",
    descripcion: "El vasto universo celeste presenta infinidad de historias, escenarios y sucesos que solo los más experimentados aventureros podrían comprender; un mapa de secretos conectados a través de las eras, el cual contiene legados y problemáticas que nuevamente parecen volver a resurgir. Shinobis, criadores de bakemono, piratas espaciales y cofrades guías son los más destacados en estos saberes.",
    sistema: "Un personaje con este conocimiento al aplicarlo podrá obtener diversas informaciones geográficas de los escenarios, historia y política de los reinos, así como también de sus facciones, dependiendo del trasfondo de dicho personaje y de lo especializado de la información que solicite el narrador estipulará la dificultad.",
    acciones: [
      {
        nombre: "Reconocer facciones",
        descripcion: "Con esta acción el personaje podrá conseguir información de determinada facción, obteniendo informaciones de su organización, tradiciones, historia e influencia.",
        dificultad: "40 o superior"
      },
      {
        nombre: "Reconocer tierras inhóspitas",
        descripcion: "Un personaje que deseara obtener información de tierras inhóspitas para su aventura podrá realizar una tirada, obteniendo datos de suma relevancia que lo ayudarán a prepararse para los peligros, además de saber su historia, amenazas posibles y escenarios destacados.",
        dificultad: "60 o superior"
      }
    ],
    maestria: {
      nombre: "Trotamundos",
      requisito: 60,
      descripcion: "Un personaje al alcanzar 60 p en esta aptitud recibirá la maestría “Trotamundos”. Con esta cualidad un personaje siempre podrá conocer o trazar en un mapa de viaje el camino más corto y directo hacia un lugar al que desea llegar. Pero también podría trazar el camino más seguro, el cual demoraría mucho más tiempo para llegar a su destino. Para lograr esta acción deberá realizar una tirada de Sab + Con. de esferas dificultad 100, siendo exitosa reducirá el tiempo de viaje a la mitad de lo requerido, o escogiendo el camino más seguro, no enfrentará situación de riesgo ninguno demorando un tiempo adicional estipulado por el narrador."
    }
  },
  {
    nombre: "Medicina",
    aptitudImg: medicinaImg,
    tipo: "Conocimiento",
    descripcion: "Este conocimiento es propio de los curanderos de los poblados, monjes sanadores y eruditos de la ciencia médica de los grandes reinos. Un personaje que cuente con medicina será capaz de asistir con sus sanaciones a sus aliados rehabilitándolos tras sus luchas e inclusive salvar sus vidas al caer moribundos.",
    sistema: "El personaje deberá atender al herido durante un lapso de tiempo narrativo aplicando sus conocimientos de medicina, para esto deberá utilizar elementos tales como vendajes, ungüentos y frascos de medicinas. Tras esta escena el jugador podrá realizar una tirada de Sab+ Medicina, el herido recuperará 1d20 pv cada 20 puntos del resultado de dicha tirada. Además, el estado de salud del herido se considerará “estabilizado”, iniciando su recuperación normal por categoría de fortaleza, solo se podrá realizar una vez al día la acción de restablecer a un mismo herido ya estabilizado.",
    acciones: [
      {
        nombre: "Generar antídoto",
        descripcion: "Un personaje podrá generar un antídoto para limpiar efectos de un veneno, para esto deberá tener una muestra del tóxico. Deberá realizar una tirada de Sab + Medicina dificultad 20 por categoria del veneno, consiguiendo así una dosis de antídoto para dicho veneno, el cual al administrarse limpiará los efectos negativos. El proceso de creación requerirá elementos de ciencia médica y demorará una hora."
      }
    ],
    maestria: {
      nombre: "Boticario experto",
      requisito: 60,
      descripcion: "Un personaje que alcance 60 puntos en esta aptitud será capaz de elaborar sorprendentes medicinas capaces de sanar instantáneamente a un herido. El personaje podrá fabricar su balsamo curativo realizando una tirada de Sab+ Medicina, obteniendo una dosis de este balsamo cada 40 puntos, el tiempo requerido será de una hora y siendo necesario un escenario y elementos de ciencia médica. Cada dosis aplicada restaurara una fase de salud del herido. Será posible realizar esta acción solo una vez por sesión."
    }
  },
  {
    nombre: "Conocimiento Demonio",
    aptitudImg: conocimientoDemonioImg,
    tipo: "Conocimiento",
    descripcion: "El conocimiento de las antiguas tribus demonio, de sus creencias y su brutal letania es necesario para todo aquel que se aventure fuera de los reinos, dado que este tipo de saberes podrian ser decisivos para su supervivencia y la de otros. Monjes, sacerdotizas y clanes de cazadores de demonios son quienes se especializan en el. Se trata del conocimiento de la temible raza demonio, un personaje con esta aptitud conocerá de su caótica letanía, sus castas y linajes, así como también de sus habilidades sobrenaturales y debilidad a la magia sagrada.",
    sistema: "Un personaje con este conocimiento podrá conocer de la debilidad de la raza demonio a la luz de la diosa sol, reconocer el linaje de un demonio al verlo, saber de la existencia del Hakai que habita en su sangre, conocer sobre la letanía del caos o inclusive la historia de una tribu demoníaca que habitó hace cientos de años. El jugador podrá obtener informaciones de los temas relacionados a la raza demonio aplicando este conocimiento, el narrador estipulará la dificultad necesaria.",
    acciones: [
      {
        nombre: "Interpretar la lengua Shikon",
        descripcion: "Un personaje podrá con esta acción leer la antigua lengua demoníaca, interpretando el contenido de dichos grabados, esta acción será dificultad 60 o superior dependiendo el contenido a interpretar, pudiendo demorar un tiempo a criterio del narrador. Escuchar e interpretar a un demonio hablando Shikon será de dificultad 60 o superior.",
        dificultad: "60 o superior"
      }
    ],
    maestria: {
      nombre: "Lengua Shikon",
      requisito: 60,
      descripcion: "Al alcanzar 60 p en conocimiento demonio un personaje adquirirá la antigua lengua demoníaca llamada Shikon."
    }
  },
  {
    nombre: "Herbolaria",
    aptitudImg: herbolariaImg,
    tipo: "Conocimiento",
    descripcion: "Ancianos sanadores de los pueblos, chamanes de tribus y exploradores son quienes desarrollan la aptitud herbolaria, esta consiste en el conocimiento, búsqueda y recolección de peculiares elementos naturales que existen en todo tipo de escenarios, desde musgos curativos a las orillas de un arroyo, hasta frutos mágicos que que dan aparicion en ruinas de reinos antiguos. El universo celeste está repleto de regalos de la naturaleza que solo aquellos que comprenden este conocimiento pueden descubrir.",
    sistema: "Un personaje podrá aplicar este conocimiento, realizando una tirada de Sab+ herbolaria, podra saber sobre todo tipo de elementos de herbolaria, conocera de su rareza, propiedades especiales, además de conocer su posible ubicación. La dificultad para que un personaje pudiera asumir que conoce sobre alguno de estos elementos será de 20 por nivel de rareza (vulgar 20, poco común 40, raro 60). En el capítulo de Herbolaria se encontrarán descritos los diferentes elementos naturales, detallando sus cualidades especiales y la dificultad de búsqueda que un personaje debera superar para dar con ellos.",
    acciones: [
      {
        nombre: "Búsqueda de elemento",
        descripcion: "Un personaje podrá disponerse a la tarea de búsqueda de un elemento de herbolaria el cual conozca. Siendo que se encontrarse en el escenario específico donde este podría existir, podrá realizar una tirada de Sab + Herbolaria, bajo la dificultad de búsqueda de dicho elemento. Teniendo éxito en la acción, dará con dicho elemento especifico, la cantidad y el tiempo de búsqueda estará bajo el criterio del narrador."
      },
      {
        nombre: "Generar antídoto",
        descripcion: "Un personaje podrá generar un antídoto para limpiar efectos de un veneno, para esto deberá tener una muestra del tóxico. Deberá realizar una tirada de Sab + Con. de Herbolaria dificultad 20 por categoria del veneno, consiguiendo así una dosis de antídoto para dicho veneno, el cual al administrarse limpiará los efectos negativos. El proceso de creación requerirá hierbas medicinales y demorará una hora."
      }
    ],
    maestria: {
      nombre: "Saber Druídico",
      requisito: 60,
      descripcion: "Un personaje al alcanzar los 60 puntos en este conocimiento obtendrá la maestría “Saber Druídico”. El personaje podrá acceder al conocimiento de elementos únicos de herbolaria. Para esto deberá realizar una tirada de Sab+ Herbolaria, dificultad 120 o superior, el personaje obtendrá el conocimiento de un elemento de rareza \"único\", el narrador le detallara sus propiedades especiales, situaciones y escenarios posibles para su búsqueda. Además, el narrador deberá asignar una dificultad de búsqueda cuando el personaje se encontrase en dicho el escenario. Esta accion solo se podra realizar una unica vez por saga."
    }
  },
  {
    nombre: "Conocimiento de leyendas",
    aptitudImg: conocimientoLeyendasImg,
    tipo: "Conocimiento",
    descripcion: "Este conocimiento marcará cuanto un personaje conoce de las leyendas del universo celeste, sucesos épicos ocurridos en eras pasadas, poderosos armamentos, antiguas técnicas especiales, clanes y héroes legendarios, y todo tipo de tesoros únicos olvidados en las arenas del tiempo. Un personaje que desarrolle este conocimiento podrá lanzarse a la aventura descubriendo secretos y tesoros que aguardan en el universo.",
    sistema: "Un personaje con este conocimiento al aplicarlo podrá reconocer las historias de diferentes leyendas que se renombren en la trama, siendo aplicado para poder saber los secretos de alguna bestia rara, escenarios mágicos, bastiones del tesoro e importantes eventos pasados. El jugador deberá realizar una tirada de Sab. + con. de leyendas, la dificultad estará marcada por el narrador según qué tan antigua y olvidada sea la leyenda, superando dicha dificultad el narrador entregará informaciones inciertas que podrán ser tomadas como pistas para iniciar la aventura.",
    maestria: {
      nombre: "Voluntades heredadas",
      requisito: 60,
      descripcion: "Un personaje al alcanzar 60 p en este conocimiento obtendrá la maestría “Voluntades heredadas”. Con esta capacidad, el personaje podrá reconocer las influencias de las legendarias marcas del destino al estar relacionadas con los eventos y problemáticas que cruce en sus aventuras. El personaje a lo largo de la saga, a través de sus sueños y paisajes mentales, lograra ver sucesos pasados, donde seguramente antiguas voluntades nacidas bajo alguna estrella del destino confrontaron sus fuerzas en contra de las siniestras 108 representaciones del mal. Muchas de estas historias cíclicas e inconclusas, podrían estar retornando, siendo la causa de graves problemáticas en los tiempos actuales. Esta maestría le entregará al personaje la posibilidad de ser protagonista de historias del destino."
    }
  },
  {
    nombre: "Conocimiento de objetos mágicos",
    aptitudImg: conocimientoObjetosMagicosImg,
    tipo: "Conocimiento",
    descripcion: "Con este conocimiento un personaje podrá conocer los diferentes objetos mágicos que existen, ya sean reliquias construidas por la magia de los dragones, armas y armaduras antiguas, libros de magia, objetos malditos, etc. El personaje al dar uso de su conocimiento de objetos mágicos podrá saber su rareza y habilidad sobrenatural. Además, un personaje conocerá de los mercados y subastas de magia, en donde objetos vulgares y poco comunes podrían ser adquiridos por una determinada suma de dinero.",
    sistema: "Un personaje tras realizar una tirada de Sab + Con. de objetos mágicos podrá obtener informaciones sobre los mismos, su rareza, historia y habilidad mágica. La dificultad de esta acción será de 20 si es común, 40 si es poco común, 60 siendo raro y 80 si se tratara de un objeto único.",
    acciones: [
      {
        nombre: "Sentir la habilidad mágica de un objeto",
        descripcion: "Un personaje al portar un objeto mágico podrá aplicar su Kido para percibir el aura mágica de un objeto conociendo así su habilidad. La tirada será de Sen + Con. de objetos mágicos, dificultad 20 si es común, 40 poco común, 60 raro y 80 único."
      }
    ],
    maestria: {
      nombre: "Cazatesoros",
      requisito: 60,
      descripcion: "Un personaje que cuente con 60 p en este conocimiento adquirirá la maestría “Cazatesoros”. El personaje utilizando sus conocimientos de objetos mágicos, teniendo el nombre de un objeto podrá realizar una tirada de Sab + con de objetos mágicos, dificultad 40+ rareza del objeto (20 por nivel de rareza), consiguiendo si tiene éxito informaciones precisas de la posible ubicación de dicho objeto. También el narrador le entregará información de los peligros que puedan llegar a presentarse en la búsqueda de dicho tesoro."
    }
  },
  {
    nombre: "Conocimiento espiritual",
    aptitudImg: conocimientoEspiritualImg,
    tipo: "Conocimiento",
    descripcion: "Este conocimiento marcará cuanto conoce un personaje de las presencias espirituales y sus influencias en el mundo visible, sabrá de la existencia de todo tipo de entidades espirituales, tales como espíritus de difuntos, de la naturaleza y de los temibles Ayakashis que acechan a los vivos. Además, conocerá del Shinto y su veneración hacia los Kamis sagrados, de la importancia de las tareas de los templos onmyouji los cuales con su magia y sus familiares Shikigamis cuidan las barreras espirituales.",
    sistema: "Un personaje tras realizar una tirada de Sab +Con. espiritual podrá obtener informaciones sobre los diferentes conocimientos del mundo espiritual, la dificultad estará estipulada por el narrador teniendo en cuenta que tan especializado sea dicho tema.",
    acciones: [
      {
        nombre: "Rezo shintoísta",
        descripcion: "Los practicantes shintoistas que suelen encomendarse al camino de los kamis y que se mantienen en comunión con los espíritus de la naturaleza, suelen realizar rezos para mantener las barreras espirituales custodiadas, al realizar este tipo de rituales se tornan susceptibles a cualquier alteración o amenaza del mal. Un personaje tras realizar una acción de rezo que demorará una hora, podrá a través de visiones percibir acontecimientos que hayan alterado el orden espiritual, la tirada será de Sen + Con. espiritual, su dificultad base sera de 40, pero mientras mayor sea el valor de la tirada mas desarrolladas podrian ser sus visiones de dicho suceso. Esta acción podrá realizarse una única vez por sesión.",
        dificultad: "40"
      },
      {
        nombre: "Entierro de almas",
        descripcion: "Con esta acción de rezo un personaje podrá apaciguar el alma de un espíritu varado, concediéndole su entierro de almas, y enviándolo al mundo espiritual para su juicio con el dios del infierno Emma. Podria tratarse de un simple espíritu humano o tal vez de un Ayakashi que se reusara al exorcismo, la dificultad de la acción será una tirada enfrentada de Sab+ Con. espiritual contra la presencia del espíritu maligno. En el caso de tener éxito el Ayakashi será absorbido por el entierro de almas. Para proceder a esta acción se deberá estar frente al espíritu, el cual podria reusarse en momentos del ritual, razon por la cual suele aprisionarselos o practicarse frente su forma de orbe espiritual (inconsciente). El tiempo que demore el ritual de entierro de almas sera a discrecion del narrador, pudiendo ser en una escena o hasta de dias enteros."
      }
    ],
    maestria: {
      nombre: "Plegaria sagrada",
      requisito: 60,
      descripcion: "Al alcanzar 60 p en esta aptitud un personaje obtendrá la maestría “Plegaria sagrada”. El personaje tras una tirada de Sab + Con. espiritual dificultad 100 o superior podrá realizar un rezo el cual será escuchado por las presencias a las que este haya sido dirigido, pudiendo invocar el favor de las bestias espirituales, los kamis o dioses Akuma. Los eventos que ocurrieron en consecuencia de dicha acción estarán a discreción del narrador, siempre teniendo en cuenta la adoración y actos demostrados por el personaje hacia dicha presencia espiritual."
    }
  },
  {
    nombre: "Conocimiento Bakemono",
    aptitudImg: conocimientoBakemonoImg,
    tipo: "Conocimiento",
    descripcion: "El conocimiento bakemono marcará cuánto sabe un personaje del mundo de las bestias bakemono, monstruos mágicos que habitan en los diferentes escenarios del universo celeste. Con este conocimiento un personaje podrá reconocer su rareza y tipo, así como también saber de su comportamiento y habilidades mágicas. También conocerá de las temibles bestias Kaiju que podrían dar aparición.",
    sistema: "Un personaje tras realizar una tirada de Sab +Con. Bakemono podrá obtener informaciones sobre dichas bestias, obtendrá una descripción, conocerá de su naturaleza (amigable, neutral, agresiva, maligno), rareza y posible nivel de poder. La dificultad de obtener informaciones de una bestia bakemono común será 20, poco común 40, rara 60, ultra rara 80 y mítica 100. Esto se aplicará también para las bestias Kaiju pero con una dificultad de +20 (común 40, poco común 60, rara 80, ultra rara 100 y mítica 120).",
    acciones: [
      {
        nombre: "Rastreo de bestia",
        descripcion: "Un personaje podrá encontrarse en una situación donde requiera saber que tipo de bestia cruzó por el lugar o atacó el poblado. Este podrá realizar una tirada de Sen+ Con. Bakemono dificultad 40 o superior (la dificultad podría aumentar dependiendo el nivel furtivo de la criatura, siendo un troll hermético dificultad 40 y una rata gremlin 60). Si tiene éxito podrá seguir las pista para dar con el nido del monstruo.",
        dificultad: "40 o superior"
      }
    ],
    maestria: {
      nombre: "Exploración",
      requisito: 60,
      descripcion: "Un personaje al alcanzar 60 puntos en este conocimiento obtendrá la maestría “Exploración”. El personaje con esta cualidad podría transitar en territorios inhóspitos utilizando su conocimiento del mundo de las bestias para evitar situaciones agresivas. Siempre que este se topará con monstruos podrá realizar una tirada de enfrentada de Pre+ Con. Bakemono contra la presencia de la amenaza, si tuviera éxito las bestias no lo agredirán, pero deberá retirarse sin agresión de dicha escena."
    }
  },
  {
    nombre: "Cocina",
    aptitudImg: cocinaImg,
    tipo: "Conocimiento",
    descripcion: "El arte culinario es una tradición ancestral que ha acompañado a los pueblos a lo largo de las eras, transmitiéndose de generación en generación a través de maestros cocineros, viajeros y culturas que aprendieron a descubrir los secretos de la naturaleza. Desde los fogones de las aldeas más humildes hasta las cocinas de los grandes reinos, cada región atesora sus propias recetas, técnicas y conocimientos, convirtiendo la comida en una expresión de identidad, sabiduría y supervivencia. Sin embargo, para quienes llevan este arte más allá de lo cotidiano, el mundo entero se convierte en una fuente inagotable de descubrimientos. Un verdadero cocinero será capaz de reconocer las propiedades de ingredientes desconocidos, aprovechar los recursos de la naturaleza e incluso transformar las criaturas más extraordinarias y peligrosas en auténticos manjares. Porque allí donde otros solo ven alimento, un maestro de la cocina puede descubrir un mundo de posibilidades.",
    sistema: "Al realizar una acción de cocinar, el personaje demorará un lapso de tiempo a discreción del Narrador y requerirá obligatoriamente de los ingredientes y utensilios necesarios. El jugador podrá realizar una tirada libre de Sentidos + Cocina. La dificultad para preparar platillos ordinarios será de 20 puntos, mientras que los platos de especialidad culinaria tendrán una dificultad de 40 puntos o superior, a discreción del Narrador.",
    acciones: [
      {
        nombre: "Cocina nutritiva",
        descripcion: "Un cocinero podrá preparar un platillo de excepcionales propiedades nutritivas, para lo cual necesitará ingredientes frescos y de calidad. Deberá realizar una tirada libre de Sentidos + Cocina con una dificultad base de 40. Si tiene éxito, el platillo permitirá recuperar 1d4 de Ki al ser consumido. Por cada 20 puntos adicionales obtenidos en la tirada por encima de la dificultad base, el efecto restaurador del platillo aumentará en 1d4 de Ki adicional. Los comensales deberán consumir el platillo de manera apropiada, dedicando el tiempo necesario para disfrutar de la comida y obtener sus beneficios restauradores.",
        dificultad: "40"
      },
      {
        nombre: "Exploración gourmet",
        descripcion: "Un cocinero podrá reconocer posibles ingredientes culinarios entre los elementos de la naturaleza y las bestias que encuentre durante sus viajes. Desde frutos exóticos ocultos en bosques remotos hasta las criaturas más extrañas y extraordinarias del mundo, cada descubrimiento puede representar una nueva oportunidad para expandir sus conocimientos culinarios. Para ello, deberá realizar una tirada de Sentidos + Cocina mientras observa el objetivo. La dificultad estará determinada por su rareza: común 20, poco común 40, raro 60, ultra raro 80 y mítico 100 o superior, a discreción del Narrador. Si tiene éxito, podrá reconocer si del objetivo es posible extraer propiedades nutritivas y aprovecharlo como ingrediente culinario."
      }
    ],
    maestria: {
      nombre: "Chef extraordinario",
      requisito: 60,
      descripcion: "Un personaje que alcance 60 puntos en la aptitud Cocina obtendrá la maestría “Chef extraordinario”. Gracias a esta cualidad, podrá comenzar a desarrollar su propio recetario de platillos extraordinarios. Una vez por saga, el personaje podrá diseñar una receta extraordinaria, para lo cual necesitará ingredientes de calidad, los utensilios adecuados y deberá realizar una tirada de Sentidos + Cocina con una dificultad de 120. Si tiene éxito, habrá desarrollado una nueva receta que pasará a formar parte de su recetario personal. Al preparar dicho platillo, los comensales que lo consuman apropiadamente recuperarán 1d10 de Ken por cada 20 puntos obtenidos en la tirada de Cocina realizada por el chef al elaborar la receta. Solo será posible desarrollar una única receta extraordinaria por saga."
    }
  },

  // HABILIDADES

  {
    nombre: "Alerta",
    aptitudImg: alertaImg,
    tipo: "Habilidad",
    descripcion: "Esta habilidad marca el estado de atención y vigilancia del personaje a su entorno, permitiéndole notar presencias ocultas, trampas, y detalles importantes en el escenario. La habilidad alerta le permitirá al personaje avistar a distancia, así como también expandir su onda de Kido para percibir auras de ki.",
    sistema: "Un personaje contará con un nivel de alerta base el cual estará constituido de la suma de sus Sen+ Alerta, pudiendo notar todo elemento o presencia oculta en la escena que presente una ocultación por debajo de dicho valor base. El personaje también podrá elevar su alerta esforzando sus sentidos (tirada Sen+ alerta), de esta manera mantendrá dicho valor de máxima alerta durante toda la escena.",
    acciones: [
      {
        nombre: "Investigación",
        descripcion: "Un personaje que deseara recabar pistas de un escenario podrá realizar una tirada de investigación, al hacerlo tras determinado tiempo de búsqueda y bajo una dificultad estipulada por el narrador, podrá conseguir datos que podrían ser de valor para su interés y su trama."
      },
      {
        nombre: "Rastreo",
        descripcion: "Un personaje podrá realizar un rastreo para seguir o interceptar a un objetivo, deberá realizar una tirada de Sen+ Alerta, la dificultad será de 40 +Sigilo del objetivo. No será posible rastrear un objetivo que vuele o que haya utilizado medios fluviales para moverse.",
        dificultad: "40 + Sigilo del objetivo"
      },
      {
        nombre: "Cazar",
        descripcion: "Un personaje podrá realizar una tirada de Des+ Alerta cacería para hacerse de comida, la dificultad será de 40 o superior. Teniendo éxito dará con una presa para alimentarse.",
        dificultad: "40 o superior"
      }
    ],
    maestria: {
      nombre: "Reflejos extraordinarios",
      requisito: 60,
      descripcion: "Un personaje al alcanzar los 60 p en esta habilidad adquirirá la maestría de “Reflejos extraordinarios”, aumentando sorprendentemente su nivel de iniciativa. El personaje en toda tirada de iniciativa recibirá +2d10 de esfuerzo a sentidos."
    }
  },
  {
    nombre: "Mentir",
    aptitudImg: mentirImg,
    tipo: "Habilidad",
    descripcion: "Esta habilidad practicada por estafadores, maestros de las sombras y criminales de la yakuza marcará la capacidad de engaño que posea un personaje, ya sea inventando, tergiversando u omitiendo la verdad en sus interacciones con otros.",
    sistema: "Tras haber planteado un discurso que contenga algún tipo de contenido engañoso el personaje deberá realizar una tirada enfrentada de mentir, Sab+ Mentir. Para lograr engañar con éxito a su o sus víctimas deberá superar una dificultad compuesta del valor de Sab + Mentir de los mismos, si tiene éxito su mentira tendrá que ser considerada como un dato creíble por las víctimas, no siendo así aquel o aquellos que lo escuchen serán consientes que su discurso es un engaño.",
    acciones: [
      {
        nombre: "Acción de seducción",
        descripcion: "Un personaje con esta acción de engaño podrá seducir a otro personaje flirteando con la intención de obtener informaciones o mayor predisposición a algún favor. El personaje seductor realizará una tirada de Sab+ Mentir contra una tirada de Presencia de la víctima. En el caso de tener éxito el personaje afectado deberá estar predispuesto ante la presencia del seductor."
      }
    ],
    maestria: {
      nombre: "Rumores",
      requisito: 60,
      descripcion: "Al alcanzar 60 p en esta aptitud un personaje se volverá un experto en el arte del engaño, siendo así este podrá crear rumores tan elocuentes que se esparcirán de un poblado a otro, creando posibles situaciones beneficiosas. El narrador a su criterio deberá dar las consecuencias de dichos rumores."
    }
  },
  {
    nombre: "Artes marciales",
    aptitudImg: artesMarcialesImg,
    tipo: "Habilidad",
    descripcion: "Esta aptitud marcará la habilidad de combate de artes marciales que posea un personaje, medirá sus niveles de ataques y defensas en las escenas de lucha.",
    sistema: "Esta habilidad se aplicará para medir la precisión de ataques y defensas de un personaje (sin armamentos). Generalmente la precisión se medirá con una tirada de Des+ Artes marciales, mientras que las defensas de esquiva se medirán con Agi+ Artes marciales, desvíos Des+ Artes marciales y bloqueos será con Fza+ Artes marciales. Su valor base de habilidad de artes marciales también marcará la dificultad que un oponente tendrá para acertar un ataque con éxito, a esto se le llama defensa básica. En el capítulo de combate se detallarán todas las reglas de combate relacionadas.",
    maestria: {
      nombre: "Maniobra avanzada",
      requisito: 60,
      descripcion: "Al alcanzar 60 p en artes marciales un personaje podrá adquirir una maniobra avanzada, con la cual mejorará sorprendentemente su estilo de lucha, además consecutivamente podrá asimilar una maniobra adicional cada 40 puntos."
    }
  },
  {
    nombre: "Manejo de arma",
    aptitudImg: manejoArmaImg,
    tipo: "Habilidad",
    descripcion: "Esta aptitud marcará la habilidad de combate que posea un personaje con un arma específica, ya sea una katana, lanza o el manejo de arco, midiendo sus niveles de ataques y defensas en las escenas de lucha.",
    sistema: "Se deberá detallar el arma específica (pudiendo ser que un personaje tuviera varias habilidades de manejo de armamento diferentes, cada una con su propio puntaje asignado), esta habilidad se aplicará para medir la precisión de ataques y defensas con dicho armamento. Generalmente la precisión se medirá con una tirada de Des+ Manejo de arma, mientras que las defensas de esquiva se medirán con Agi+ Manejo de arma, desvíos Des+ Manejo de arma y bloqueos será con Fza+ Manejo de arma. Su valor base de habilidad de manejo de arma también marcará la dificultad que un oponente tendrá para acertar un ataque con éxito, a esto se lo llama defensa básica. En el capítulo de combate se detallarán todas las reglas de combate relacionadas. Además de esto cada armamento tendrá sus reglas específicas (ver capitulo Armamentos).",
    maestria: {
      nombre: "Maniobra avanzada",
      requisito: 60,
      descripcion: "Al alcanzar 60 p en manejo de armamento un personaje podrá adquirir una “Maniobra avanzada”, con la cual mejorará sorprendentemente su estilo de lucha, además consecutivamente podrá asimilar una maniobra adicional cada 40 puntos."
    }
  },
  {
    nombre: "Atletismo",
    aptitudImg: atletismoImg,
    tipo: "Habilidad",
    descripcion: "Esta habilidad marcará el nivel atlético de un personaje, con el cual realizara proezas de fuerza, salto, nado, trepar y carrera. Un personaje que desarrolle esta habilidad será capaz de saltar de techo en techo o de árbol en árbol, así como también podría abrir una enorme puerta de piedra de un peso descomunal.",
    sistema: "Las acciones de proezas físicas se resuelven combinando una característica con la habilidad de Atletismo, según el tipo de acción. En el caso de trepar o nadar serán de Destreza + Atletismo, en el caso de cargar peso o intentar abrir una antigua y pesada puerta de piedra será de Fuerza + Atletismo. Tratándose de salto y caídas podrá aplicarse Agilidad o Fuerza + Atletismo.",
    acciones: [
      {
        nombre: "Esquiva",
        descripcion: "Un personaje que tenga atletismo podrá realizar una maniobra de esquiva a la hora de evadir ataques contra el. El personaje presentara una defensa rápida de esquiva que se resolverá con una tirada de Agi + atletismo, siendo que iguale o supere el nivel de presicion de dichos ataques, evadirá exitosamente sin resolución de daño. El atletismo también podrá utilizarse como la defensa básica del personaje."
      },
      {
        nombre: "Proezas de salto",
        descripcion: "Para realizar saltos que permitan superar grandes trayectorias, ya sea en sentido vertical, horizontal o diagonal, el personaje deberá efectuar una tirada de Agilidad/ Fuerza + Atletismo. La dificultad será 20 más 20 por cada tramo de 5 metros que se desee superar. De esta manera, alcanzar hasta 5 metros tendrá una dificultad total de 40; hasta 10 metros, 60; hasta 15 metros, 80; y hasta 20 metros, 100, y así sucesivamente, aumentando siempre en 20 puntos por cada 5 metros adicionales. Cuando una maniobra implique un salto en diagonal, se tomará la mayor distancia entre el desplazamiento horizontal y el vertical para determinar la dificultad de la proeza. Una vez definida dicha distancia, la dificultad se calculará normalmente. Por ejemplo, si el objetivo se encuentra a 5 metros hacia adelante y 10 metros de altura, se tomará como referencia la distancia de 10 metros, resultando en una dificultad de 60. En cambio, si el objetivo está a 15 metros de distancia y 10 metros de altura, se tomará el valor de 15 metros, dando como resultado una dificultad de 80."
      },
      {
        nombre: "Caídas de altura",
        descripcion: "Un personaje que caiga de gran altura podrá realizar una tirada de Agi/Fuerza +Atletismo para caer exitosamente, la dificultad sera de 20 + 20 por cada 5 metros de caída, teniendo éxito el daño de la caída no se resolverá. En el caso de fallar resolverá normalmente los daños (el daño será el triple de la distancia de metros de caída. Ejemplo: un personaje que cayera de 20 metros de altura recibirá 60 daños normales)."
      }
    ],
    maestria: {
      nombre: "Dote físico",
      requisito: 60,
      descripcion: "Al alcanzar 60 puntos en esta habilidad un personaje adquirirá la maestría “Dote físico”. El jugador podrá elegir una de sus cuatro características físicas (fuerza, agilidad, destreza, fortaleza), en dicha rama obtendrá un mejoramiento físico permanente, recibiendo 1d10 adicional de esfuerzo."
    }
  },
  {
    nombre: "Forja",
    aptitudImg: forjaImg,
    tipo: "Habilidad",
    descripcion: "Un personaje con la habilidad de forja podrá crear diferentes armamentos y armaduras, desarrollándose como un herrero que podrá ser reconocido por sus excelentes manufacturas.",
    sistema: "Un personaje con la habilidad de forja, con los materiales y herramientas necesarias podrá crear diversos armamentos, para esto el personaje podrá contar con la ventaja “Equipo de forja” (1p), la cual le brindará dichas herramientas y materiales. El proceso de creación de una manufactura demorará un tiempo determinado por el narrador, variando según el nivel de forja del herrero. El personaje deberá realizar una tirada extendida (3 tiradas consecutivas) de Fza + Forja, cada una de las tiradas deberá superar la dificultad de creación, dicha dificultad estará detallada en la tabla, en el caso de que una de las tres tiradas fallara la manufactura quedará obsoleta y los materiales se perderán. Teniendo éxito en el proceso de tiradas de creación se conseguirá el armamento deseado.",
    reglas: [
      "A la hora de la creación de una manufactura si las tres tiradas realizadas superan el nivel de dificultad ampliamente dicho armamento recibirá una sobre resistencia. Obteniendo un resultado de 20 puntos superior a la dificultad de creación del armamento, se obtendrá un bono de resistencia de +10 puntos adicionales, y así consecutivamente.",
      "Ver capítulo “Forja de armamentos”."
    ],
    acciones: [
      {
        nombre: "Reparar un armamento",
        descripcion: "La dificultad de reparar un armamento o armadura, volviéndolo a un estado óptimo de durabilidad será de 60.",
        dificultad: "60"
      }
    ],
    maestria: {
      nombre: "Armamento extraordinario",
      requisito: 60,
      descripcion: "Un personaje que alcance 60 puntos en esta habilidad se convertirá en un maestro herrero ganando la maestría “armamento extraordinario” siendo así este podrá crear armamentos extraordinarios, potenciará el daño de filo de sus armas y la absorción de escudos y armaduras. En la creación de una manufactura, si el resultado de las tiradas (tirada extendida, tres tiradas) superará el valor de 120, siendo un arma se adicionará 1d10 al daño, siendo un escudo o armadura se adicionará +10 a la absorción. Esta bonificación se otorgará nuevamente cada 40 puntos adicionales. Cada nivel de armamento extraordinario otorgará un punto más de durabilidad."
    }
  },
  {
    nombre: "Sigilo",
    aptitudImg: sigiloImg,
    tipo: "Habilidad",
    descripcion: "Esta habilidad marcará el nivel de sigilo de un personaje para realizar todo tipo de acciones en las cuales deseara pasar desapercibido, ya sea ocultarse en la niebla, acechar desde un tejado, realizar una acción de robo o atacar en sigilo. Un personaje que desarrolle esta habilidad se convertirá en un hábil maestro del estilo furtivo.",
    sistema: "Un personaje que deseara esconderse deberá hacerlo cuando nadie ponga atención en él o con una justificación de ocultación, este podrá esconderse en los altos pastizales, agazapado en una vigueta en un techo, o entre una multitud de transeúntes en una feria, ganando así ocultación. Una vez que un personaje logre ocultación podrá realizar una tirada de Agi + sigilo, solo aquellos que logren alcanzar con su nivel de Sen + alerta (alerta básica, sin tirada posible a menos que esté justificado elevar su alerta) podrán darse cuenta de su presencia. En este estado de sigilo el personaje podrá moverse para acechar a un objetivo. Si hiciera una interacción verbal con el objetivo, este podría elevar su alerta (tirada de Sen+ alerta), si tuviera éxito lo notara, perdiendo su ocultación el acechador.",
    acciones: [
      {
        nombre: "Ataque en sigilo",
        descripcion: "Un personaje al encontrarse oculto podrá lanzar un ataque en sigilo sobre un blanco, el cual deberá levantar su guardia rápidamente o recibir el letal impacto. El personaje furtivo realizará una tirada enfrentada de iniciativa (Agi +Sen) contra el objetivo, si el atacante ganara, el objetivo no podrá exponer ninguna acción normal, ni siquiera contará con su defensa básica (el ataque se resolverá contra defensa 0). Ver capítulo “Sistema de combate”."
      },
      {
        nombre: "Robo",
        descripcion: "Un personaje con esta acción tras acercarse a una víctima, podrá realizar una tirada de Agi+ sigilo para robar al objetivo. La dificultad será de Sen+ alerta del objetivo (alerta básica, sin tirada posible a menos que esté justificado elevar su alerta), teniendo éxito podrá robar los diferentes objetos que el objetivo posea (elementos no equipados, ej: no podrá robar una parte de una armadura, como así tampoco una espada empuñada)."
      }
    ],
    maestria: {
      nombre: "Guía de sombras",
      requisito: 60,
      descripcion: "Un personaje que alcance 60 p en la habilidad de Sigilo obtiene esta maestría, la cual representa un dominio avanzado del desplazamiento furtivo y la conducción silenciosa de otros. El Guía de sombras es capaz de dar cobertura de sigilo a otros personajes, permitiendo que, mientras sigan estrictamente sus instrucciones, permanezcan ocultos bajo su dirección. Los personajes guiados no utilizan su propio nivel de Sigilo, sino que se benefician del nivel de sigilo del personaje guía.",
      reglas: [
        "Los personajes bajo esta cobertura deberán acatar las indicaciones del Guía de sombras y no realizar acciones independiente. En caso de que alguno de ellos desobedezca, actúe por cuenta propia o rompa el sigilo, la cobertura se perderá para todos, quedando tanto los personajes guiados como el Guía de sombras al descubierto.",
        "A efectos de sistema, todos los personajes bajo la guía cuentan con la cobertura de sigilo en el mismo valor que el personaje Guía de sombras."
      ]
    }
  }
];


const habilidadesEspecializadas = [
  {
    nombre: "Resistencia especial",
    dominio: "Guerrero de las Artes Marciales",
    descripcion:
      "La resistencia especial es una aptitud especializada del dominio de guerrero de las artes marciales, contando con la misma un luchador se volverá sumamente resistente a determinadas fuentes de daño tales como daño eléctrico, fuego, frío, corte o veneno.",
    sistema:
      "El valor que un personaje posea en resistencia especial a esa determinada fuente, se sumará a su absorción a la hora de ser dañado por ese elemento. En la creación de un personaje Guerrero de las Artes Marciales, podrá escogerse una única resistencia especial hacia un elemento específico. Sin embargo, posteriormente podrá incrementarse y desarrollarse nuevas resistencias especiales, ya que el personaje ha sido entrenado para fortalecer su cuerpo mediante esta aptitud especializada. No podrán adquirirse resistencias especiales sin que el personaje posea al menos una inicialmente.",
  },
  {
    nombre: "Conocimiento de hechicería",
    dominio: "Hechicería",
    descripcion:
      "Este conocimiento especializado pertenece al dominio de la hechicería, el mismo medirá cuánto conoce un personaje del funcionamiento de la magia que encierran las fórmulas antiguas, sellos, conjuros y la creación de reliquias. Además de esto el personaje podrá conocer sobre la historia, jerarquía, tradiciones e influencia de las facciones arcanas, tales como academias, torres y las milenarias fortalezas que aún en la actualidad se mantienen en pie.",
    sistema:
      "Un personaje tras realizar una tirada de Sab + Con. de hechicería podrá obtener informaciones sobre el trasfondo de la hechicería, saber sobre academias de magia, torres y fortalezas legendarias, como así también de su jerarquía, tradiciones e influencias en los reinos.\n\nUn hechicero para aprender un nuevo hechizo deberá realizar una acción de estudio de hechizo, el tiempo que esto demore será dependiendo de su sabiduría y el nivel del manuscrito mágico.\n\nAl transcurrir dicho tiempo dentro de juego el jugador podrá realizar una tirada de Sab + Con. de hechicería, la dificultad dependerá del nivel de manuscrito del hechizo (20 + 20 por nivel de hechizo). Si logra superar dicha acción de interpretación de lo estudiado obtendrá un puntaje de incremento de 1p por nivel de hechizo a dicho conocimiento en cuestión, además de esto la fórmula mágica de dicho hechizo se considerará asimilada, pudiendo intentar controlarlo para obtener una nueva magia (ver capítulo Fuerzas mágicas).",
    categoriaSabiduria: [
      {
        rango: "Sab 1% a 9%",
        categoria: 0,
        tiempo: "Diez días por nivel del manuscrito del hechizo.",
      },
      {
        rango: "Sab 10% a 19%",
        categoria: 1,
        tiempo: "Cuatro días por nivel del manuscrito del hechizo.",
      },
      {
        rango: "Sab 20% a 29%",
        categoria: 2,
        tiempo: "Dos días por nivel del manuscrito del hechizo.",
      },
      {
        rango: "Sab 30% a 39%",
        categoria: 3,
        tiempo: "Un día por nivel del manuscrito del hechizo.",
      },
      {
        rango: "Sab 40% a 49%",
        categoria: 4,
        tiempo: "Doce horas por nivel del manuscrito del hechizo.",
      },
      {
        rango: "Sab 50% a 59%",
        categoria: 5,
        tiempo: "Una hora por nivel del manuscrito del hechizo.",
      },
    ],
    acciones: [
      {
        nombre: "Reconocer efectos de hechizos",
        descripcion:
          "Un personaje bajo este conocimiento especializado podría conocer de los hechizos de los diferentes Ryus o estilos mágicos (a pesar de no haberlos adquirido). Para esto deberá realizar una tirada dificultad 20 por nivel del hechizo a reconocer, tener éxito en dicha acción le permitirá al personaje conocer sobre la existencia de dicho hechizo.",
      },
    ],
  },
  {
    nombre: "Trato Bakemono",
    dominio: "Criador Bakemono",
    descripcion:
      "Esta habilidad especializada perteneciente al dominio de criador bakemono, marcará su nivel de capacidad para interaccionar con dichas bestias salvajes. Un personaje al desarrollarla podrá comprender el instinto de una bestia logrando así ser considerado parte de su manada o inclusive su líder o amo.",
    sistema:
      "Un personaje utilizando esta habilidad podrá interaccionar con todo tipo de bestias Bakemono, logrando así comprenderlas y hasta lograr ser aceptado por las mismas. Para interacción con una bestia se deberá realizar una tirada enfrentada de Pre + Trato Bakemono contra una tirada de Pre + Instinto de la bestia. Si el personaje tiene éxito la bestia se dispondrá a interaccionar, pero su predisposición estará regida por el trasfondo y como actúe el criador. Si este pretendiera que dicha bestia se una como un compañero deberá realizar una serie de acciones que convenzan al Bakemono, forjando así un vínculo de alianza. En el caso de bestias Kaiju, estas solo interaccionan con criadores de naturaleza oscura y caótica, solo siguiendo a quienes puedan alimentar su perverso instinto maligno.",
    reglas: [
      "Nota para el narrador: las bestias Bakemono tienen sus propios comportamientos, siempre deberás tener en cuenta esto a la hora de que un criador de bestias desee convencer a una bestia de colaborarle o acompañarlo.",
    ],
    acciones: [
      {
        nombre: "Entrenamiento de bestias",
        descripcion:
          "Un criador de bestias podrá junto a su bakemono entrenarlo en diversas tareas, pudiendo hacerlo para la exploración, la guardia y vigilancia, la cacería, aumentar sus capacidades físicas o el combate. Tras un determinado tiempo narrativo estipulado por el narrador el cual dependerá del tipo entrenamiento asignado para la bestia, el personaje realizará una tirada de Sab + Trato Bakemono, cada 20 p del resultado se asignará una tirada de esfuerzo para el entrenamiento de su bestia.\n\nEjemplo: Un entrenador Bakemono el cual entrena a su girote, para la exploración del bosque, realiza una tirada de Sab + trato bakemono alcanzando un puntaje de 45, por lo cual su girote podrá realizar dos tiradas de Sen + Alerta. Esta acción de entrenamiento se podrá realizar una única vez por sesión.",
      },
    ],
  },
  {
    nombre: "Meditación vital",
    dominio: "Antiguo dominio de armas",
    descripcion:
      "Esta aptitud es la habilidad especializada perteneciente al antiguo dominio de armas, con la misma un personaje al adoptar una postura de concentración junto a su armamento, logrará utilizar su aura de ki para recuperar energías o recuperarse de las lesiones.",
    sistema:
      "El personaje deberá permanecer en una postura junto a su armamento durante un lapso de una hora, tras esto este podrá realizar una tirada de For + Meditación vital, recuperando 2p de ki cada 20 puntos de la tirada, o también podrá restaurar su salud, recuperando 1d20 PV cada 20 puntos de dicha tirada (considerándose estabilizado).",
  },
  {
    nombre: "Manejo de sombras",
    dominio: "Maestro de las sombras",
    descripcion:
      "Esta aptitud es la habilidad especializada del dominio de maestro de las sombras, un sigilo experto que consiste en accionar de manera ágil y furtiva burlando la capacidad de alerta del oponente, ya sea para el ataque, para esconderse o para robar. Además de esto esta habilidad entrena a su practicante para poder percibir todo elemento oculto en el entorno, funcionando como una especie de alerta sobre aquello que intenta pasar desapercibido.",
    sistema:
      "El manejo de sombras funcionará de la misma manera que lo hace el sigilo, pero además de esto el personaje podrá utilizarlo para percibir todo elemento oculto en la escena, bajo la tirada de Sen + Manejo de sombras.",
    acciones: [
      {
        nombre: "Ataque sorpresa",
        descripcion:
          "Un ataque sorpresa es una maniobra de ataque bajo el efecto de invisibilidad de la técnica Desvanecimiento sombrío. En esta modalidad de ataque el objetivo no tendrá oportunidad de reacción, no contando con la posibilidad de una tirada de iniciativa enfrentada. La precisión de este tipo de ataque se resolverá sin defensa posible del oponente, el atacante aparecerá disipándose su invisibilidad tras el impacto. Ver capítulo sistema de combate.",
      },
      {
        nombre: "Susurro fantasmal",
        descripcion:
          "Un maestro de las sombras podrá hacer que su voz sea escuchada solo por quienes él elija, emitiendo susurros que los demás no podrán percibir, incluso si hay más personas presentes en la escena. Podrá estar hablando con alguien y, al mismo tiempo, enviar un mensaje en un susurro fantasmal que solo un objetivo específico pueda escuchar. La dificultad para realizar esta acción será de una tirada de Sentidos + Manejo de Sombras con una dificultad de 40.",
      },
    ],
  },
  {
    nombre: "Meditación espiritual",
    dominio: "Maestro espiritual",
    descripcion:
      "Esta habilidad especializada practicada por maestros espirituales, dota a los mismos de una poderosa concentración interior, una habilidad que enseña a su usuario a encontrarse con sus propias fuerzas espirituales, manifestándose así un estado de total templanza en su mente.",
    sistema:
      "Un personaje con esta habilidad especializada podrá sumergirse a un estado de concentración espiritual para lograr recuperar su Ken, el personaje tras una hora de meditación deberá realizar una tirada de Sentidos + Med. Espiritual recuperando 1d10 puntos de Ken cada 20 puntos de su tirada, esta acción podrá realizarse una única vez por sesión. Además un personaje que cuente con esta aptitud podrá adicionar dicho valor a sus tiradas de autocontrol y coraje.",
  },
];






  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#1B2A40]">
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-[900px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(35,104,159,0.08),transparent_65%)]" />
      <div className="pointer-events-none absolute left-[-180px] top-[1200px] h-[500px] w-[500px] rounded-full bg-[#32BCE0]/[0.035] blur-[100px]" />
      <div className="pointer-events-none absolute right-[-180px] top-[2200px] h-[500px] w-[500px] rounded-full bg-[#9B62E8]/[0.04] blur-[100px]" />
<Hero
  image={capacidadesImage}
  imagePosition="center 30%"
  title="Capacidades y entrenamiento"
  subtitle="El poder se conquista con esfuerzo y disciplina"
  description="Entrená, superá tus límites y forjá tu propio potencial. Perfeccioná tus atributos y aptitudes mediante la constancia, la dedicación y el esfuerzo."
/>
      <PageContainer>
        <div className="relative mx-3 mb-12 mt-5 flex flex-col gap-7 sm:mx-5 md:mx-10 lg:mx-20">

    
      
      
{/* INTRODUCCIÓN */}
<Section title="Capacidades y entrenamiento" variant="default" textSize="sm" className="bg-transparent text-[#1B2A40]">
  <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
    <article className="relative isolate overflow-hidden rounded-[23px] border border-[#0066FF] bg-gradient-to-br from-[#02040D] via-[#05091A] to-[#10051F] p-5 shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
      <div className="absolute -right-8 -top-12 -z-10 text-[150px] font-black text-[#00FFFF]/[0.28]">気</div>
      <div className="absolute bottom-0 left-8 right-8 h-[3px] bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent shadow-[0_0_12px_#00FFFF]" />
      <div className="absolute -bottom-20 -left-10 -z-10 h-40 w-40 rounded-full bg-[#0066FF]/30 blur-3xl" />
      <div className="relative">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-2xl text-[#FFFF00]">気</span>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-[#FFFF00]">{introduccion[0].titulo}</h3>
        </div>
        <p className="text-[11px] leading-[1.9] text-[#FFFFFF]">{introduccion[0].texto}</p>
      </div>
    </article>

    <div className="flex flex-col gap-3">
      <article className="relative isolate overflow-hidden rounded-[19px] border border-[#00FFFF] bg-gradient-to-br from-[#020D14] to-[#030713] p-4 shadow-[0_8px_20px_rgba(0,0,0,0.65)]">
        <div className="absolute -right-5 -top-7 -z-10 text-7xl font-black text-[#00FFFF]/[0.25]">力</div>
        <div className="mb-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00FFFF] shadow-[0_0_12px_#00FFFF]" />
          <h3 className="text-[10px] font-black uppercase tracking-wider text-[#00FFFF]">{introduccion[1].titulo}</h3>
        </div>
        <p className="text-[11px] leading-[1.85] text-white">{introduccion[1].texto}</p>
      </article>
      <article className="relative isolate overflow-hidden rounded-[19px] border border-[#D000FF] bg-gradient-to-br from-[#100318] to-[#08040F] p-4 shadow-[0_8px_20px_rgba(0,0,0,0.65)]">
        <div className="absolute -right-5 -top-7 -z-10 text-7xl font-black text-[#FF00FF]/[0.28]">術</div>
        <div className="mb-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FF00FF] shadow-[0_0_12px_#FF00FF]" />
          <h3 className="text-[10px] font-black uppercase tracking-wider text-[#FF55FF]">{introduccion[2].titulo}</h3>
        </div>
        <p className="text-[11px] leading-[1.85] text-white">{introduccion[2].texto}</p>
      </article>
    </div>
  </div>
</Section>

{/* CARACTERÍSTICAS */}
<Section title="Características principales" variant="default" textSize="sm" className="bg-transparent text-[#1B2A40]">
  <div className="mb-5 flex flex-wrap gap-2">
    {caracteristicas.map((item) => (
      <button
        key={item.nombre}
        type="button"
        onClick={() => irASeccion(item.nombre.toLowerCase())}
        className="group flex items-center gap-2 rounded-xl border border-[#0066FF] bg-[#030615] px-3 py-2 shadow-[0_4px_10px_rgba(0,0,0,0.5)] transition-all hover:-translate-y-0.5 hover:border-[var(--tono)] hover:bg-[#0A1530] hover:shadow-[0_5px_15px_rgba(0,102,255,0.3)]"
        style={{ "--tono": item.color }}
      >
        <span style={{ color: item.color }} className="text-lg">{item.simbolo}</span>
        <span className="text-[9px] font-bold uppercase tracking-wide text-white">{item.nombre}</span>
      </button>
    ))}
  </div>

  <div className="mb-6">
    <Encabezado detalle="Fuerza · Resistencia · Movimiento">Características físicas</Encabezado>
    <div className="grid gap-3 md:grid-cols-2">
      {fisicas.map((item) => <CaracteristicaCard key={item.nombre} item={item} />)}
    </div>
  </div>

  <div>
    <Encabezado detalle="Percepción · Conocimiento · Ki">Características mentales</Encabezado>
    <div className="grid gap-3 md:grid-cols-2">
      {mentales.map((item) => <CaracteristicaCard key={item.nombre} item={item} />)}
    </div>
  </div>
</Section>


{/* NIVELES */}
<Section title="Niveles de capacidad" variant="default" textSize="sm" className="bg-transparent text-[#1B2A40]">
  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#26334D] pb-3">
    <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#00BFFF]">Escala de evolución del personaje</span>
    <span className="text-[9px] text-[#8191AD]">Puntos de característica / Dados de esfuerzo</span>
  </div>

  <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
    {niveles.map((nivel, index) => {
      const tonos = [
        "#AAB8D0",
        "#00D9FF",
        "#00E676",
        "#D4B85C",
        "#FF7900",
        "#D000FF",
        "#FF1744"
      ];

      const fondos = [
        "from-[#080B13] via-[#040710] to-[#010309]",
        "from-[#03131D] via-[#020B13] to-[#01040A]",
        "from-[#03190F] via-[#020D09] to-[#010503]",
        "from-[#191405] via-[#0D0A03] to-[#050301]",
        "from-[#1D0D03] via-[#100601] to-[#050200]",
        "from-[#18051F] via-[#0D0313] to-[#040108]",
        "from-[#1C030B] via-[#100207] to-[#050104]"
      ];

      const bordes = [
        "border-[#39465D]",
        "border-[#006D89]",
        "border-[#087A43]",
        "border-[#80651E]",
        "border-[#963E0A]",
        "border-[#79208D]",
        "border-[#94152D]"
      ];

      return (
        <div
          key={nivel.nombre}
          className={`group relative isolate overflow-hidden rounded-[16px] border ${bordes[index]} bg-gradient-to-b ${fondos[index]} px-2 py-3 text-center shadow-[0_8px_20px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-1 hover:brightness-125`}
        >
          <div
            className="absolute -right-5 -top-7 -z-10 h-16 w-16 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-70"
            style={{ backgroundColor: tonos[index], opacity: 0.16 + index * 0.035 }}
          />

          <span
            className="mb-1 block text-[8px] font-bold uppercase tracking-wider"
            style={{ color: tonos[index] }}
          >
            {nivel.rango}
          </span>

          <span className="block text-[10px] font-black uppercase leading-tight text-white">
            {nivel.nombre.replace("Nivel ", "")}
          </span>

          <span
            className="mt-2 block text-lg font-black"
            style={{
              color: tonos[index],
              textShadow: `0 0 ${8 + index * 2}px ${tonos[index]}`
            }}
          >
            {nivel.dados}
          </span>

          <span className="block text-[7px] uppercase tracking-widest text-[#AAB3C5]">
            Dados
          </span>

          <div
            className="absolute bottom-0 left-3 right-3 h-[3px] rounded-full"
            style={{
              backgroundColor: tonos[index],
              boxShadow: `0 0 ${8 + index * 2}px ${tonos[index]}`
            }}
          />
        </div>
      );
    })}
  </div>

  <div className="flex flex-col gap-2">
    {niveles.map((nivel, index) => (
      <NivelCard key={nivel.nombre} nivel={nivel} index={index} />
    ))}
  </div>
</Section>


{/* RESOLUCIÓN DE ACCIONES */}
<Section title="Resolución y esfuerzo" variant="default" textSize="sm" className="bg-transparent text-[#1B2A40]">
  <div className="grid gap-3">
    {reglas.map((regla, index) => {
      const tonos = ["#FF1744", "#00FFFF", "#D000FF"];
      return (
        <article key={regla.titulo} className="group relative isolate overflow-hidden rounded-[19px] border border-[#173B70] bg-gradient-to-br from-[#070B19] to-[#02040C] shadow-[0_7px_18px_rgba(0,0,0,0.65)] transition-all hover:border-[#00FFFF] hover:shadow-[0_10px_22px_rgba(0,102,255,0.25)]">
          <div className="absolute -right-5 -top-8 -z-10 h-24 w-24 rounded-full opacity-[0.2] blur-2xl" style={{ backgroundColor: tonos[index] }} />
          <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.025] px-4 py-3">
            <span className="h-6 w-1 rounded-full shadow-[0_0_12px_currentColor]" style={{ backgroundColor: tonos[index], color: tonos[index] }} />
            <h3 className="text-[10px] font-black uppercase tracking-wider" style={{ color: tonos[index] }}>{regla.titulo}</h3>
          </div>
          <p className="px-4 py-3 text-[11px] leading-[1.85] text-white">{regla.texto}</p>
        </article>
      );
    })}
  </div>
</Section>

{/* INCREMENTOS */}
<Section title="Incrementos de características" variant="default" textSize="sm" className="bg-transparent text-[#1B2A40]">
  <div className="relative isolate overflow-hidden rounded-[23px] border border-[#0066FF] bg-gradient-to-br from-[#02040D] via-[#05091A] to-[#10051F] shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
    <div className="absolute -right-8 -top-12 -z-10 text-[130px] text-[#00FFFF]/[0.25]">✦</div>
    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent shadow-[0_0_12px_#00FFFF]" />
    <div className="flex items-center justify-between border-b border-[#0066FF]/50 px-4 py-3">
      <span className="text-[10px] font-black uppercase tracking-wider text-[#BFA34A]">Éxitos necesarios para incrementar 1 punto</span>
      <span className="text-xl text-[#BFA34A]">✦</span>
    </div>
    <div className="divide-y divide-[#0066FF]/30">
      {incrementos.map((texto, index) => (
        <div key={texto} className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-white/[0.04]">
          <span className="mt-1 h-2 w-2 shrink-0 rotate-45 rounded-[2px]" style={{ backgroundColor: index === 5 ? "#FF00FF" : "#00FFFF", boxShadow: `0 0 12px ${index === 5 ? "#FF00FF" : "#00FFFF"}` }} />
          <p className="text-[11px] leading-[1.8] text-white">{texto}</p>
        </div>
      ))}
    </div>
  </div>
</Section>

{/* CREACIÓN */}
<Section title="Creación de personaje" variant="default" textSize="sm" className="bg-transparent text-[#1B2A40]">
  <article className="relative isolate grid overflow-hidden rounded-[23px] border border-[#0066FF] bg-gradient-to-br from-[#02040D] via-[#05091A] to-[#10051F] shadow-[0_12px_28px_rgba(0,0,0,0.65)] md:grid-cols-[175px_1fr]">
    <div className="absolute -right-6 -top-12 -z-10 text-[150px] text-[#BFA34A]/[0.2]">創</div>
    <div className="flex items-center gap-3 border-b border-white/10 bg-black/30 px-4 py-4 md:flex-col md:items-start md:justify-center md:border-b-0 md:border-r">
      <span className="text-4xl text-[#BFA34A]">創</span>
      <span className="text-[9px] font-black uppercase tracking-widest text-[#BFA34A]">Distribución inicial</span>
    </div>
    <div className="relative p-4">
      <h3 className="mb-2 text-[10px] font-black uppercase tracking-wider text-[#BFA34A]">{creacion.titulo}</h3>
      <p className="text-[11px] leading-[1.85] text-white">{creacion.texto}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="relative overflow-hidden rounded-[15px] border border-[#BFA34A] bg-gradient-to-br from-[#171200] to-[#090700] px-3 py-3 shadow-[inset_0_0_20px_rgba(191,163,74,0.10)]">
          <span className="block text-2xl font-black text-[#BFA34A]">100</span>
          <span className="text-[8px] font-bold uppercase tracking-wider text-white">Características principales</span>
        </div>
        <div className="relative overflow-hidden rounded-[15px] border border-[#00FFFF] bg-gradient-to-br from-[#03131A] to-[#020810] px-3 py-3 shadow-[inset_0_0_20px_rgba(0,255,255,0.10)]">
          <span className="block text-2xl font-black text-[#00FFFF]">120</span>
          <span className="text-[8px] font-bold uppercase tracking-wider text-white">Características secundarias</span>
        </div>
      </div>
    </div>
  </article>
</Section>


{/* CONSIDERACIONES */}
<Section title="Consideraciones especiales" variant="default" textSize="sm" className="bg-transparent text-[#1B2A40]">
  <div className="grid gap-3 md:grid-cols-2">
    {notas.map((nota, index) => (
      <article
        key={nota.titulo}
        className={`relative isolate overflow-hidden rounded-[19px] border p-4 shadow-[0_8px_20px_rgba(0,0,0,0.65)] ${
          index === 0
            ? "border-[#00FFFF] bg-gradient-to-br from-[#020D14] to-[#030713]"
            : "border-[#D000FF] bg-gradient-to-br from-[#100318] to-[#08040F]"
        }`}
      >
        <div className={`absolute -right-5 -top-7 -z-10 h-24 w-24 rounded-full opacity-25 blur-2xl ${index === 0 ? "bg-[#00FFFF]" : "bg-[#FF00FF]"}`} />
        <div className="mb-2 flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full shadow-[0_0_12px_currentColor] ${index === 0 ? "bg-[#00FFFF] text-[#00FFFF]" : "bg-[#FF00FF] text-[#FF00FF]"}`} />
          <h3 className={`text-[10px] font-black uppercase tracking-wider ${index === 0 ? "text-[#00FFFF]" : "text-[#FF55FF]"}`}>{nota.titulo}</h3>
        </div>
        <p className="text-[11px] leading-[1.85] text-white">{nota.texto}</p>
      </article>
    ))}
  </div>
</Section>


{/* APTITUDES */}
<section id="aptitudes" className="relative mb-16">

  {/* INTRODUCCIÓN */}
  <div className="relative mb-10 overflow-hidden rounded-xl border border-[#39334b] bg-[#11111b] shadow-[0_12px_35px_rgba(0,0,0,0.25)]">

    <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-700/[0.10] blur-[80px]" />
    <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#8065a5]/60 to-transparent" />

    <div className="relative p-5 sm:p-7">

      <div className="flex items-center gap-2">
        <span className="h-px w-7 bg-[#b99a60]" />
        <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#b99a60]">
          Sistema de personaje · Desarrollo
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4">

        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#eee8f5] sm:text-3xl">
            Características secundarias
          </h2>

          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#a58bc5]">
            Aptitudes
          </p>
        </div>

        <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#8065a5]/30 bg-[#8065a5]/10 sm:flex">
          <span className="text-3xl text-[#b99a60]">✦</span>
        </div>
      </div>

      <div className="my-5 h-px bg-white/[0.08]" />

      <p className="max-w-5xl text-[13px] leading-7 text-[#bcb6c7]">
        Las aptitudes son las diversas capacidades que posee un personaje,
        estas son sus conocimientos y habilidades aprendidas. Existen diversas
        aptitudes las cuales se clasificarán en dos tipos: normales y
        especializadas. Las aptitudes de conocimiento y habilidad normales
        serán capacidades que cualquier personaje podrá tener, mientras que
        las especializadas son aquellas aptitudes que se entrenan bajo un
        determinado dominio del ki.
      </p>

    </div>
  </div>

  {/* APTITUDES NORMALES */}
  <div className="mb-10">

    <div className="relative mb-8 overflow-hidden rounded-lg border border-[#756044]/30 bg-gradient-to-r from-[#211e27] via-[#17151f] to-[#11111b] px-5 py-4">

      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#b99a60]/[0.06] to-transparent" />

      <div className="relative flex items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#b99a60]/30 bg-[#b99a60]/10 text-xl text-[#c5a66d]">
          ✧
        </div>

        <div>
          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#b99a60]">
            Clasificación general
          </span>

          <h3 className="text-xl font-bold text-[#eee8f5]">
            Aptitudes normales
          </h3>

          <p className="mt-1 text-xs text-[#9992a5]">
            Conocimientos y habilidades que cualquier personaje puede desarrollar.
          </p>
        </div>
      </div>
    </div>

    {/* CONOCIMIENTOS */}
    <div className="mb-5 flex items-center gap-3">
      <span className="text-lg text-[#a58bc5]">✦</span>

      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#c4a9e5]">
        Conocimientos
      </h4>

      <div className="h-px flex-1 bg-gradient-to-r from-[#8065a5]/50 to-transparent" />
    </div>

    <div className="mb-10 flex flex-col gap-6">
      {aptitudes
        .filter((aptitud) => aptitud.tipo === "Conocimiento")
        .map((aptitud) => (
          <CardAptitud
            key={aptitud.nombre}
            nombre={aptitud.nombre}
            tipo={aptitud.tipo}
            aptitudImg={aptitud.aptitudImg}
            descripcion={aptitud.descripcion}
            sistema={aptitud.sistema}
            categoriaSabiduria={aptitud.categoriaSabiduria}
            reglas={aptitud.reglas}
            acciones={aptitud.acciones}
            maestria={aptitud.maestria}
          />
        ))}
    </div>

    {/* HABILIDADES */}
    <div className="mb-5 flex items-center gap-3">
      <span className="text-lg text-[#bd6873]">⚔</span>

      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#d18b94]">
        Habilidades
      </h4>

      <div className="h-px flex-1 bg-gradient-to-r from-[#963f4b]/50 to-transparent" />
    </div>

    <div className="flex flex-col gap-6">
      {aptitudes
        .filter((aptitud) => aptitud.tipo === "Habilidad")
        .map((aptitud) => (
          <CardAptitud
            key={aptitud.nombre}
            nombre={aptitud.nombre}
            tipo={aptitud.tipo}
            aptitudImg={aptitud.aptitudImg}
            descripcion={aptitud.descripcion}
            sistema={aptitud.sistema}
            categoriaSabiduria={aptitud.categoriaSabiduria}
            reglas={aptitud.reglas}
            acciones={aptitud.acciones}
            maestria={aptitud.maestria}
          />
        ))}
    </div>

  </div>

</section>

<div className="flex flex-col gap-5">
  {habilidadesEspecializadas.map((aptitud) => (
    <CardAptitudEspecializada
      key={aptitud.nombre}
      {...aptitud}
    />
  ))}
</div>
          
        </div>
      </PageContainer>
    </main>
  );
};

export default Capacidades;

