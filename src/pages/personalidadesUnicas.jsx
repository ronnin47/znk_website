import React from "react";
import { Hero } from "../components/ui/hero";
import personalidadesHero from "../assets/images/personalidadesHero.jpg";

import naturalezaBuenoImg from "../assets/images/naturalezaBuenoImg.jpg";
import naturalezaNeutralImg from "../assets/images/naturalezaNeutralImg.jpg";
import naturalezaCaoticoImg from "../assets/images/naturalezaCaoticoImg.jpg";
import naturalezaOscuroImg from "../assets/images/naturalezaOscuroImg.jpg";
import { NaturalezasDetalle } from "../components/ui/naturalezasDetalle";

const introduccion = [
  "La saga ha iniciado,y tú has escogido tu camino, tu naturaleza es tu verdadera guía ante las decisiones que deberás tomar. Gracias a esto, a lo largo de tu historia has sembrado una voluntad que enfrentó sucesos importantes en tu vida, y seguramente en ti, despertó una convicción por la que darás todo para alcanzar.",

  "La naturaleza de tu personaje representará como veas al mundo y la esencia de tus acciones a la hora de interactuar con él. No importando las dificultades y consecuencias que esto conlleve, siempre tus decisiones estarán impregnadas por quien realmente eres.",

  "Existen dentro del mundo del anime, cuatro formas muy marcadas en la que se representa la naturaleza de un personaje. Dependiendo de cual de estos cuatro caminos tu escojas, como será tu participación en el curso de las sagas.",
];

const naturalezas = [
  {
    nombre: "Buena",
    descripcion:
      "La naturaleza buena es aquella adoptada por los personajes protagonistas, sujetos optimistas quienes valientemente se oponen a la injusticia del mundo y se lanzan a la aventura heroica en contra de cualquier mal.",
    color: "#D6AD55",
    sombra: "rgba(214,173,85,0.16)",
    fondo: "linear-gradient(135deg, #302817 0%, #1D1A14 48%, #11110F 100%)",
  },
  {
    nombre: "Neutral",
    descripcion:
      "La naturaleza neutral, propia de personajes que no suelen atarse a reglas morales que limiten sus libertades e intereses, siempre buscando rumbos beneficiosos en sus aventuras, que los acerquen a sus sueños sin arriesgarse demasiado.",
    color: "#A5ADB8",
    sombra: "rgba(165,173,184,0.14)",
    fondo: "linear-gradient(135deg, #292D34 0%, #1B1E24 48%, #111317 100%)",
  },
  {
    nombre: "Caótica",
    descripcion:
      "La naturaleza caótica, representada por personajes de gran ímpetu hacia su convicción en la vida, una esencia explosiva que no dudara en brotar abriéndose rumbos inesperados. Estos son quienes se mueven impredeciblemente entre los márgenes del bien y el mal.",
    color: "#D65B48",
    sombra: "rgba(214,91,72,0.16)",
    fondo: "linear-gradient(135deg, #351C1B 0%, #241615 48%, #130F10 100%)",
  },
  {
    nombre: "Oscura",
    descripcion:
      "Por último los personajes de naturaleza oscura, dicha esencia es propia de los villanos de las sagas. Aquellos que nutren su voluntad de actos verdaderamente malvados, disfrutando del sufrimiento de los demás, así como también la adquisición desmedida del poder en cualquiera de sus formas, sin importar los medios para lograrlo.",
    color: "#A875CC",
    sombra: "rgba(168,117,204,0.16)",
    fondo: "linear-gradient(135deg, #291B35 0%, #1D1427 48%, #100D15 100%)",
  },
];

const reglasNaturaleza = [
  {
    titulo: "La naturaleza y la interpretación",
    descripcion:
      'La naturaleza que un jugador escoja para su personaje será un rasgo que tendrá prioridad sobre cualquier otro aspecto del mismo, siendo que esta marcará los márgenes interpretativos a los que se deberá sujetar su rol, en el curso de su historia prelúdica y de su juego venidero. Será vital para la interpretación de un personaje perseverar su naturaleza frente a las dificultades que se le presentasen. Un personaje a la hora de decidir su accionar, no podrá pasarse por alto dicha naturaleza, dado que esta es la esencia de su "yo" verdadero. El jugador deberá asumir su rol escogido con la mayor atención posible.',
  },
  {
    titulo: "Cambio de naturaleza",
    descripcion:
      "La naturaleza de un personaje podría cambiar de manera desarrollada hacia otra. Siempre que esto sucediera bajo un conjunto de situaciones justificadas que hiceran que este cambie su esencia moral. Esto se dará siempre con el consentimiento del narrador.",
  },
  {
    titulo: "Pérdida de naturaleza",
    descripcion:
      "Pero también a discreción del narrador, un personaje por la mala interpretación del jugador, acumulando graves faltas hacia su genuina naturaleza, podría perderla. Esto causará en el personaje, una pérdida de puntos de ken permanentes, tantos puntos como los obtenidos en la saga vigente. Desarrollar una historia de personaje con una naturaleza y actuar contundentemente bajo una forma de juego que viole la naturaleza escogida, es como representar un personaje diferente al presentado en su propia historia.",
  },
];

const estereotipo =
  "el estereotipo es un modelo de conducta el cual caracterizará a un personaje, esté marcado comportamiento está íntimamente relacionado con la naturaleza del mismo, así como también con sus objetivos o convicciones en la vida. Si bien no será obligatorio poseer uno, tenerlo llenará de rasgos interpretativos el personaje de un jugador, mejorando así su experiencia a la hora de interpretar una naturaleza. Existen varios estereotipos posibles para cada camino interpretativo, el jugador también podría proponer con ayuda del narrador un estereotipo a interpretar.";

const naturalezasDetalle = [
  {
    nombre: "Buena",
    imagen: naturalezaBuenoImg,
    descripcion: [
      "Tu eres la presencia que disipa el miedo de los débiles, aquel espíritu valiente que nunca se rendirá contra la injusticia, la razón por la cual el bien siempre persistirá contra el mal. Tu naturaleza optimista te ha motivado a iniciar tu camino para crear un mundo mejor.",
      "Un personaje bajo esta naturaleza nunca dudara en ayudar en cualquier causa justa, siempre tomando como propia la responsabilidad de corregir toda situación de injusticia. Arriesgará su vida si es necesario para proteger a los inocentes y a sus amigos. Se esforzará arduamente para mejorar sus habilidades con el fin de poder superar la adversidad o contrarrestar las fuerzas del mal, pero nunca por la egoísta ambición del poder propio. Los personajes que posean esta naturaleza valientemente tomarán el papel de protagonistas de las sagas del universo celeste."
    ],
    estereotipos: [
      {
        nombre: "Heroico",
        descripcion: "Tu corazón palpita aceleradamente cuando las calamidades se presentan, las llamas del heroísmo hacen arder tu ken no importando que tan imposible sea la lucha, eres quien en nombre de la justicia alzara su voz y pronunciara su nombre ante el mal, para que este sepa que su adversario ha llegado, tu eres el joven espíritu heroico que nunca se rendirá.",
        comportamiento: "Aquellos personajes con este estereotipo buscarán enfrentar los males mayores de las sagas, serán quienes se declararan como adversarios frente a todo villano sin importar su poder o influencia oscura. Estos valientes en nombre de la justicia se lanzarán a proezas imposibles para salvaguardar el futuro de todos, convirtiéndose así en los nuevos héroes de las sagas del universo celeste."
      },
      {
        nombre: "Rebelde",
        descripcion: "Te guías por lo que tu corazón te dicta y no por lo que otros dicen ser lo correcto, no te agrada como la gente baja su cabeza ante las injusticias del orden preestablecido y actúas sin dudarlo confrontando a aquello que sientes que está mal, tu conducta desafiante siempre parece ser inapropiada, pero poco te importa lo que opinen de ti, tu eres un rebelde que luchará para hacer prevalecer lo justo por donde quiera que vayas.",
        comportamiento: "Los personajes rebeldes son quienes desafían la ley y el orden si esta provoca injusticias, por su conducta suelen revelarse a cualquier tipo de autoridad, sólo respetando a aquellos que se lo han ganado. Un personaje bajo este estereotipo no suele obedecer ni ser dirigido, pero siempre avanzará en el curso de las sagas buscando hacer el bien junto a quienes se han ganado su respeto o su noble amistad."
      },
      {
        nombre: "Inocente",
        descripcion: "Tú puedes ver lo bello que es el mundo a tu alrededor, desde lo emocionante de transitar con tus amigos los exóticos mercados de la ciudad capital, hasta la misteriosa presencia de aquel zorro Akai que custodia las praderas de tu villa. Tu joven corazón es puro e inocente, siempre lleno de esperanza y buenas intenciones para crear un mundo en donde la paz reine.",
        comportamiento: "Los personajes de este estereotipo son de una conducta amable y sincera, se caracterizan por mantener la esperanza en el mundo que los rodea. Estos suelen intentar resolver las problemáticas de maneras comprensivas, corriendo a un lado los prejuicios y ayudando al prójimo pese a sus errores, siempre confiando en que las personas pueden cambiar para mejorar sus vidas."
      },
      {
        nombre: "Santo",
        descripcion: "Tú eres el guía espiritual que profesa las enseñanzas de los antiguos kamis. Armoniosamente transitas en tu vida mortal el correcto sendero, iluminando con tu fe a todo aquel que ha perdido su rumbo. Así como también confrontas a toda esencia oscura para que estos desistan de sus intenciones malignas. Tú eres aquel que representa el paradigma de los benevolentes dioses que han obsequiado el universo, para que todos los seres coexistan en armonía.",
        comportamiento: "Los personajes de este estereotipo se caracterizaran bajo una conducta correcta y benevolente, llena de autocontrol y reflexiones de vida. Siempre intentando transmitir las enseñanzas del camino de los kamis al prójimo. Si bien no actuaran de maneras violentas, estos personajes no dudaran en confrontar a las presencias malignas donde habiten y proliferen."
      },
      {
        nombre: "Cabeza de chorlito",
        descripcion: "Habrá quienes digan que eres un atolondrado sin remedio y otros que asegurarian que eres un verdadero idiota, lo cierto es que más allá de las críticas, tu eres un verdadero bienhechor determinado a cumplir todo lo que te propones. Tu ves al mundo de una manera simple, nunca te preocupas por las consecuencias a la hora de hacer lo que sientes correcto, no sueles darle mucha vuelta a las cosas, siempre marcando el camino más directo para hacer el bien y cumplir tus sueños.",
        comportamiento: "Un personaje bajo este estereotipo tiende a tener una conducta extremista hacia sus ideales, muchas veces viéndose como temerarios atolondrados que no se detienen ni un minuto a pensar. Este tipo de personaje nítido realmente sabe lo que quiere en la vida y con gran decisión se dirige hacia allá. No suele planificar las cosas, viviendo y resolviendo las circunstancias que se le presenten de manera espontánea, de esta manera graciosamente marcarán su rumbo en las sagas."
      },
      {
        nombre: "Aventurero",
        descripcion: "No puedes contenerlo, tu espíritu joven es llamado por el mundo exterior, las aventuras te reclaman y tu sales sin brújula alguna, guiado solo por tu pasión en la búsqueda de cumplir todos tus sueños. No te importa no tener un rumbo definido, eres quien disfruta viviendo toda aventura que se le presente, siempre prestando tu ayuda en los diferentes escenarios donde transites, haciendo amigos, enfrentado nuevos peligros, obteniendo fama, riquezas y conociendo los secretos mágicos del mundo antiguo.",
        comportamiento: "Los personajes que tengan este estereotipo estarán caracterizados por una valiente conducta aventurera, siempre atraídos por vivir nuevas experiencias, conocer lejanos reinos de otros mundos, misterios de civilizaciones perdidas o dar con tesoros y bestias de eras antiguas. Estos personajes se embarcaran como aventureros bienhechores en el sin fin de historias que el inmenso universo celeste pueda ofrecer, desarrollándose como protagonistas de las sagas del universo."
      },
      {
        nombre: "Asistente",
        descripcion: "Eres un leal aliado, una persona de nobles ideales que decidió unir sus fuerzas junto a alguien a quien estimas como una figura única de grandes virtudes, apoyándolo ambos son capaces de lograr proezas imposibles en sus aventuras. Tus cualidades combinadas con las de tu valiente aliado lograrán hacer frente a toda adversidad que se les presente para hacer triunfar el bien sobre las injusticias del mundo.",
        comportamiento: "Un personaje asistente tiene una conducta caracterizada por una leal alianza o amistad hacia otro personaje al cual admira y en cual proyecta la esencia de sus ideales. Este personaje siempre buscará acoplarar sus cualidades a su aliado, combinandolas lo seguirá donde quiera que vaya para asistirlo en las aventuras que se les presenten. De esta manera este dúo se abrirá paso en las sagas desarrollando historia tras historia un vínculo único."
      },
      {
        nombre: "Legal",
        descripcion: "Sigues el ideal de un mundo justo para todos, donde los débiles e inocentes sean protegidos y donde los criminales y villanos paguen por sus fechorías. El mundo necesita justicia y esto recae como un deber sobre tus hombros, tu eres un intachable defensor de la ley y el orden, que actuará sin dudar para hacer que este prevalezca sobre los villanos que intenten desestabilizarlo. Sirves como representante de la ley de manera entusiasta bajo un código de conducta estricto y justo, el cual crees fervientemente que asegurara un mundo mejor para todos.",
        comportamiento: "Un personaje con este estereotipo actuará bajo un código de conducta de justicia, propio de la ley y el orden de un reino, un clan prestigioso o el mismísimo imperio del sol naciente. Siempre enalteciendo los valores de la legalidad, nunca permitirá el abuso de autoridad, ni la corrupción del mismo, perseverando en el curso de las sagas como representante de la ley."
      },
      {
        nombre: "Compañero",
        descripcion: "Tu eres quien cree que en la unidad reside la fuerza y mientras más genuino sea el lazo de estas uniones más fuerza tendrán para luchar contra la adversidad y el mal. En búsqueda de tus sueños te cruzarás con personajes que así como tú intentan alcanzar sus propósitos en la vida, tu formando equipo con estos, apoyándose mutuamente, avanzaran juntos para cumplir sus metas e ideales.",
        comportamiento: "Un personaje con este estereotipo seguirá una conducta que se caracterizará por la unión cooperativa con uno o más personajes a los que considera sus aliados o amigos. Este tipo de personaje siempre se apoyara en su grupo aliado para aventurarse en las historias, desarrollando estrechos vínculos con los mismos, consiguiendo así, aventura tras aventura, formar un equipo ideal para luchar en pos del bien y de sus mutuos sueños."
      },
      {
        nombre: "Caza demonios",
        descripcion: "Eres consciente del peligro que representan los antiguos demonios y su caótica letanía, valientemente estás decidido a dar frente a esta raza oscura, para salvaguardar el futuro de todos. Has entrenado arduamente especializando tus habilidades para convertirte en un joven cazador de demonios, rastrearas y aniquilarás estas detestables criaturas limpiando los reinos de su vil presencia.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por el deber de aniquilar a las amenazas demoníacas, siempre marchando comprometidamente en la peligrosa aventura de la cacería de malvados demonios. Este estilo de personaje será consciente que no todos los demonios son seres malévolos que deben ser aniquilados, guiado por su noble corazón y sus experiencias sabrá distinguir quienes representan el verdadero mal que amenaza el mundo. Estos personajes siempre asumirán la responsabilidad de acabar con la presencia demoníaca en la saga, convirtiéndose historia tras historia en prestigiosos cazadores de demonios del reino."
      }
    ]
  },

  {
    nombre: "Neutral",
    imagen: naturalezaNeutralImg,
    descripcion: [
      "El mundo gira y tu no intentas detener su curso natural, eres un espíritu libre con la capacidad de poder adaptarse aprovechando las oportunidades que se te presenten en la vida. Tu crees tener una visión objetiva del mundo que te rodea, percibiendo desde tu propia perspectiva los acontecimientos que ocurren entre el bien y el mal, pudiendo tomar partido circunstancialmente si tus intereses o convicción están en juego.",
      "Aquellos personajes que poseen esta naturaleza se caracterizan por una esencia libre de responsabilidades morales, priorizando siempre sus propios deseos y su vida cuando estas estén en juego. Estos personajes rara vez suelen arriesgar su vida por otras personas, pero sí por sus verdaderos intereses o cuando se encuentran muy cerca de su convicción."
    ],
    estereotipos: [
      {
        nombre: "Colaborador",
        descripcion: "Tú eres consciente de los peligros e injusticias que existen a tu alrededor y si bien no te gusta meterte en líos por otros, crees que el mundo sería un lugar más agradable si dieras una mano a aquellos sujetos que realmente intentan cambiar las cosas. Por esto valientemente te has decidido a aportar tu colaboración a las causas justas de aquellos que te agraden, acompañándolos como un cauteloso pero útil aliado en sus aventuras. Siempre y cuando estos demuestren tener las capacidades y el valor necesario, tu pondrás tu grano de arena en la saga.",
        comportamiento: "Un personaje colaborador estará caracterizado por una conducta cooperativa hacia aquellos personajes que luchan por una buena causa, siempre y cuando estos le agraden y demuestren el valor y la capacidad para alcanzar dichas metas. Este tipo de personajes buscará colaborar, pero no comprometera su vida en los eventuales peligros que se presenten, a menos que su convicción esté en juego."
      },
      {
        nombre: "Secuaz",
        descripcion: "Eres un tipo sin escrúpulos, pero de grandes habilidades. Circunstancialmente tus intereses van de la mano de la causa de un villano, sirves a este como un útil secuaz dado que es el mejor camino para alcanzar tus metas. Prestar tus servicios podría ponerte en peligros, pero todo estará bien mientras que controles las eventuales dificultades. Claro está que cuando las razones que te hayan unido a tu jefe hayan desaparecido, tus servicios habrán caducado.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por servir circunstancialmente a un villano. Un secuaz cumplirá las órdenes de su jefe demostrandole su utilidad para asegurar su puesto y sacar alguna tajada de los negocios de dicho villano. Pero cuando esto dejará de serle beneficioso, no dudará en abandonarlo,y hasta podría traicionarlo si fuera realmente provechoso."
      },
      {
        nombre: "Cazatesoros",
        descripcion: "Eres el espíritu incansable de la codicia, nada ni nadie podrá evitar que tu por cualquier medio consigas todo lo que desees. Los antiguos tesoros del universo te piden a gritos que seas su amo, y sientes dentro tuyo, que solo será cuestión de tiempo obtenerlos. Tu motivación podría cegarte y muchas veces ponerte en peligros, pero al posar tus garras en cada nuevo tesoro, sentirás que la aventura valió la pena.",
        comportamiento: "Un personaje con este estereotipo estará caracterizado por una conducta codiciosa y aventurera, un comportamiento sin escrúpulos cuando de un tesoro se trate. Este tipo de personaje siempre estará optimista en la búsqueda de nuevos hallazgos, nunca pareciendo saciar su deseo de obtener más tesoros. Si bien no es su idea caer en peligros donde su vida corra riesgos, un jugoso botín podría nublar su coherencia o afinar su astucia para conseguirlo por cualquier medio."
      },
      {
        nombre: "Ruin",
        descripcion: "Tu eres quien desprecia al joven héroe por ser aclamado y querido por todos, y no ves la hora de que ese muchachito que cree que su inocencia cambiará a las personas se tope con el terrorífico hakai de un demonio.Tú representas los avatares de la naturaleza humana, que con falsedad, hipocresía y traicion se abrirá paso en el curso de la saga para cumplir sus egoístas metas sin que nadie se percate de tus verdaderas intenciones.",
        comportamiento: "Un personaje ruin tendrá una conducta caracterizada por siempre tratar disimuladamente de sacar algún provecho cuando haya oportunidad, siempre utilizando el engaño para ocultar sus verdaderas intenciones. Estos personajes se mostrarán con una personalidad agradable que discimule sus vilezas. Nunca perderán la oportunidad de engañar a incautos bienhechores para abusar de su honestidad y así manipularlos para sus propios objetivos o diversión. Un personaje ruin historia tras historia consciente o inconscientemente se irá convirtiendo en un ser despreciable, una rata traicionera que ni siquiera los malvados querrán tener de aliado. Pero si este llegara a alcanzar el poder suficiente, posiblemente se transformará en un verdadero villano de la saga."
      },
      {
        nombre: "Seguidor",
        descripcion: "Eres el fiel secuaz de un villano al cual consideras de una voluntad única, lo idolatras y sientes que tu lugar en el mundo se encuentra junto a él. Siempre cumplirás sus órdenes y le serás útil, intentando contentar a tu señor para estar más cerca de él. Tus metas y convicción en la vida irán de la mano de la causa de tu señor, y crees fervientemente que tu subordinación es el camino ideal para alcanzarlas junto a él.",
        comportamiento: "Un personaje bajo este estereotipo estará caracterizado por una conducta marcada por la subordinación fanática a un villano, al cual el personaje lo estimara como un ser único. Un seguidor es un personaje que apoyara a su señor hasta las últimas consecuencias, arriesgando su propia vida si es necesario con tal de servirle."
      },
      {
        nombre: "Ambicioso",
        descripcion: "La vida es solo una y tu buscas tu buena tajada, te gusta la riqueza, la fama y el poder, y aprovechas cualquier oportunidad que se te presente para obtener lo que quieres. Apuestas a tu destino, dado que aquel que nada arriesga nada gana, por esto sueles meterte en situaciones cuyas recompensas sumen a tus intereses. Combinando tu carisma y tu sagacidad en las negociaciones, buscaras mejorar tus influencias con el fin de alcanzar tus metas más deseadas.",
        comportamiento: "Un personaje con este estereotipo se caracterizará por poseer una conducta marcada por ambicionar grandeza, deseando obtener riquezas o alcanzar un estatus privilegiado en la vida. Estos personajes cooperarán circunstancialmente con quienes le convengan, calculando siempre tanto las ganancias como los riesgos a la hora de moverse en sus aventuras."
      }
    ]
  },

  {
    nombre: "Caótica",
    imagen: naturalezaCaoticoImg,
    descripcion: [
      "Contienes una voluntad agresiva, tu verdadero yo es una fuerza indómita determinada a lograr su deseo. Tu esencia no admitirá el miedo, ni se rendirá jamás frente a la adversidad. El fracaso sólo alimentará tu voluntad, para pisar cada escalón con mayor fuerza y así ascender hacia tu convicción en la vida.",
      "Aquellos personajes que poseen esta naturaleza se caracterizaran por una férrea voluntad agresiva, que violentamente buscará conquistar su convicción en la vida por sobre otros. El mundo para un personaje caótico no se valorará desde las intenciones, sino desde la fuerza y los hechos que se manifiesten. Estos personajes no temerán a matar ni a morir, comprenden la idea de que la vida es una lucha de voluntades, existiendo débiles y fuertes, en donde ellos están determinados a luchar por sus deseos por sobre la voluntad de otros. Un personaje caótico si lo deseara podría tomar rumbos hacia una causa oscura o justa, pero su naturaleza nunca obedecera a la esencia del bien o del mal, abriéndose su propio camino en la saga como protagonistas temerarios."
    ],
    estereotipos: [
      {
        nombre: "Tenaz",
        descripcion: "Pese a los fracasos y las crueles adversidades que has vivido nunca te rendiste, tu perseverancia forjó una fuerte voluntad que despertó en ti una convicción única en contra del mal. Sabes bien que el mundo es un lugar violento lleno de injusticias,y tú has decidido limpiarlo de la escoria que lo contamina. No dudaras en matar a los villanos ni a aquellos que lastimen a quienes aprecias. Ahora te unes a las causas buenas actuando a tu manera, eres la hoja que castigará a los villanos en la saga, demostrando que ellos también conocerán el miedo que sienten los débiles.",
        comportamiento: "Un personaje bajo este estereotipo poseerá una conducta caracterizada por el despertar de una convicción en contra del mal o la injusticia. Este estilo de personaje actuará de manera contundente en contra de los villanos, siempre creyendo que acabar con sus vidas es el mejor remedio para limpiar el mundo que los rodea. Si bien un personaje Tenaz suele aventurarse solo, su conducta de descargar en contra del mal muchas veces podría unirlo con bienhechores bajo una causa buena, ganando aliados y verdaderos amigos con los que contar."
      },
      {
        nombre: "Justiciero",
        descripcion: "Eres el representante absoluto de la ley y el orden preestablecido, el brazo de hierro encargado de preservar los preceptos de la letanía que mantiene en pie el mundo que te rodea. Para ti es inaceptable que las leyes que veneras se doblen o se quiebren, y todo aquel que en tu presencia cometa tal violación, recibirá de tu severa mano su castigo.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por la severidad y el rigor en representación de la ley y el orden, pudiendo tratarse de la letanía imperial, las tradiciones de un clan prestigioso o la demoníaca ley del caos. Este estilo de personaje impartirá la justicia desatando su voluntad agresiva sobre aquellos que violen dichas leyes que representa, castigando a los infractores con mano dura y hasta pudiendo ejecutarlos a muerte si sus faltas son graves. Generalmente estos personajes tienen estatus dentro de las fuerzas del orden de un reino, siendo sus presencias las más respetadas y temidas de dichas facciones. Este estereotipo marcará contundentemente en el contexto de las sagas la línea de lo legal y la transgresión, convirtiéndose historia tras historia en en el brazo de hierro que muchos deberan temer."
      },
      {
        nombre: "Crisis",
        descripcion: "Eres quien no soporta la calma, y el orden te parece algo tan mediocre y aburrido, es por eso que amas participar de los conflictos donde se presenten. Tu eres las voluntad caótica, una personalidad ni buena ni mala o tal vez con una pizca de ambas a la vez. Eres el espíritu rebelde e impredecible que probara que no se necesita un ideal para matar o morir, solo por la chispa de un mero capricho tu podrías desatar tu agresividad sobre lo que te plazca.",
        comportamiento: "Un personaje con este estereotipo tendrá una conducta caracterizada por una personalidad que inspirara peligro, alguien quien disfrutara de las situaciones críticas, no por sus causas ni desenlaces posibles ,sino por su pasionalidad. Este estilo de personajes valorará a los demás no por sus ideales sino por la satisfacción que le generen, pudiendo relacionarse con todo tipo de personalidades únicas que despierten esa chispa dentro suyo. Moviéndose eléctricamente en el curso de las sagas este estilo de personaje aportará situaciones de crisis,en donde la voluntad de todos deberá manifestarse develando sus genuinas naturalezas y convicciones."
      },
      {
        nombre: "Criminal",
        descripcion: "Tienes una personalidad curtida por las vicisitudes de la vida como un marginal, eres un sujeto de una voluntad agresiva que no dudará en utilizar la violencia para tomar aquello que desee. Tus cualidades y tu forma de ver las cosas te abrieron las puertas al mundo criminal, en donde tu ves un camino rápido para alcanzar tus intereses y metas.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por ambiciones mundanas, riquezas, fama y estatus en el mundo que lo rodee. Generalmente este estilo de personajes vende sus servicios al mundo criminal como mercenarios o sicarios bajo jugosas tarifas o favores que lo acerquen a cumplir sus metas en la vida, tendiendo a ganarse un importante estatus en dichas facciones, siendo de los hombres más respetados y temidos del bajo mundo. Este tipo de personaje representará al peligroso mundo criminal, abriéndose paso violentamente como un matón para conseguir sus metas en la saga."
      },
      {
        nombre: "Corrupto",
        descripcion: "Persigues la ambición de dominar el temible poder oscuro que en eras antigua azotó el universo. Tu sientes que al poseerlo podrás alcanzar la fuerza para conquistar tu convicción, por esto corromperas tu alma no importando las calamidades que generes al mundo que te rodea. Eres aquella voluntad que chocara contra cualquiera que se interponga en su camino, con tal de dominar el destructivo poder antiguo y así incrementar su propio poder a niveles inimaginables.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por la ambición de dominar los poderes más destructivos para un fin propio, podría tratarse de técnicas prohibidas, devastadores armamentos legendarios, la siniestra hechicería de oscuridad, la dominación de temibles bestias Kaiju o cualquier forma en que se manifieste el antiguo poder oscuro. Buscará todo tipo de poder destructivo y maligno sin importar las consecuencias que provoquen sus ambiciones. Este estilo de personaje historia tras historias buscará convertirse en un ser de un poder temible para alcanzar su convicción en la vida."
      }
    ]
  },

  {
    nombre: "Oscura",
    imagen: naturalezaOscuroImg,
    descripcion: [
      "Las personas prefieren pensar que el mundo que los rodea es un lugar agradable, un lugar donde podrán vivir sus patéticas vidas con el fin de alcanzar algún día su mediocre felicidad, nada más errado que eso. Tu sabes bien lo que yace oculto en las entrañas de la naturaleza humana, aquello que todos niegan por temor, creyendo que nunca los alcanzará. Ese sentimiento intenso que es indistinto a la raza,y que desde los inicios de las eras ha perdurado en el universo a través del tiempo. Tu sabes bien a lo que me refiero, porque es tu esencia, porque tu eres el mal en esta era.",
      "Un personaje que posea naturaleza oscura será la esencia de todo mal, alguien quien existe para alimentar su voluntad del sufrimiento del mundo que lo rodea. Estos personajes buscarán alterar perniciosamente el curso de las sagas, generando calamidades que azotaran a sus víctimas, pueblos y hasta reinos enteros. Un personaje oscuro mediante la fuerza o sus siniestras influencias siempre buscará enfrentarse a aquellos que representen el bien, intentando desmoralizar los valores de la justicia y extinguir toda esperanza sobre los inocentes. Estos personajes siempre estaran atraídos a la dominación del poder en cualquiera de sus formas, con el fin de utilizarlo para sus propósitos malévolos en el curso de las sagas."
    ],
    estereotipos: [
      {
        nombre: "Corruptor",
        descripcion: "Tu eres un visionario, aquel que puede ver el mundo como realmente lo que es, un escenario en decadencia, en donde solo se necesita de una palmada, para que, por sus egoístas ambiciones, unos se devoren con otros. Bajo una insospechable identidad transitas por los reinos, alimentando tus influencias de todas aquellas almas corruptibles que se venden a sus egoístas intereses. Sumando a tus viles causas seguidores y secuaces que ejecutarán tus siniestros planes, infectaras el mundo que te rodea inclinándolo a su inevitable y decadente final.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por el engaño y la manipulación sobre otros, sumará selectos secuaces a los que comprara con riquezas, poder y promesas de grandeza. Un corruptor manteniendo en apariencias una admirable identidad transitara en los reinos, siempre desde las sombras dirigira a sus secuaces en una causa que buscara desestabilizar el orden de los reinos. Este estilo de personaje siempre se verá atraído a acechar a aquellos de buen corazón, tratando de corromper sus intenciones o desmoralizarlos, mostrándole cómo a pesar de su valentía y nobles ideales sus seres cercanos no escapan a ser corruptibles."
      },
      {
        nombre: "Tirano",
        descripcion: "Has nacido para ser el sumo gobernante del mundo que te rodea, tu voluntad y tu fuerza solo es comparable con los seres más temibles del universo. Dominarás a tu paso con la fuerza y el miedo, la civilización deberá arrodillarse ante ti y jurar lealtad, o perecer por desafiar tu presencia.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por una oscura voluntad tiránica que buscará dominar por la fuerza el mundo que lo rodea. Estos personajes son seres de un nivel de poder devastador, pudiendo este tratarse de su propio poder sobrenatural o de un poderío militar abrumador. Un tirano es un déspota que se ve a sí mismo como un dios entre simples mortales, estos temibles villanos suelen ser idolatrados por fuertes seguidores, que organizados como una fuerza de elite lo representaran y actuarán con gran devoción a su causa. Estos antagonistas suelen ser los villanos dominantes de los mundos, que los protagonistas heroicos enfrentarán en las sagas trascendentales del universo celeste."
      },
      {
        nombre: "Destructor",
        descripcion: "Tienes una voluntad bestial que arde con un inmenso deseo destructivo, tu esencia oscura solo es comparable con la de los antiguos Kaiju y demonios que han azotado este universo. Tú solo existes para descargar tu poder devastando todo lo que desees a tu paso. No existirá tregua ni piedad para aquellos que se pongan en tu camino, aniquilarás a todo adversario que ose desafiarte, y consumirás con tu ira las fuerzas que protegen el mundo civilizado, generando un pandemónium de muerte y destrucción por donde quiera que vayas.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por un deseo oscuro de destrucción que desatara sobre el mundo que lo rodee. Estos personajes guiados por un instinto bestial guerrero destruirán todo aquello que deseen o que se les oponga, matando y arranzado con poblados enteros, y chocando con las fuerzas del orden del reino. Estos antagonistas oscuros siempre estarán deseosos del enfrentamiento en contra de adversarios temerarios que representen el bien y la justicia."
      },
      {
        nombre: "Sanguinario",
        descripcion: "Tu no eres un simple sicario como otros creen, tu alma depravada grita de éxtasis con cada momento previo a matar. Eres despiadado pero muy creativo a la hora de torturar a tus víctimas, disfrutando de percibir el miedo y la desesperación en ellas. Qué mejor razón para matar podría existir, que simplemente disfrutar el momento.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por una intensa sed de sangre y muerte, una personalidad despiadada que disfrutará de aterrorizar a sus víctimas, jugando con ellas antes de acabar con sus vidas. Estos monstruosos personajes suelen moverse de manera solitaria, pero podrían unirse circunstancialmente a otros villanos, en una causa oscura donde puedan alimentar su depravación. Un sanguinario será un villano que llenará de miedo las historias de la saga, solo los mas valientes protagonistas buscarán darle fin a su sed de sangre."
      },
      {
        nombre: "Señor del bajo mundo",
        descripcion: "Eres la oscura mano que tiene el control sobre los turbios negocios del bajo mundo, el amo indiscutible de la escena criminal, quien desde las sombras buscará controlar con sus influencias el curso del reino. Sumergiras la vida de sus habitantes en el miedo y la desidia, un escenario decadente lleno de injusticias y violencia, en donde tu reinaras como el señor del bajo mundo. Regocijandote de tu poder y tu impunidad, intentarás corromper a las mismísimas fuerzas del orden, para que estas se unan bajo tu nefasto gobierno criminal.",
        comportamiento: "Un personaje bajo este estereotipo tendrá una conducta caracterizada por liderar el peligroso mundo criminal. Dirigirá junto a sus seguidores y secuaces el crimen organizado en sus tierras, sus negocios tratarán desde el comercio ilegal, el esclavismo y el asesinato por encargo, hasta vínculos y alianzas con figuras corruptas del gobierno, anatemas en el reino, facciones rebeldes e inclusive viles tratados con perversos demonios. La fama de estos villanos resonará en el bajo mundo, sumándose a su causa, inevitablemente, todo tipo de sujetos de poca moral, que motivados por sus intereses mundanos se convertirán en sus mercenarios o villanos de poca monta."
      },
      {
        nombre: "Impío",
        descripcion: "Tú eres quien evoca la antigua palabra de los dioses oscuros en esta nueva era. El guía espiritual de la antigua letanía del caos, la única ley que la raza demonio respeta y teme. Eres el representante de las fuerzas del mal que demostrara que los dioses oscuros aún mantienen sus temibles presencias en el plano, escogiendo a sus perversos elegidos y entregándoles parte de su poder, para finalmente destruir la vida en el universo celeste,y extinguir la luz sagrada de Amateratsu.",
        comportamiento: "Los personajes de este estereotipo tendrán una conducta caracterizada por la adoración a una determinada deidad oscura, actuarán representando el paradigma de dichos dioses con el fin de extender sus influencias malvadas en el universo celeste. Estos personajes podrían ser brujos practicantes de la siniestra hechicería oscura, seguidores del antiguo Shikon o genuinos adoradores que despertaron en ellos el aura impía de alguno de los terribles dioses del plano primigenio. La presencia de un villano Impío en la saga marcará el nefasto credo demoníaco y la presencia de los dioses oscuros que acecha sobre el universo celeste."
      },
      {
        nombre: "Orochi",
        descripcion: "Tu has renacido al tomar por propia voluntad la marca de la serpiente, despertando en ti un nuevo sentido sobre el mundo que te rodea. Eres un ser con una astucia y malicia única en esta era, quien busca en los turbios secretos del clan Orochi despertar el antiguo poder que guardan las milenarias ciento ocho representaciones de mal. Marcharas deslizandote perniciosamente como la serpiente que eres, infectando desde las sombras la perdición de tu señor Yamata no Orochi, hasta consagrarte en el momento de su apocalíptico retorno al universo celeste.",
        comportamiento: "Un personaje bajo este estereotipo será un villano perteneciente al clan Orochi, un ser oscuro trascendido a un nivel de maldad única, aquel que buscará inclinar el universo hacia la perdición en cualquiera de sus formas. Estos personajes antagonistas se moverán engañando y manipulando el curso de las historias y las causas tanto de los héroes como a de otros villanos, buscando siempre desde el total anonimato controlar el destino de la era. Un Orochi es consciente que dentro del universo celeste, era tras era, las fuerzas de las ciento ocho estrellas del destino chocan contra las influencias de las ciento ocho representaciones del mal, este estilo de personaje buscará influir en el destino de la era, alimentando con sus actos perniciosos el inminente despertar de las fuerzas milenarias del mal. La serpiente de ocho cabezas y ocho colas, Yamata no Orochi, será para ellos la representación crucial del mal, siendo que al renacer en esta era, liberara el apocalíptico final del universo celeste. Solo las protagónicas estrellas del destino y su reaparicion en la nueva era, podrían dar frente a tales antagónicos villanos, en las sagas más trascendentales del universo celeste."
      }
    ]
  }
];

const TituloSeccion = ({ children }) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="h-5 w-1 rounded-full bg-[#743CFF] shadow-[0_0_10px_#743CFF]" />
    <h2 className="text-base font-black uppercase tracking-wider text-[#20243A] sm:text-lg">
      {children}
    </h2>
    <div className="h-px flex-1 bg-gradient-to-r from-[#743CFF]/40 to-transparent" />
  </div>
);

const PersonalidadesUnicas = () => {
  return (
    <main className="min-h-screen bg-white text-white">
      <Hero
        title="Personalidades únicas"
        subtitle="La esencia que define tu camino"
        description="Cuatro naturalezas que determinan la voluntad, las convicciones y la forma en que cada personaje enfrenta el mundo. Elige quién eres y deja que tus decisiones escriban tu historia."
        image={personalidadesHero}
        imagePosition="center 30%"
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6">

        {/* INTRODUCCIÓN */}
        <section>
          <TituloSeccion>Introducción</TituloSeccion>

          <div className="relative overflow-hidden rounded-lg border border-[#39305F] bg-[#11121E] p-5 shadow-[0_8px_25px_rgba(15,10,35,0.18)] sm:p-6">
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-violet-600/15 blur-[70px]" />

            <div className="relative space-y-3">
              {introduccion.map((parrafo, index) => (
                <p
                  key={index}
                  className="text-[13px] leading-7 text-slate-300 sm:text-sm"
                >
                  {parrafo}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* NATURALEZAS */}
        <section>
  <TituloSeccion>Las cuatro naturalezas</TituloSeccion>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    {naturalezas.map((naturaleza) => (
      <a
        key={naturaleza.nombre}
        href={`#${naturaleza.nombre.toLowerCase().replace(" ", "-")}`}
        className="group relative isolate block overflow-hidden rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1"
        style={{
          background: naturaleza.fondo,
          borderColor: `${naturaleza.color}75`,
          boxShadow: `0 8px 28px ${naturaleza.sombra}, inset 0 1px 0 ${naturaleza.color}20`,
        }}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full opacity-[0.16] blur-[75px] transition-opacity duration-300 group-hover:opacity-30"
          style={{ backgroundColor: naturaleza.color }}
        />

        <div
          className="absolute left-0 top-0 h-[3px] w-full"
          style={{
            background: `linear-gradient(90deg, ${naturaleza.color}, ${naturaleza.color}70, transparent)`,
          }}
        />

        <div
          className="pointer-events-none absolute -bottom-20 -left-16 h-40 w-64 rounded-full opacity-[0.07] blur-[65px]"
          style={{ backgroundColor: naturaleza.color }}
        />

        <div className="relative">
          <h3
            className="mb-4 text-xl font-black uppercase tracking-[0.18em]"
            style={{
              color: naturaleza.color,
              textShadow: `0 0 22px ${naturaleza.color}45`,
            }}
          >
            {naturaleza.nombre}
          </h3>

          <div
            className="mb-4 h-px w-full"
            style={{
              background: `linear-gradient(90deg, ${naturaleza.color}90, ${naturaleza.color}30, transparent)`,
            }}
          />

          <p className="text-[13px] leading-7 text-[#D0D1D6]">
            {naturaleza.descripcion}
          </p>
        </div>
      </a>
    ))}
  </div>
</section>

        {/* INTERPRETACIÓN */}
        <section>
          <TituloSeccion>La naturaleza y sus reglas</TituloSeccion>

          <div className="space-y-3">
            {reglasNaturaleza.map((regla) => (
              <article
                key={regla.titulo}
                className="rounded-lg border border-[#303047] bg-[#11121E] p-5 transition-colors hover:border-violet-500/50"
              >
                <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-violet-300">
                  {regla.titulo}
                </h3>

                <p className="text-[13px] leading-7 text-slate-300">
                  {regla.descripcion}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ESTEREOTIPO */}
        <section>
          <TituloSeccion>Estereotipo</TituloSeccion>

          <article className="relative overflow-hidden rounded-lg border border-[#604A1D] bg-[#151522] p-5 sm:p-6">
            <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-amber-400/10 blur-[60px]" />

            <div className="relative">
              <p className="text-[13px] leading-7 text-slate-300 sm:text-sm">
                <strong className="text-amber-300">Estereotipo:</strong>{" "}
                {estereotipo}
              </p>
            </div>
          </article>
        </section>

        {/* DETALLE DE NATURALEZAS */}
        <section className="naturalezas-seccion">
          <TituloSeccion>Naturalezas y estereotipos</TituloSeccion>

          {naturalezasDetalle.map((naturaleza) => (
            <NaturalezasDetalle
              key={naturaleza.nombre}
              naturaleza={naturaleza}
            />
          ))}
        </section>

      </section>
    </main>
  );
};

export default PersonalidadesUnicas;