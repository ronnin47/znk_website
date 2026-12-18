
import { Hero } from "../components/ui/hero";
import { Section } from "../components/sections/section";
import { PageContainer } from "../components/ui/pageContainer";
import { VentajaCard } from "../components/ui/ventajaCard.jsx";
import { useState } from "react";
import ventajasImage from "../assets/images/heroVentajas.jpg";



import ventajaFisicaImg from "../assets/images/ventajaFisica.jpg";
import ventajaMentalImg from "../assets/images/ventajaMental.jpg";
import ventajaTrasfondoImg from "../assets/images/ventajaTrasfondo.jpg";
import ventajaMagicaImg from "../assets/images/ventajaMagica.jpg";
import ventajaBizarraImg from "../assets/images/ventajaBizarra.jpg";


const Ventajas = () => {





const ventajasFisicas = [
  {
    nombre: "Golpe de furia",
    puntos: 1,
    descripcion: "Tu personaje ha vivido humillaciones que dejaron marca, o bien posee un orgullo tan fuerte como su temperamento.\n\nYa sea por heridas del pasado o por una ira difícil de contener, cuando alguien logra hacerlo enfurecer en combate, esa emoción se transforma en un golpe de sorprendente potencia. El personaje una vez por combate sobre un ataque fuerte podra sumar 1d20 de bonificacion al daño."
  },
  {
    nombre: "Sueño ligero",
    puntos: 1,
    descripcion: "Eres capaz de adaptar tu sueño a cualquier situación, ya sea un viaje a caballo, dormir colgado de un árbol o en medio de una peligrosa tierra infectada de kaijus, esta cualidad física que tienes te permite con solo unas horas estar perfectamente listo para la aventura. Un personaje con esta ventaja con solo dormir tres horas se podrá considerar descansado, además si fuera que existiera una situación de peligro inminente este se despertara automáticamente."
  },
  {
    nombre: "Garras",
    puntos: 1,
    descripcion: "Sea porque tu personaje fue entrenado bajo un estilo feroz de artes marciales o porque tus antepasados fueron formidables guerreros Kemono, cuando tu personaje entra en combate sus uñas se tornan afiladas, pudiendo lanzar ataques cortates tan letales como la hoja de una katana. El personaje con esta ventaja contara con garras, pudiendo hacer daño especial de corte en sus ataques."
  },
  {
    nombre: "Cicatriz",
    puntos: -1,
    descripcion: "Tu personaje ha sufrido de una lesión que lo ha marcado de por vida, una notoria cicatriz en alguna parte de su cuerpo, un recordatorio de una cruda situación de su pasado. Un personaje con esta desventaja tendrá en su primera fase de salud 1d20 pv menos."
  },
  {
    nombre: "Accidentado",
    puntos: -1,
    descripcion: "Así el destino lo quiso, por alguna razón a acordar con el narrador, tu personaje comenzará al inicio de su primera sesión en la fase de salud malherido. El personaje tendrá una perdida de puntos de vida equivalente a dos fases de salud mas 1d20 puntos, iniciando en la fase malherido (tercera fase de salud positiva)."
  },
  {
    nombre: "Entrenamiento extremo",
    puntos: 2,
    descripcion: "Ya sea por los rigores de tu clan o por tu propia determinacion tu personaje se a entrenado exaustivamente elevando asi determinada capacidad fisica, podria tratarse de su fuerza, agilidad, destreza o fortaleza. Un personaje que adquiera esta ventaja contara con 1d6 de desarrollo adicional en la caracterista fisica escogida."
  },
  {
    nombre: "Cuerpo enfermizo",
    puntos: -2,
    descripcion: "Tu personaje desde pequeño sufre una condición física débil por la cual su vida fue muy difícil, viviendo constantemente enfermo y fatigado. El personaje baja una categoría de fortaleza ante efectos de recuperación de salud y enfermedade."
  },
  {
    nombre: "Ataque pesado",
    puntos: -2,
    descripcion: "Tu personaje nunca ha logrado desarrollar velocidad en sus golpes, por lo que todos sus ataques se basan en golpear con gran potencia al adversario. En una escena de combate, no puede realizar maniobras de ataque rápido, limitándose únicamente a realizar ataques fuertes. Sin embargo, si el personaje alcanza la maestría en su habilidad de combate, esta desventaja desaparecerá (nivel de habilidad de combate de 60 o superior)."
  },
  {
    nombre: "Rostro Eterno",
    puntos: 3,
    descripcion: "Tu cuerpo tiene una cualidad del poder antiguo, y el tiempo parece haberte olvidado. Al llegar a cierta edad, tu apariencia quedó sellada, como si el flujo natural del envejecimiento no tuviera dominio sobre ti. Ya sea por herencia de una raza inmortal o una bendición olvidada, tu rostro permanece inalterado mientras el mundo a tu alrededor cambia. Deberás elegir la edad aparente que conservarás por siempre. Esta ventaja no solo genera misterio, sino que podría despertar temor o reverencia en aquellos que reconocen la marca de los eternos."
  },
  {
    nombre: "Torpeza marcial",
    puntos: -3,
    descripcion: "Pese a tus esfuerzos y entrenamientos en tu estilo de lucha, el combate nunca se te ha dado con facilidad. Ya sea por una mala coordinación, falta de instinto o simplemente un bloqueo mental, tus ataques y defensas suelen fallar en los momentos cruciales. Un personaje con esta desventaja tendrá un penalizador de -20 puntos al realizar ataques o defensas físicas, lo que lo vuelve un luchador ineficaz en comparación con otros combatientes.\n\nSin embargo, con suficiente entrenamiento y dedicación, este defecto puede superarse. Cuando el personaje alcance 60 puntos en su aptitud de combate, la desventaja desaparecerá, reflejando su crecimiento y mejora en el campo de batalla."
  },
  {
    nombre: "Fuerza Vital",
    puntos: 3,
    descripcion: "Tu cuerpo desde niño fue siempre muy vigoroso, pocas veces caíste enfermo. Ahora que eres un maestro de las artes del ki, puedes sentir tu energía vital, comprendes que tu fuente de vida es inmensamente vibrante. Por esta razón tu personaje se contará como si tuviera una categoría de fortaleza superior ante efectos de recuperación de salud o enfermedades."
  },
  {
    nombre: "EspÍritu Budokai",
    puntos: 3,
    descripcion: "Desde pequeño tu deseo de competir contra otros guerreros ha estado presente y ahora que estás en el florecer de tu adolescencia haz hecho todo lo posible por saciar este deseo participando en todos los Budokais que se te presenten, por este motivo tus habilidades han crecido de una manera diferente a aquellos que han entrenado de manera más convencional. Un personaje con esta ventaja en la creación de personaje transformara sus dados d10 de desarrollo de caracteristicas principales en dados d12, y sus dados d20 de características secundarias en 2 dados d12."
  },
  {
    nombre: "Defecto Físico",
    puntos: -3,
    descripcion: "En la historia de tu personaje ya sea por nacimiento o debido a tus entrenamientos deberás anexar un defecto físico importante como ser mudo, ciego o haber perdido alguna extremidad. Dicha desventaja o carencia física deberá estar vigente al inicio del juego de tu personaje. Un personaje que tenga esta desventaja no podrá comprar la ventaja \"Autoparte\"(4p) para negar esta desventaja."
  },
  {
    nombre: "Energía Incontrolable",
    puntos: -3,
    descripcion: "Tu cuerpo tiene los canales de ki dañados, o estos jamás pudieron trabajar en sincronización con el cuerpo, sea cual sea la razón, cuando lanzas alguna técnica o hechizo utilizas más energía de lo normal consumiendo abrumadoramente tu ki.\n\nEl personaje en su creación lanzará dos veces el dado de ki, y se quedará con el mejor resultado de uno de los dados d6, dado el abrupto esfuerzo hecho en sus entrenamientos de control de técnicas. Cuando lances una técnica o hechizo tendrás un gasto de energía de 2p adicionales que también se anotarán a la consumición."
  },
  {
    nombre: "Senda del puño Jinken",
    puntos: 4,
    descripcion: "Has recibido uno de los entrenamientos ancestrales del Jinken, ya sea por tu propio conocimiento o a través de un plan secreto de tu maestro. Has dedicado años de entrenamiento al desarrollo de tu fuerza, con el objetivo de romper los límites mortales desde una edad temprana y alcanzar un dominio sobrenatural. Un personaje que adquiera esta ventaja sacrificará todos sus dados d10 de desarrollo por un único dado d20 de desarrollo, que solo podrá ser lanzado a la característica de fuerza."
  },
  {
    nombre: "Auto parte",
    puntos: 4,
    descripcion: "Tu personaje ya sea por haber sufrido algun accidente o por la decisión de elevar determinada capacidad, cuenta con una parte de su cuerpo la cual fue remplazada por un sofisticado artilugio alquimico, un mecanismo tecnológico perfectamente funcional. Un personaje con esta ventaja contara con el injerto de un mecanismo que reemplazara, un brazo, un ojo, una pierna, dependiendo del como sea su auto-parte, la misma bonificara una de sus características, incrementandole 1d10 adicional a fuerza, destreza, agilidad, fortaleza o inclusive sentidos."
  },
  {
    nombre: "Corpulento",
    puntos: 4,
    descripcion: "Tu personaje es de enorme estructura física, seguramente alcanzando 2 metros en su adolescencia, volviéndolo un ideal artista marcial. Esta ventaja añadirá una fase de salud adicional a la barra de salud positiva, por lo cual, tendrías 4 fases."
  },
  {
    nombre: "Sabueso del Shogun",
    puntos: 5,
    descripcion: "Tu personaje ha sido criado en las artes de la batalla para servir al Shogun soberano de sus tierras. Buscas representar, con tu fuerza, la palabra del regente máximo de tu nación. Puede que provengas de un antiguo clan samurái de Saitama, de una prestigiosa familia de hechiceros al servicio del máximo general del Imperio del Naciente, o incluso que sirvas al siniestro Saidai Sombra de la legendaria aldea Mahoshin. Tu entrenamiento, marcado por una devoción absoluta y un sacrificio personal inquebrantable, se refleja en un estilo de lucha de letalidad firme e implacable. Un personaje con esta ventaja,al luchar una batalla en nombre de su Shogun, tras gastar 10 puntos de Ken, elevara la potencia de todos sus ataques, el persoanje obtendrá +1d20 adicional a sus fuentes de daño hasta finalizar la escena de combate. En el caso de poseer una Marca del Destino, la bonificacion a sus fuentes de daño crecerá con su destino, siendo de +1d20 de daño por cada nivel de destino que tenga."
  },
  {
    nombre: "Corto tiempo de vida",
    puntos: -5,
    descripcion: "Pese a tu juventud, ya sea dentro de tu familia o por haber sido criado en extrema pobreza, tu cuerpo tiene una rara enfermedad, puede ser una enfermedad de la sangre o que tu corazón sea demasiado débil, de cualquier manera tus días de vida ya están contados. Un personaje con esta desventaja eventualmente morirá, en la creación de personaje se determinará cuantos años de vida le quedan en una tirada de 1d4."
  },
  {
    nombre: "Determinado",
    puntos: 5,
    descripcion: "Tu personaje esta decidido a ser el mejor en su estilo de lucha, pudiendo tratarse de evolucionar en el manejo de su katana o de las artes marciales a puño limpio. Al adquirir esta ventaja, el jugador debera seleccionar una aptitud de combate, cada vez que su personaje realice una tirada con dicha aptitud seleccionada, contara con 1d10 adicional de esfuerzo."
  },
  {
    nombre: "Futoi",
    puntos: 6,
    descripcion: "Ya sea por ser un practicante del honorable estilo Sumo o por su gran apetito, tu personaje es increíblemente corpulento, con un peso que supera los 200 kg. Un personaje con esta ventaja contará con +1d10 adicional a las tiradas de esfuerzo de Fuerza, además de recibir un bono de +10 a su absorción de daño.\n\nSin embargo, su enorme corpulencia también implica una mayor demanda alimenticia. El personaje necesitará consumir una cantidad de alimentos considerablemente superior a la habitual, pudiendo requerir hasta cuatro veces más alimento que una persona corriente. Si no logra satisfacer esta necesidad, su recuperación diaria de Ki se verá penalizada y reducida a 1d10 , en lugar de recuperar la totalidad de su Ki."
  },
  {
    nombre: "Hombre en pie",
    puntos: 6,
    descripcion: "Has sido entrenado bajo los rigores más escalofriantes, ya sea por maestros Hitokiris o por el temible Shinsengumi, como resultado de este entrenamiento tu cuerpo se ha vuelto inmune al dolor físico, logrando mantenerte en pie para pelear más allá de los límites. Tu personaje es inmune al dolor físico, no se aplicarán efectos de aturdimiento u otros efectos similares que apunten al dolor físico. Ademas si el personaje quedara derribado en la fase de salud inconsciente, este podra consumir 10 p de Ken para resurgir, logrando habilitar esa fase de salud para seguir luchando, al finalizar la escena de combate este caerá tumbado por sus lesiones."
  },
  {
    nombre: "Gemelos del destino",
    puntos: 8,
    descripcion: "Tú y tu hermano gemelo han nacido con un don que los une de manera excepcional. Bajo esta unión comparten una capacidad mutua extraordinaria que crecerá y se desarrollará con el transcurso de sus aventuras.\n\nEsta ventaja debe ser comprada por dos jugadores. Al adquirirla, ambos deberán escoger una característica del tronco en la cual compartirán incrementos. Esto significa que cada vez que uno de los dos aumente uno o más puntos en dicha característica, su hermano gemelo recibirá automáticamente el mismo incremento.\n\nPara que la regla de esta ventaja se aplique, ambos jugadores deben haber comprado la ventaja y los dos personajes gemelos deben encontrarse presentes y siendo jugados durante la misma sesión."
  },
  {
    nombre: "Tekken",
    puntos: 10,
    descripcion: "Has sido favorecido por la gracia de los grandes señores de la guerra, en ti se encarna el espíritu de batalla del guerrero legendario. Tu personaje en su preludio ha despertado el Tekken, siendo capaz de desatar en sus batallas todo su verdadero potencial, logrando así maximizar sus capacidades de combate. El personaje con esta ventaja podrá a voluntad desatar su ken en batalla, liberándolo y pudiendo dar uso a todas sus potenciaciones. En el caso que el personaje en un combate singular contra un oponente de mayor presencia gane, este al finalizar la escena podrá recuperar todo su ken, esto es posible una única vez por sesión."
  }
];


const ventajasMentales = [
  {
    nombre: "Temple",
    puntos: 1,
    descripcion: "Dada tu determinación o los duros entrenamientos de tu maestro, tu personalidad se ha endurecido y se ha armado de valor para enfrentar cualquier situación. El personaje con esta ventaja contará con 1d10 de desarrollo adicional a presencia. Esta ventaja es característica de personajes que se encontrarán con situaciones de riesgo."
  },
  {
    nombre: "Memoria eidética",
    puntos: 1,
    descripcion: "Tienes una memoria prodigiosa, recuerdas todo lo que lees, todo lo que ves, jamás olvidas una cara. Esta ventaja te dejará recordar automáticamente con éxito cualquier dato que haya pasado frente a ti y hayas visto. De todas maneras, esto no servirá para aquellos jugadores que pretendan justificar su dispersión pidiendo al máster datos de la historia que este no recordase."
  },
  {
    nombre: "Amor",
    puntos: 1,
    descripcion: "Tu personaje está completamente enamorado de otro ser, por esa razón siempre que esté junto a este se sentirá feliz y pleno. Si el amor del personaje llegara a correr riesgo, el personaje acudirá sin pensarlo para rescatarlo. No sera necesario que su amor sea correspondido, pero en caso de que el personaje por el cual siente dichos sentimientos fuera un personaje de algun jugador, debera tener la aprovacion de este.\n\nEl personaje todas las sesiones donde comparta escena con el objetivo de su amor, recuperara 1d20 a su ken temporal. Si el objetivo de su amor estuviera en algún peligro , el personaje será capaz de liberar Ken para defenderlo. Si el amor de un personaje muriera el personaje perderá 1d20 de ken permanente."
  },
  {
    nombre: "Adicción",
    puntos: -1,
    descripcion: "Tu personaje es adicto a algún tipo de droga o sustancia en particular, la cual no puede dejar de consumir sin verse afectado. El mero hecho de no sentir en el cuerpo dicha sustancia, haría que el personaje no pueda concentrarse y que su cuerpo no responda como quisiera. El personaje deberá consumir diariamente el objeto de su adicción, caso contrario se verá afectado por la abstinencia, lo que le dará un -20 a todas las acciones que deseara realizar hasta poder consumir nuevamente dicha sustancia."
  },
  {
    nombre: "Protector",
    puntos: -1,
    descripcion: "Tu personaje por razones de su historia es defensor de algo en particular, podría ser de geishas por ser criado por ellas, de monjes por ser un fiel creyente del Shinto o de huérfanos por haber sido uno cuando pequeño. Cual fuera la seleccionada, tu personaje siempre que esté presente en una situación donde el objeto a defender corra riesgo o requiera ayuda, deberá corresponder con ímpetu."
  },
  {
    nombre: "Pesadillas",
    puntos: -1,
    descripcion: "El pasado de tu personaje tiene momentos de horrores y traumas que no quisieras revivir. Algunas noches estas se presentan haciendo que encarnes nuevamente esas emociones negativas, al despertar ese padecimiento te afectará. Al comenzar las sesiones el jugador tirara 1d10, en caso de sacar 1, 2, 3 o 4, el personaje sufrirá terribles pesadillas y restará 1d10 de Ken temporal. Siendo que la perdida de puntos de Ken llevara al personaje al estado de Vacio, quedara en 1 punto de Ken. Un personaje que en su desarrollo de historia pudiera confrontar exitosamente el objeto que provoco su trauma, podra superar esta desventaja."
  },
  {
    nombre: "Salvaje",
    puntos: -1,
    descripcion: "Tu personaje seguramente se ha criado en un escenario inhóspitos, lejano de toda civilización, puede que de niño hayas sido abandonado en tierras salvajes donde una bestia bakemono te tomo como una de sus crías, o eres parte de un tribu antigua que habita en lo profundo de una montaña nevada, por esta razón tu personaje carece de conocimientos y costumbres civilizadas y suele guiarse por su instinto. Un personaje con esta desventaja solo podra tener puntos en conocimiento Bakemono, Herbolaria y conocimiento espiritual, no pudiendo adquirir otros conocimientos en la creacion de personaje."
  },
  {
    nombre: "Rugido de batalla Hojin",
    puntos: 2,
    descripcion: "Seguramente fuiste entrenado en las artes de combate de los antiguos dragones del sur, o tal vez en tu cofradía se te entrenó para ser un Tanque de gran valor. Eres capaz de emitir un poderoso grito de batalla que inspira a todo aquel que sienta tu valiente espíritu de combate. Una única vez por sesión, el personaje podrá realizar una acción narrativa en la que emitirá un potente grito de batalla. Durante esta escena de combate, él y todos sus aliados recibirán una bonificación de +3d10 a sus tiradas de coraje."
  },
  {
    nombre: "Estudiante experto",
    puntos: 2,
    descripcion: "Tu personaje posee un talento natural a la hora del estudio, es capaz de asimilar grandes cantidades de información en breves tiempos. El personaje a la hora de realizar acciones de estudio podrá sumar un nivel adicional en su categoría de aprendizaje."
  },
  {
    nombre: "Lengua antigua",
    puntos: 2,
    descripcion: "El universo celeste esta lleno de diversas razas, y muchas de estas hablan sus propias lenguas antiguas. Un personaje que adquiera esta ventaja contara con una lengua adicional a su eleccion, pudiendo ser esta la lengua Shikon perteneciente a la raza demonio, o la lengua Ryujin propia de los dragones."
  },
  {
    nombre: "Cobarde",
    puntos: -2,
    descripcion: "Tu personaje encuentra peligroso todo lo que lo rodea, siente un exceso de peligro en las situaciones que debe afrontar. El personaje tendrá un penalizador a sus tiradas de coraje de -20."
  },
  {
    nombre: "Bruto",
    puntos: -2,
    descripcion: "Tu personaje es un caso perdido, tal vez creciste en medio de una jungla o solo centraste todo tu potencial en las artes del combate extremo, sea cual sea la razón tu conocimiento es tu lado flaco. Un personaje con esta desventaja no podrá poseer en la creación de personaje más de 4 puntos en la característica de sabiduría, tampoco asignarle a esta dados de desarrollo, ademas ninguno de sus conocimientos podrá superar un máximo de 5 puntos."
  },
  {
    nombre: "Malo para la magia",
    puntos: -3,
    descripcion: "Sea cual fuera la técnica o hechizo que desees controlar, eres un cero a la izquierda en el campo de las Artes de Ki. Un personaje con esta desventaja no podrá poseer en la creación de personaje más de 4 puntos en la característica de principio, tampoco asignarle a esta dados de desarrollo, y además solo podrá comenzar con una única técnica del arte de su dominio de ki."
  },
  {
    nombre: "Código",
    puntos: 3,
    descripcion: "Tu personaje tiene un código al que honra con fidelidad, esto marca su estilo de pensamiento. Éste podría ser el “Bushido” en el caso de un samurái de honor o el “Ninpo” si fuese un Shinobi. Muchas sociedades del universo celeste poseen códigos preestablecidos. El jugador también podría crear un código, pero deberá tener los contenidos suficientes y coherencia como para aprobarse por el narrador. Esta ventaja le otorga al personaje la justificación de poder liberar su ken cuando su código esté en juego. También la determinación de un personaje con código lo templará con un gran dominio de su control mental, obteniendo de esta forma +20 al autocontrol."
  },
  {
    nombre: "Sentidos agudizados",
    puntos: 3,
    descripcion: "Tu personaje tiene como talento natural una capacidad sensorial única, sus sentidos están al nivel de las criaturas más aptas de la naturaleza, el ojo de un águila o el olfato de un lobo. Con esta ventaja un personaje contará con 1d10 de esfuerzo adicional o todas sus tiradas de sentidos."
  },
  {
    nombre: "Sentido del cazador",
    puntos: 3,
    descripcion: "Tu personaje ha desarrollado un sentido extraordinario capaz de percibir el ki de un demonio, seguramente pudiste haber sido entrenado por un cazador de demonios o haberlo desarrollado por alguna condición de un pasado traumático, eres capaz de percibir la energía demonio cuando te concentras. El personaje al invocar su sensibilidad mágica para leer el ki de un ser podrá percibir si este es de sangre demonio."
  },
  {
    nombre: "Odio",
    puntos: -3,
    descripcion: "Podría ser que en tu preludio demonios Mushi devoraron frente a ti a tu familia o que por tu sangre demonio has sido perseguido toda tu vida en las tierras del imperio, alguna de estas razones alimentaron dentro de ti un sentimiento intenso de odio hacia estos. El jugador deberá definir de manera específica el objeto de su odio, pudiendo tratarse de un linaje demonio específico, su antiguo maestro, la raza Sindar, el imperio, etc, el personaje al estar frente a aquel objeto que represente su odio reaccionara de manera agresiva, en el caso de querer contenerse deberá realizar con éxito una tirada de autocontrol, la dificultad la determinará el narrador según la situación."
  },
  {
    nombre: "Terror",
    puntos: -3,
    descripcion: "Después de un incidente traumático, algunos tienden a odiar y otros a temer, tu caso, es el segundo y ahora cuando una de estas criaturas aparece tienes un miedo que es difícil de solventar. Tienes miedo a un tipo de criatura en particular, puede ser una bestia kaiju o un demonio en concreto. Un personaje que se encuentre en presencia de su objeto de miedo sufrirá un penalizador de -40 a sus tiradas de coraje contra el mismo."
  },
  {
    nombre: "Esclavo",
    puntos: -3,
    descripcion: "Tu personaje ya sea desde pequeño o por las vicisitudes de la era es considerado un esclavo, tu tienes amos a los que obedeces sin importar cual fueran sus órdenes, podrías ser un muchacho que fue esclavizado desde pequeño tras una invasión en el reino o haber crecido como un esbirro de un demonio, sea cual sea el concepto sirves a los cometidos de tu amo. Si el personaje deseara romper las cadenas que lo atan deberá interpretar su conciencia libre de forma introspectiva, con el gasto de 20p de ken podrá durante una escena oponerse a cumplir las órdenes de su esclavizador, claro está que esto tendrá nuevas consecuencias si sus amos se enteraran, se deberá repetir el proceso cuanto sea necesario hasta el momento donde el personaje demuestre su propia voluntad frente a sus amos. La desventaja se retirará al lograr enfrentarlos."
  },
  {
    nombre: "Llamada del Cazador",
    puntos: 3,
    descripcion: "Seguramente, tu camino como cazador fue influenciado por tormentos y situaciones de gran dolor en tu pasado. Has transformado todos esos sentimientos en una increíble fuerza, capaz de ser liberada en la cacería demoníaca. Cuando estás en el momento de enfrentar a una de estas temibles criaturas, eres capaz de canalizar esas emociones en una determinación absoluta hacia tu misión como exterminador, bajo el propósito de eliminar a ese demonio a toda costa. El personaje, en una escena de combate contra un demonio, podrá consumir 10 puntos de Ken, obteniendo una bonificación a su precisión y su daño de +1d20 durante toda la escena de combate."
  },
  {
    nombre: "Idolo",
    puntos: 4,
    descripcion: "Tu personaje desde muy pequeño tiene un ídolo al cual éste quiere alcanzar, podría tratarse de un legendario héroe o un temible villano el cual por razones de tu historia se a convertido en tu fuente de inspiración, siendo asi tú seguirás los pasos de tu ídolo, ya sea para servir a sus causas y honrar todo lo que este represente. El personaje que cuente con esta ventaja será capaz ante las adversidades de liberar su Ken para imitar la figura de su ídolo. El jugador en conjunto con el narrador deberán trazar el paradigma de la figura idolatrada."
  },
  {
    nombre: "Temerario",
    puntos: 5,
    descripcion: "Ya sea de forma innata o desarrollado por el rigor de tus entrenamientos tu personaje es capaz de actuar de forma temeraria ante cualquier situación de peligro. El personaje contará con tres dados de esfuerzo a todas sus tiradas de coraje. Además de esto, si un personaje temerario cayera bajo efectos de “paisaje mental”, este podrá disipar totalmente los efectos de terror con un gasto de diez puntos de ken, quedando fuera de este efecto de presencia para realizar sus acciones libremente."
  },
  {
    nombre: "Lealtad absoluta",
    puntos: -5,
    descripcion: "Seguramente desde pequeño, sirves a una figura única para ti, podría ser el señor de tu clan samurái, el jefe de la familia Yakuza que te recogió de las calles o el saidai de tu aldea secreta. Tu personaje tendrá completa devoción por el ídolo que has escogido desde pequeño. Siempre esta relación tiene que ser cercana, no pudiendo ser ajeno a ti. Servirás a esta figura, representándola, sea cual sea la situación, poniendo tu vida en riesgo de ser necesario o entregándola si el señor así lo pide. Un personaje podría liberar su ken para proteger a su figura de lealtad si este se encontrara en riesgo.\n\nNota para el narrador: Este tipo de desventaja es la propia de los personajes samuráis, que veneran absolutamente a su señor. Un personaje que haya elegido esta desventaja deberá entender que su vida le pertenece a su señor."
  },
  {
    nombre: "Vengador",
    puntos: -5,
    descripcion: "Tu personaje está atado por convicción a una venganza, lo cual mueve su vida, dicha venganza deberá ser concretada, el jugador marcará su planeamiento y método constantemente lo más acorde a su naturaleza, pero siempre esta deberá estar en pie en sus grandes decisiones. En el caso que el narrador crea necesario un golpe de impulso vengativo dentro de una situación atada a dicha venganza, el jugador será advertido, en caso de que él mismo quisiera reprimir dichos impulsos deberá consumir 20 puntos de ken. El objetivo a vengarse será conciso, un ser o una sociedad.\n\nSe recomienda al narrador encaminar al jugador hacia su venganza y advertirle siempre que este se desvíe injustificadamente, la desventaja podrá elevarse haciéndose más difícil que concretar con éxito, recordar siempre que la venganza es su convicción."
  },
  {
    nombre: "Arenas del tiempo",
    puntos: -5,
    descripcion: "No tienes pasado, en realidad no puedes recordar quién rayos eres, en tu mente solo existe una nebulosa de ciertas escasas imágenes difusamente claras. El personaje carece de un preludio de historia definida en su creación, el jugador solo podrá indicar tres escenas de pocas imágenes las cuales su personaje recuerda a través de sus sueños o secuencias de flashback, pero nada más, con dichas herramientas el máster podrá trabajar con total libertad de creación. El máster decidirá qué ocurre con la historia. Junto a esta desventaja podrán estar asociadas cualquier desventaja o ventaja misma, las bases de creación de la historia del personaje son las tres escenas declaradas, más allá de eso el master tomará sus propias decisiones."
  },
  {
    nombre: "Hueco",
    puntos: -5,
    descripcion: "Tu personaje desde niño ha sufrido terribles circunstancias traumáticas que le han quitado todas sus emociones, no se inmutara por el miedo, ni por el amor o la amistad. Un hueco es un personaje inexpresivo el cual se manejará de forma fría y analítica para cumplir sus objetivos, los cuales estarán directamente relacionados con su convicción. Un hueco solo podrá tener líneas interpretativas de emocionalidad bajo efectos especiales de ventajas, siendo que solo bajo la ventaja “amigo” podrá desarrollar amistad, o solo la ventaja “amor verdadero” podría sentir amor. Un personaje con esta desventaja reducirá las dificultades de autocontrol y coraje en 60 puntos, aquellas habilidades mágicas de impacto psicológico reducirán su efecto a la mitad al afectarlo. Un personaje hueco es carente de una naturaleza, solo pudiéndose interpretar su alineamiento según la moral de su convicción. En un personaje hueco el cual tenga la convicción de proteger a un monje santo, se lo podrá interpretar como un personaje que lucha contra los seres malignos, pero realmente solo tiene el sentido único de cuidar a su protegido. A discreción del narrador muchas acciones podrían ser restringidas."
  },
  {
    nombre: "Berserker",
    puntos: 9,
    descripcion: "Tu preludio estuvo lleno de dolor e impotencia, podrían haber asesinado a tu persona amada en tu propia cara o peor aún tal vez te hayan obligado a hacerlo, como sea esta desventaja dará drama a tu personaje, deberás establecer las razones por las que esto aflora en ti. Puedes hacer aflorar esos sentimientos y canalizarlos a la ira desmedida, cuando lo haces entras en un estado de furia incontrolable conocido como berserker. Si un personaje en este estado deseara reprimirse, deberá realizar una tirada de autocontrol y superar una dificultad equivalente a su presencia. Tus acciones en combate no podrán ser defensivas, un personaje bajo este estado de ira ignorara los efectos de presencia, tampoco las técnicas mentales tendran efecto en el personaje, no habrá aturdimiento por pérdida de fases de salud. Un personaje en estado de Berserker no podrá presentar defensas, tampoco contara con su nivel de defensa básica, pero contara con una resistencia extraordinaria pudiendo resistir fuentes de daños especiales con su característica de resistencia. Ver reglas de “Berserker”."
  }
];

const ventajasTrasfondos = [
  {
    nombre: "Infortunio",
    puntos: -1,
    descripcion: `Estas metido en un asunto problemático, podría ser que por ingenuidad ayudaste a un sujeto a escapar cuando este estaba siendo perseguido por los soldados del reino, o que accidentalmente rompiste un talismán antiguo que contenía un peligroso Yokai, sea cual fuera lo ocurrido estás tratando de remendar la situación. Un personaje que adquiera esta desventaja, desde el inicio de su personaje en juego deberá buscar la manera de remendar la problemática. Esta desventaja solo podrá ser adquirida por personajes de naturaleza buena.`
  },
  {
    nombre: "Buscando al gran maestro",
    puntos: 1,
    descripcion: `Seguramente eres un sujeto centrado en mejorar aún más tus habilidades en las artes del ki, por esta razón estas bajo la pista de un antiguo maestro del cual deseas aprender, has partido en búsqueda de este gran maestro con apenas pocos datos, pero estas determinado a encontrarlo y conseguir que te acepte como su discípulo. Con esta ventaja un personaje tendrá cierta información de un gran maestro el cual será de su misma profesión o no, el jugador deberá llegar a encontrarlo siguiendo las pistas que el narrador entregará, al lograrlo podrá presentarse y dependiendo del personaje si el gran maestro lo aceptara. El nivel del gran maestro quedará a discreción del narrador siendo siempre mucho más alto que el personaje que compró esta ventaja.`
  },
  {
    nombre: "Servicio obligatorio",
    puntos: -1,
    descripcion: `El daio ha obligado a todas las familias del tu poblado natal a presentar jóvenes para para servir a la nación ante eventuales peligros,  por estas razón tú has sido reclutado seguramente en contra de tu voluntad. Eres un soldado del reino el cual es considerado “carne de cañón”, al cual se le suele asignar el cumplimiento de misiones de todo tipo de peligro. Si un personaje que compre esta desventaja escapara de sus responsabilidades militares se lo considerara un desertor el cual al atraparlo seguramente se le castigará con la muerte.`
  },
  {
    nombre: "Rescate",
    puntos: -1,
    descripcion: `Alguien muy apreciado por ti ha sido secuestrado, tú intentaras ir a su rescate dando el todo por el todo para salvarlo. Un personaje con esta desventaja se encontrará en una misión de rescate conociendo quien o quienes son los captores de su persona querida, el narrador deberá darle algunos datos sobre los mismos. El nivel de dificultad y poder de los enemigos será a discreción del narrador según el contexto de historia del personaje.`
  },
  {
    nombre: "Perdón de raza y credo",
    puntos: 1,
    descripcion: `Aquellos personajes pertenecientes a la temible raza demonio que tengan esta ventaja han encontrado el camino hacia la piedad de la gran diosa sol. Un personaje con esta ventaja tendrá un sello sagrado en la palma de su mano, esta bendición le permitirá habitar en las tierras del imperio sin ser considerado un anatema. Los personajes demonio que tengan esta ventaja tendrán su peligroso instinto hakai dormido.`
  },
  {
    nombre: "Idéntico a antepasado",
    puntos: 1,
    descripcion: `Inexplicablemente tu personaje encarna el rostro de un importante antepasado de tu sangre. Tu misteriosa apariencia idéntica a aquella figura de tiempos remotos podría generar diferentes circunstancias favorables o no entre quienes reconozcan tus rasgos legados.`
  },
  {
    nombre: "Extremadamente pobre",
    puntos: -1,
    descripcion: `Tu personaje se encuentra en la ruina económica, ya sea por ser un campesino quien perdió toda su cosecha o por haber sido desheredado por sus padres, sea como fuera no posee un mísero crédito y ninguna pertenencia. En el inicio del personaje éste no tiene los tres d20 de capital disponible inicial, además tampoco posee equipo, sin excepción. “Un samurái sin katana”.`
  },
  {
    nombre: "Sendero del Ladrón",
    puntos: -2,
    descripcion: `Tu personaje sigue el Sendero del Ladrón, conocido como el Tōzoku, una antigua escuela que ha perfeccionado el arte del robo hasta convertirlo en una disciplina de élite. No eres un vulgar criminal ni un simple ratero: eres un maestro del sigilo, el engaño y la precisión. El Tōzoku enseña que la violencia es ineficiente, ruidosa y deshonrosa. Matar no solo es innecesario, sino que degrada la esencia del arte que practicas. Para los verdaderos practicantes del Tōzoku, el golpe perfecto es aquel donde nadie resulta herido, pero todo ha cambiado.

Este estilo no dicta una moral universal, sino una ética de eficiencia y propósito. Algunos Tōzoku siguen un ideal de equilibrio y justicia, robando únicamente a quienes han acumulado su poder mediante la opresión, el abuso o la violencia. Otros lo hacen por ambición, desafío o autoafirmación. Lo que importa es que cada robo tenga sentido: una meta, un mensaje o una prueba de maestría.

Tu destreza y fama silenciosa te han abierto puertas en el bajo mundo, ganándote el respeto de organizaciones como las Yakuzas y otros clientes que requieren de tus talentos. Desde el inicio del juego, comienzas con un contrato activo que te encomienda el robo de un objeto valioso, símbolo de un primer paso o una nueva reputación.

Un personaje con esta desventaja contará con +1d20 de desarrollo en sigilo. Si posee el dominio del Kageboshi, este bono se aplicará también al manejo de sombras.
En tramas ambientadas en el mundo zenzeniano, esta desventaja se convierte en una ventaja de 2 puntos, ya que los seguidores del Sendero Tōzoku son figuras altamente respetadas dentro de las sociedades ocultas y redes criminales de Zen-Zen.`
  },
  {
    nombre: "Ex compañero",
    puntos: -2,
    descripcion: `Tu personaje y otro personaje de un jugador fueron, en el pasado, una pareja inseparable. Quizás fueron compañeros durante un entrenamiento extenuante para dominar sus técnicas, nakamas dentro de alguna cofradía o incluso verdaderos amigos. Durante aquellos tiempos compartieron experiencias, peligros y momentos importantes que crearon un fuerte vínculo entre ustedes.

Sin embargo, algo grave ocurrió y la relación tomó un rumbo diferente, dejando resentimiento y asuntos sin resolver. Ahora, cada vez que se encuentran, porque por su maldita suerte, como si fuera una maldición, sus caminos vuelven a cruzarse, existe una fuerte tensión difícil de ocultar. El pasado entre ambos hace que trabajar juntos resulte incómodo y que cualquier chispa pueda despertar una explosión de viejas heridas.

Sistema: Para poder adquirir esta desventaja tu personaje y el personaje de otro jugador deberán coordinar adquirir esta desventaja. Ambos deberán construir las situaciones de su pasado con la participación del narrador, las cuales requeriran cumplir la escencia de ese antiguo vinculo. En juego presente, durante sus interacciones deberán hacer sentir los resentimientos y conflictos que existen entre ambos; no será válido simplemente ignorar las acciones, palabras o presencia del otro personaje.

Esta desventaja solo podrá superarse mediante acciones y situaciones que impliquen un verdadero desarrollo de la relación, a discreción del narrador. Los personajes deberán enfrentar aquello que los separó y demostrar, a través de sus acciones, que son capaces de reconstruir el vínculo que alguna vez tuvieron. La desventaja solo podrá considerarse superada cuando ambos hayan logrado volver a convertirse, de alguna manera, en lo que alguna vez fueron.`
  },
  {
    nombre: "Soldado del reino",
    puntos: 2,
    descripcion: `Tu personaje pertenece a las filas del daio, desde pequeño has estado bajo los rigores de la milicia del señorío, seguramente dado tus capacidades extraordinarias como maestro de armas o guerrero de las artes marciales eres muy tenido en cuenta por los capitanes, siendo así las misiones más importantes recaerán en ti. El personaje tendrá el prestigio de ser un soldado del ejército del señor feudal, deberá hacer cumplir la ley y el orden. Un personaje con esta ventaja contará gratuitamente con la ventaja “Equipo” y “Recursos” en un punto, obteniendo una remuneración de 300 créditos mensuales, disponibles desde el inicio del personaje.`
  },
  {
    nombre: "Héroe local",
    puntos: 2,
    descripcion: `Tu personaje ha realizado nobles hazañas, seguramente salvando pequeños poblados de los ataques de bestias kaiju, enfrentando a la Yakuza o incluso a algún demonio, por esta razón se te considera en el área local un genuino héroe. Cuando tu personaje transita aquellos poblados es reconocido y aclamado por los lugareños, quienes mantendrán un trato muy agradecido hacia él. Al escoger esta ventaja el personaje contara con 1d10 de desarrollo a su caracteristica Presencia.`
  },
  {
    nombre: "Aldea secreta",
    puntos: 3,
    descripcion: `Formas parte de una organización Shinobi de mayor escala, una aldea secreta; eres seguramente un Shinobi hecho y derecho. A tu favor y dependiendo de tu rango tendrás información y toda una sociedad ninja que te respalda. Ten en cuenta que los beneficios van acompañados de responsabilidad al servicio a la aldea a la que permanecerás hasta la muerte.`
  },
  {
    nombre: "Escuela de Hechicería",
    puntos: 3,
    descripcion: `Eres un miembro aprendiz seguramente de una escuela de hechicería local la cual podía encontrarse en un pueblo respetado o ciudad importante del reino, en este lugar se te ha aceptado y un conjurador te brindara sus enseñanzas. Un personaje que cuente con esta ventaja deberá seleccionar el ryu de la academia, en dicho lugar este podrá aprender hechizos de dicho ryu hasta el tercer nivel arcano. Esta ventaja sólo puede ser comprada por hechiceros o aquellos que cuenten con la ventaja dominio combinado en hechicería.`
  },
  {
    nombre: "Templo sagrado",
    puntos: 3,
    descripcion: `Tu personaje es un monje o sacerdotisa de un templo sagrado, seguramente fuiste un huérfano que perdió su familia en las guerras o invasiones de seres oscuros al reino. En dicho lugar sagrado tu personaje fue criado e instruido en el dominio espiritual, ya sea en el arte espiritual o como hechicero onmyoji. Actúas al servicio del templo cumpliendo las tareas para velar por las barreras espirituales, y la lucha en contra del mal en cualquiera de sus formas. Un personaje con esta ventaja siempre contará con la sabiduría antigua y el apoyo del gran roshi, además de otros onmyojis del santuario.`
  },
  {
    nombre: "Cofrade",
    puntos: 3,
    descripcion: `Un personaje que adquiera esta ventaja será miembro de una respetada cofradía reconocida en la región, una facción de aventureros típica del universo celeste. En la misma tendrá un rango  y podrá tomar contratos para diversas misiones que al cumplirlas con éxito le entregarán grandes recompensas. Un personaje inicial que adquiera esta ventaja comenzará con un contrato de misión, el cual tendrá una dificultad y recompensa a discreción del narrador,este podría tratar de la caeria de una bestia kaiju común, de la exploración de una tierra lejana o inclusive de la recuperación de un elemento específico de gran interés. Un personaje inicial será un cofrade rango plata. Ver capitulo Universo celeste-Cofradia.`
  },
  {
    nombre: "Recursos",
    puntos: "1 a 3",
    descripcion: `Tu personaje no es un muerto de hambre, tiene varios recursos, capitales que ingresan constantemente. Claro está que estos ingresos deberán ser asistidos por el personaje constantemente.

En un punto, el personaje tiene un ingreso mensual de 300 créditos, seguramente tenga una pequeña tienda de pescado o telas.

En dos puntos el ingreso será de 1000 créditos mensuales, seguramente un mercader con algunos pequeños puestos bien asentados.

En tres puntos será de 3000 créditos mensuales, este mercado seguramente esté en una ciudad importante o algún puerto de la región.

Si el personaje deseara liquidar todo recibirá 4 veces su ingreso mensual. Al inicio del personaje en su primera sesión podrá disponer del monto del dinero mensual.`
  },
  {
    nombre: "Buscado",
    puntos: "-1 a -3",
    descripcion: `Eres perseguido en el país al que perteneces, podrías ser un activista contra el gobierno o un mero   delincuente destacado, o no tener nada que ver con el tema siendo inculpado sea como sea tu cabeza tiene precio, se te busca vivo o muerto, en cualquier ciudad importante o poblado donde haya oficiales del danjo te será un problema. En un punto serás seguramente buscado en las grandes ciudades como un mero delincuente -recompensa de 100 créditos-.

En dos puntos se ha mandado orden de captura en todas las ciudades y puertos y hasta en los pueblos destacados podrían reconocerte, seguramente has robado una buena suma -recompensa de 300 créditos-.

En tres puntos te buscan en toda la región, has liquidado a oficiales o te has acostado con la esposa de alguien importante, vivo o muerto te agarraran, además ten en cuenta que podría también sumarse algún interesado por la suma de la recompensa -recompensa de 600 créditos-.

Se recomienda al narrador no utilizar shinobis para la captura del personaje, preferentemente solo oficiales del daio o pnjs normales interesados, si el jugador sigue acumulando razones para subir la desventaja, al siguiente nivel ya se habilitarán las sociedades ninjas que seguramente podrán dar con su cabeza.`
  },
  {
    nombre: "Deuda Yakuza",
    puntos: "-1 a -3",
    descripcion: `Te has metido en un lío. Ya sea directa, o indirectamente, la mafia quiere cobrarse una deuda de dinero o favor. Tienes una deuda que saldar o de lo contrario tu cabeza caerá. El narrador deberá presionar para que la misma sea saldada, o en caso contrario, cobrar con tu vida o la de tus cercanos. Si la deuda fuera de un punto, le estás debiendo a la mafia por apuestas perdidas, debes alrededor de 500 créditos. En dos puntos le estás debiendo a los Yakuza o una gran suma de dinero o un buen favor que te va a meter en líos, la suma será de 2000 créditos. En tres puntos , te metiste en un gran lío la mafia quiere que le pagues cuanto antes, no confía en ti y te tiene en un ojo, si es una suma oscila en los 5000 créditos y si dejas pasar más tiempo o te matan o te matan los intereses, si no llegara a ser dinero y fuese un favor están pretendiendo que les saques a alguien del medio , podría ser un Hatamoto o un noble influyente en alguna ciudad importante , como sea eso si te va a traer complicaciones si no te sale bien.

Aquellos personajes que tengan esta desventaja no podrán acceder a comprar ventajas como “Extremadamente rico” o “Capitalista”, se prohíbe la compra de inversa también si es por montos de dinero.`
  },
  {
    nombre: "Responsabilidad legada",
    puntos: "-1 a -3",
    descripcion: `Tu personaje por historia tiene una responsabilidad que pudo haber sido de propia o ajena por contexto, como sea estás obligado a cumplir con esta.

Si la misma fuera de un punto podría ser una promesa hecha a un ser querido o a ti mismo de pequeño, algo que marcó e influye en tus objetivos o tal vez casarte con una persona que realmente, aunque te desagrade la idea de hacerlo.

Por dos puntos podrías ser obligado a aceptar la responsabilidad de servir a alguien que no te agrada bajo una condición marcada por el master, o tal vez tu clan pretende marchar la guerra que está próxima para su señor.

Por tres puntos podrías tener que devolver una reliquia sagrada a un templo prestigioso que haya caído en manos de algún demonio aún a costas de tu vida.

La responsabilidad legada deberá ser cumplida caso contrario el narrador podría presentar consecuencias muy negativas para el personaje producto del incumplimiento de la misma.`
  },
  {
    nombre: "Yakuza",
    puntos: "-1 a -3",
    descripcion: `Tu personaje pertenece a una mafia de criminales, ya sea que las influencias de dicha facción abarquen el área local o toda la región. Tus tatuajes y la yukata que vistes te marca como todo un “villano”, un fuera de la ley, lógico que todo esto te traerá conflictos con las autoridades. La yakuza son mafias locales que constantemente son perseguidas por las autoridades de los reinos por su oficio criminal, por esto este tipo de facciones teje relaciones corruptas con dichas autoridades Y lugareños, hasta en algunos poblados alejados la mafia cumple un papel proteccionista, cuidando de estos poblados y siendo aceptados para bien o para mal por sus habitantes.

Siendo la compra de esta ventaja en un punto tu Yakuza tendrá influencias en el área local, extendiendo sus negocios en algún poblado pequeño.

Con dos puntos tu mafia estará metida en alguna ciudad importante con arreglos corruptos con las autoridades, teniendo seguramente casas de apuestas ilegales y burdeles.

Con tres puntos tu mafia será reconocida seguramente en toda la región, siendo de las más antiguas, las influencias de tu clan Yakuza controlaran el mundo criminal de las ciudades más importantes.

Esta desventaja en el caso de tratarse del mundo de Zen-Zen deberá ser tomada como beneficio de prestigio. En el caso de pretender pertenecer a las mafias zenzenianas, se deberá comprar como ventaja, siendo de tres puntos la compra de alguna de las cuatro mafias más dominantes del mundo capital; Onerai, Nezumi, Kaedo o la Triada de Kao.`
  },
  {
    nombre: "Fuente informativa",
    puntos: 2,
    descripcion: `Tu personaje posee un gran informante que si lo contactas te dará la respuesta a los acontecimientos locales. Podría ser un ninja, un viejo Yakuza, un oficial de daio o tal vez el un viejo ex-cofrade retirado de Zen-Zen dueño de la taberna. Se recomienda al narrador no facilitar la información de maneras simples a los personajes, dandole valor de trasfondo esta ventaja o inclusive a las redes espías que podrian existir, la información es un recurso vital en el contexto de una historia, existiendo personajes calificados en aptitudes, técnicas o trasfondos que permiten que la mesa tenga acceso a la misma, encárgate de que este “poder” se haga notar.`
  },
  {
    nombre: "Viejo mercader",
    puntos: 2,
    descripcion: `Podría ser un viejo amigo de tu familia o tal vez tu lo hayas ayudado en tiempos difíciles, tienes un viejo amigo mercader a quien recurres para comprar cualquier tipo de provisiones y hasta objetos mágicos, tengas dinero o no. El jugador podrá recurrir a este pnj quien tendrá seguramente su mercado en una importante ciudad portuaria, su mercado tendrá diversos recursos comunes y poco comunes, en casos de que no pudieras pagar este te dejará llevarte lo necesario pudiendo saldar tu deuda en el futuro dado que confía plenamente en ti.`
  },
  {
    nombre: "Rivalidad",
    puntos: -2,
    descripcion: `Tú tienes un genuino rival, tal vez no sea realmente tu archinemesis, pero tú y aquel personaje con el que compartes este vínculo, competirán hasta el final de sus días. Tu y otro jugador de la mesa deberan adoptar esta desventaja, junto al narrador deberán trazar los motivos por los que comenzó la rivalidad de sus personajes, los cuales podrían ser lógicos o no, pero su rivalidad deberá ser pasional. Este vínculo deberá desarrollarse sesion a sesion como una constante rivalidad, pudiendo ser que a futuro desenlazaran como enemigos o verdaros amigos.`
  },
  {
    nombre: "Alquimista compañero",
    puntos: 2,
    descripcion: `Ya sea porque fue un criado de tu familia o una historia estrecha, tu personaje cuenta con un amigo competente en la hechicería alquímica. Generalmente este personaje lo encontrarás en un lugar fijo, y podrá proporcionarte todo tipo de creaciones alquímicas. A discreción del narrador el pnj alquimista podrá proporcionarle al personaje cierta cantidad de posiones alquímicas por saga.`
  },
  {
    nombre: "Cazatesoros",
    puntos: "2 a 5",
    descripcion: `Seguramente provengas del mundo de Zen-Zen o tengas el espíritu fronterizo de Horo-Horo, has dado con mapas u otro objeto que te ha mostrado la ubicación exacta de ciertos tesoros perdidos, tal vez fortuna en un Skan hundido en lo profundo del mar o la gran joya perdida de un reino Sindar destruido hace muchos siglos, como sea tú tienes la precisa información de donde se encuentran tus próximos tesoros. Dependiendo el puntaje el valor  del tesoro , así como también las complicaciones que le aguarden al jugador.

Por dos puntos podría tratarse de viajar hasta algún desierto lejano en el cual se encontrará escondido una importante suma de dinero (5000 créditos).

Por tres puntos podría ser una unidad mecha arcana que fue escondida y olvidada por causas de una pasada guerra hace cientos de años  en las cumbres de una montaña de nieve eterna.

Por cuatro puntos se podría tratarse de una exótica espada “Masamune” la cual fue hechizada a la tumba de un señor de la guerra la cual se encuentra en alguna otra esfera.

Por cinco puntos tal vez sea la información precisa de la ubicación de algún legendario objeto único. Como fuera siempre será un tesoro y una dificultad, ya sea las distancias a recorrer o el escenario a enfrentar.

Al preludio del personaje no se podrá encontrar este ya en el escenario, pero sí en viaje, dado que recorrer la distancia es parte de la dificultad. Siempre la información deberá ser real y precisa denotando las dificultades que podría tener la caza del tesoro.`
  },
  {
    nombre: "Rechazado por las bestias",
    puntos: -2,
    descripcion: `Podría ser tu aroma o alguna condición natural tuya, pero por alguna razón extraña las bestias bakemono te rechazan. Los bakemonos amigables no se acercan a ti, los neutrales son hostiles y los agresivos te atacaran sin tregua alguna. El personaje en caso de tener empatía bakemono tendrá una dificultad de interacción bakemono aumentada en +20.`
  },
  {
    nombre: "Merodeador",
    puntos: 3,
    descripcion: `Tu personaje pertenece ya a una sociedad de espionaje con reputación universal: los “Merodeadores”. Distintivamente llevas una marca tatuada, dicha marca representa el símbolo de este culto de las sombras; siempre tendrás a tu favor la información gratuita que contactes con tus “ordenadores”. Muchos mercados y sociedades de la esfera capitalista rebajarán sus precios para ti. Cumples misiones no obligatorias, éstas están montadas con sus respectivas pagas por los “ordenadores”. El máster establecerá al menos un “ordenador” en tu área local.`
  },
  {
    nombre: "Samurái",
    puntos: 3,
    descripcion: `Tu personaje es un genuino samurái, seguramente perteneces a una familia de muchas generaciones que han servido al shogun o algún dansho del universo celeste. Un personaje con esta ventaja será parte de un clan prestigioso, siendo el equivalente a poseer la ventaja clan prestigioso (3p). Siendo que tu sangre pertenece a la elite de guerreros antiguos tu personaje contará con un 1d10 de desarrollo adicional en la característica de presencia. Un samurái que perdiera a su señor caerá en deshonra obteniendo la desventaja ronin.`
  },
  {
    nombre: "Bishonen",
    puntos: 3,
    descripcion: `Tu personaje es inimaginablemente hermoso. Tu belleza y atractivo trasciende el género y orientación sexual. Este tipo de personajes no pueden pasar desapercibidos frente a los ojos de quienes lo presencian.

Tu personaje recibirá una bonificación de +20 a las interacciones sociales como mentir, seducción y cualquier tipo de manifestación artística como la interpretación con yamisen. Solo podrá ser seleccionado por personajes masculinos.

Nota: el personaje bajo seducción podrá afectar a hombres y mujeres por igual, no importando la orientación sexual de estos.`
  },
  {
    nombre: "Prestigio",
    puntos: 3,
    descripcion: `Dado que tu personaje ha demostrado ser muy calificado en determinado campo, ya sea en la cacería de Kaijus que acechan el reino consiguiendo dar muerte a cientos de monstruos , o sanar a varios pueblos de la mortal epidemia de la peste necrótica salvando incontables vidas, has ganado una importante reputación, tu nombre y hazañas son reconocidas en el reino. Un personaje con esta ventaja recibirá  un trato positivo al ser reconocido en las ciudades y demás poblados. Seguramente al presentarse problemáticas en el reino habrá quienes busquen la habilidad  de tu personaje estando dispuestos a recompensar dichas tareas. Los personajes con prestigio muchas veces suelen ser tenidos en cuenta por las figuras importantes del reino, por esta razón mientras más o mayores sean sus hazañas  más lo acercaran a aquellos de mayor estatus en el reino. Un personaje con prestigio recibirá en su creación de personaje un d10 a presencia.`
  },
  {
    nombre: "Amistad",
    puntos: 3,
    descripcion: `Tu personaje junto a otro personaje de la mesa comparten una verdadera amistad que los une, pudiendo ser que sean amigos desde la infancia o que se hayan conocido en la adolescencia en particulares aventuras donde se forjó dicho lazo. Aquellos personajes que cuenten con esta ventaja al encontrarse en situaciones donde su amigo corra riesgos podrían liberar su Ken para protegerlo o ayudarlo. Esta ventaja deberá ser adquirida por dos o más personajes de la mesa.`
  },
  {
    nombre: "Yojimbo",
    puntos: -3,
    descripcion: `Tu personaje ha tomado la responsabilidad de proteger a alguien, ya sea por mantener tu honor o cumplir con un juramento a tu antiguo maestro. Tu lo acompañarás constantemente en sus aventuras para cuidarlo en cualquier situación de peligro. Como Yojimbo podrías ser un respetuoso guardián, o tal vez un revoltoso sujeto que le causara más problemas de los pensados a tu protegido. Sea como sea, intentaras cuidar de dicho sujeto arriesgano tu propia vida si es necesario.

El jugador que compre esta desventaja tendrá que arreglar con otro jugador, quien tomará el papel de protegido, acordando entre ambos y el narrador la razones de este vinculo. Únicamente podrá ser un personaje quien sea el protegido, como personaje Yojimbo deberá siempre exponerse a los peligros que acechen, pero tambien tendrá que respetar las decisiones de su protegido, no limitando las decisiones del mismo, podrá aconsejarle pero no interferir en su voluntad . El Yojimbo ganará la ventaja "Temple", por lo cual tendrá 1d10 más a presencia.

La convicción del Yojimbo y la de su protector no deberán ser contrarias.`
  },
  {
    nombre: "Clan prestigioso",
    puntos: 3,
    descripcion: `Perteneces a un clan prestigioso, tu clan es uno de los más reconocidos de toda la región, en cualquier ciudad o poblado conocerán el símbolo de tu casa, podría tratarse de una antigua familia de cazadores de demonios o un temido clan shinobi que cuida los poblados carenciados. Además de esto tu clan tiene generaciones de héroes de antaño que han ayudado al señor feudal en momentos de caos en el reino, todo aquel que sea nativo de la región y que interaccione contigo reconocerá tu clan tratándote con respeto y admiración. Esta ventaja te dará mejor respuesta entre los círculos sociales; facilitando las relaciones dado tu estatus. Un personaje con clan prestigioso recibirá 1d10 adicional a su presencia en la creación de personaje.`
  },
  {
    nombre: "Ronin",
    puntos: -3,
    descripcion: `Eres un joven vagabundo que en su preludio perteneció a alguna prestigiosa casa samurái, pero tras sucesos desfavorables el señor de tu casa ha muerto, cayendo en deshonra por tu fracaso como samurái. Un ronin no será aceptado como samurái por ningún nuevo  señor ni tampoco obtener ningún título de prestigio, nunca podrá alcanzar el título de imperial o shinsengumi del shogunato. No es posible comprar samurái y ronin.`
  },
  {
    nombre: "Rebelde",
    puntos: -3,
    descripcion: `Tu personaje, ya sea porque ha sido criado o se ha unido, a un grupo activista en contra del señor del lugar se considera un rebelde. Deberá ser parte de tus objetivos o convicción participar activamente de las acciones que tome el grupo rebelde.

La creación de la facción y sus objetivos estarán a cargo del narrador en relación a la historia del personaje. Desde el inicio el personaje deberá jugar en el escenario vigente.`
  },
  {
    nombre: "Amigo anatema",
    puntos: -3,
    descripcion: `Tienes una genuina amistad con alguien quien es considerado un anatema en los reinos del imperio, podría tratarse de un demonio del mundo libre de Zen-Zen o tal vez un brujo el cual utiliza la magia oscura sin fines malignos, en cualquiera de los casos esta estrecha amistad podría ocasionar graves dificultades. Un personaje que posea esta desventaja obtendrá la ventaja “Amistad” con dicho pnj, el jugador deberá entender que si se descubriera su vínculo con dicho anatema su vida correría peligro por violar la ley imperial.`
  },
  {
    nombre: "Persiguiendo un demonio",
    puntos: "-3 a -5",
    descripcion: `Podría ser que tu personaje fuera un miembro de un prestigioso clan de cazadores de demonios o tal vez alguien quien busca justicia contra aquel ser oscuro que destruyó su pueblo natal, por esto tu personaje está persiguiendo a un temible demonio con el fin de acabar con su maldad. Por tres puntos en esta desventaja podría tratarse de un demonio vulgar que acecha en poblados pequeños. Por cinco puntos en esta desventaja se tratara de un temible demonio menor y su hueste, este seguramente teje sus influencias amenazando la prosperidad de todo el reino. El narrador deberá darle al jugador ciertas pistas que orienten su cacería contra la entidad demoníaca.`
  },
  {
    nombre: "Enemigo",
    puntos: "-3 a -5",
    descripcion: `Tu personaje en su preludio ha desarrollado un verdadero enemigo, alguien a quién quieres derrotar decididamente, él y tú se reconocen como antagonistas que intentaran vencerse y hasta acabar con la vida del otro. Las razones que los hayan marcado como enemigos tendrán que ser consistentes, pudiendo existir contrariedades en sus naturalezas y convicciones. El enemigo podría ser un pnj con habilidades del tipo marcial, mágicas o su poder podría residir en sus influencias. En el caso de tomar esta desventaja en 3 puntos, tu enemigo será de un poder similar al tuyo. Por cuatro puntos seguramente te supere en habilidades. Por cinco puntos no solo contará con un poder desmedido a comparación contigo, sino que también podría ser hasta un nacido bajo una marca del destino.`
  },
  {
    nombre: "Amigo villano",
    puntos: -4,
    descripcion: `Tienes una relación de genuina amistad con alguien que se ha convertido en un verdadero villano, ambos aparentemente han tomado caminos muy diferentes y así como tú quieres hacer que éste recapacite, él quiere que tu te le unas a sus fechorías. Podría tratarse de una amistad de toda la vida que ha tomado el rumbo de las artes mágicas oscuras o alguien que entrenaba contigo como discípulos de un honorable maestro, quien fue expulsado por el sensei y ahora vende sus servicios vilmente a una temible Yakuza. El jugador deberá estar intencionado en cambiar el destino de su amigo para volverlo al sendero correcto, pero el villano también constantemente intentara tentarlo bajo todo tipo de medios, sea como sea esa paradójica relación de amistad, ambos siempre la honraran.`
  },
  {
    nombre: "Gran Maestro",
    puntos: "4 a 8",
    descripcion: `Eres alumno de un gran maestro, sea cual fuera tu Dominio éste te tiene como discípulo, es quien te enseña y se encarga de tu entrenamiento. Tu maestro maneja a la perfección el control de técnicas, ha sido este quien te ha entrenado desde hace varios años. Este personaje tendra el mismo Dominio del Ki que tú has elegido en nivel inicial, y en niveles superiores podrá tener Dominios avanzados, deberás anexar a tu historia el entrenamiento con este, además de acordar con el máster sus lineamientos, personalidad y trato mutuo.

Por cuatro puntos el gran maestro será una persona que te ha tomado con el fin de enseñarte el arte de técnicas y prepararte para enfrentar tus problemas su poder es moderado (creación de pnj: 160 p tronco/320 p aptitudes máximo 40p en características, +6d10 de desarrollo, +2 nivel de ki absoluto adicional, contará con un arte inicial completa y una técnica especial).

Por seis puntos tu maestro es alguien que ha dedicado mucho esfuerzo en tus entrenamientos y prácticas de tus técnicas, este te enseñara a como ver el mundo desde tu  profesión, tratando de que te vuelvas muy calificado en la misma, su poder es férreo (creación de pnj: 200 p tronco/400 p aptitudes máximo 60p en características, +10d10 de desarrollo, +4 niveles de ki absoluto adicionales, contará con dos artes iniciales completas y dos técnicas especiales).

Por ocho puntos tu maestro es alguien muy poderoso el cual te ha adoptado como único discípulo para centrarse en ti, él pretende no solo que aprendas sus artes de ki  en perfecto control ,sino también que te superes y te conviertas en alguien de mayores cualidades que él mismo, además es quien te mostrará cómo realmente se mueve el mundo que te rodea, hasta podría ser que él deseara legarte todo su estilo y técnicas especiales, solo depende de ti y de tu esfuerzo, su poder y conocimientos  son desmesurados (creación de pnj: 300 p tronco/600 p aptitudes máximo 80p en características, +15 d10 de desarrollo, +6 niveles de ki absoluto adicionales, contará con dos artes completas y tres técnicas especiales, pudiendo tener un solo arte avanzado)

Nota para el narrador, el gran maestro es una figura de respeto que educa y entrena al personaje, deberás enseñar el contexto de este y deberá tener a niveles avanzados una filosofía e ideología de vida desde su profesión principal, la cual te encargaras de transmitir al jugador. La raza, ventajas y desventajas quedarán a total discreción del narrador.`
  },
  {
    nombre: "Capitán espacial",
    puntos: 5,
    descripcion: `Eres el capitán de una embarcación voladora. Además de poseer tu galeon Skan, cuentas con una tripulación de al menos cinco integrantes, estos son hombres los cuales estan a tus servicios por una paga razonable. Tambien podria ser que un personaje de otro jugador el cual aya formado alianza contigo pueda ser parte de tus particulares nakamas.`
  },
  {
    nombre: "Budokai",
    puntos: -5,
    descripcion: `Estas metido en un importante torneo de combate del reino el cual debes ganar, las razones de tu motivación podrían ser una promesa hecha a tu difunto maestro o una interesante deuda a la yakuza que pone en riesgo tu vida, en dicho torneo tú y los peleadores más respetados de toda la región se presentarán a disputarse el primer lugar. Cualquier participante podrá anotarse previamente no importando cuales sean sus habilidades, pudiendo ser las de un criador de bestias que luchará junto a sus criaturas, un curtido samurái o un misterioso shinobi. El premio del Budokai será a criterio del narrador pudiendo ser una interesante suma de dinero o un objeto raro muy deseado.

Esta desventaja deberá ser comprada por al menos tres jugadores, pero dará pie seguramente a que otros jugadores deseen participar. El torneo deberá iniciarse dentro de las tres primeras sesiones.`
  },
  {
    nombre: "Desertor",
    puntos: -5,
    descripcion: `Sea cuales fuesen tus motivos, desertaste de alguna agrupación de gran influencia, como una aldea secreta o de las temidas fuerzas militares de Saitama. Dicha sociedad elitista dentro de su código de alianza deberá ser “hasta la muerte”, es por esto que te buscan con tanto ímpetu para liquidarte. El jugador deberá saber que, si este da motivos lógicos los o el pnj redentor lo encontrara para liquidarlo, podrían hasta buscarlo en otros mundos en sociedades como por ejemplo el clan Ynasha de la aldea legendaria de las Sombras.`
  },
  {
    nombre: "Gemelo oscuro",
    puntos: -5,
    descripcion: `Podría ser un hermano malvado igual que tú físicamente; conocido o desconocido, alguien desea arruinar tus planes. Dicen que las mentes gemelas tienden a querer ser únicas, de esta misma manera te siguen la pista. El gemelo oscuro es un pnj de mayor poder que el personaje quien tratará de acabar con este por motivos inciertos, este es de lineamiento contrario al personaje de jugador, su profesión será la más lógica para el máster según lo`
  },
  {
    nombre: "Antiguo",
    puntos: -5,
    descripcion: `Tal vez hayas sido sellado por un templo dorado en forma de castigo o fatalmente una onda de congelamiento en terribles tierras nevadas te haya atrapado en un témpano con vida, recientemente te has liberado, pero ya han pasado más de doscientos años y te encuentras perdido en tu nuevo presente. Un personaje con esta desventaja no tiene vínculo con el presente, por esta razón no podrá comprar ninguna ventaja que no sea razonable con su condición de antiguo.`
  },
  {
    nombre: "Clan infame",
    puntos: -5,
    descripcion: `Eres miembro de un clan que en antaño tuvo un importante prestigio en el reino, pero tras actos imperdonables tales como haberse corrompido al poder oscuro volviéndose anatemas o haber traicionado al antiguo rey asesinandolo , este fue declarado como un clan enemigo de todo el reino. El jugador deberá comprender que es parte de un clan que es considerado una amenaza para el reino, siendo así las fuerzas del orden estarán tras él y su clan para hacer justicia.`
  },
  {
    nombre: "Alma dorada",
    puntos: 6,
    descripcion: `Tu eres un joven poseedor de un noble  espíritu que luchará contra el mal donde este se presente, alguien quien ha forjado en su vida una convicción con un fuerte sentido de justicia. Tu personaje seguramente en su preludio ya ha enfrentado desafíos en contra de antagonistas malignos, y por esta razón sabiéndolo o no este se encuentra bajo la mirada del imperio del sol naciente.

Un personaje con esta ventaja estará siendo evaluado como posible candidato a ser reclutado por las fuerzas del imperio, podría ser que un caballero imperial actuara como guía, designándole una serie de desafíos en los cuales este deberá demostrar su convicciones en contra de las fuerzas oscuras. Si el personaje triunfara decisivamente, al finalizar la saga este será reclutado como un nuevo soldado imperial. Un personaje que adquiera esta ventaja recibirá 3d10 de desarrollo a su característica de Presencia en su creación de personaje.`
  },
  {
    nombre: "Torre Arcana",
    puntos: 7,
    descripcion: `Tu personaje pertenece a una sociedad mágica en la cual este aprende y tiene acceso a bibliotecas arcanas para aumentar sus conocimientos, de esta manera también logra conseguir el acceso al conocimiento mágico de sellos y conjuros. Pertenecer a una torre es también una responsabilidad dado que no todo es aprendizaje en una biblioteca, estarás a disposición de colaborar con las tareas designadas por aquellos de mayor estatus en la facción, además los eruditos de la torre tienen fines e ideales en donde tú deberás encontrar lugar. Dependiendo del estatus que poseas en la facción cuan avanzado será tu acceso a “arcanos” mayores en donde las magias son más poderosas. Torre permite acceder a hechizos de nivel 1 a 6, además de esto obtendrá 1d4 adicional a su desarrollo de ki inicial. Ver segmento “Círculos arcanos”. Esta ventaja sólo podrá ser adquirida por aquellos que posean dominio de hechicero o que practiquen dicho arte, asociándose a una sola torre.`
  },
  {
    nombre: "Criado por un héroe",
    puntos: 7,
    descripcion: `Las leyendas del universo celeste seguramente mencionan el nombre de tu sensei, quien te ha criado con sus enseñanzas para que algún día te conviertas en un verdadero pilar de la justicia. Por esta razón, al presentarse las terribles injusticias frente a ti, sientes que tu corazón explota lleno de una emoción violenta, escenas en las cuales podrás despertar la fuerza de tu ken demostrando que el bien nunca callará contra el mal. Un personaje con esta ventaja tendrá la justificación de poder liberar su ken para antagonizar contra el mal en situaciones de verdadera injusticia. Para adquirir esta ventaja el personaje deberá poseer naturaleza buena. El jugador junto al narrador  deberán acordar  quién es o fue su legendario maestro, además de desarrollar un paradigma de justicia que lo guíe en su camino heroico, también podría tratarse que el personaje haya desarrollado una convicción relacionada a su camino heroico.`
  },
  {
    nombre: "Aldea secreta legendaria",
    puntos: 7,
    descripcion: `Desde pequeño has sido entrenado dentro una de las facciones shinobi más reconocidas de todo el universo. Pudiendo pertenecer a las famosas aldeas legendarias aliadas al imperio o a las fuerzas militares onmitsu del mundo Saitama.  Tu personaje es un agente shinobi que representa la antigua sabiduría del manto de las sombras, tu eres un jounin que ha jurado lealtad absoluta a su señor y a la causa de su secta shinobi. Un personaje que adquiera esta ventaja iniciara con todas las técnicas normales de su dominio, podrá poseer las cinco técnicas siempre que cumpla sus requisitos de ki y características. Un personaje de una aldea legendaria tendrá asignado un maestro, el cual cumplirá como instructor y figura superior a quien este responderá en el escalafón shinobi. Pertenecer a este tipo de facción será hasta la muerte.`
  },
  {
    nombre: "Príncipe",
    puntos: 9,
    descripcion: `Tu personaje es hijo de un danjo, un señor feudal de alguna región. Podría ser príncipe de cualquier reino dentro y fuera del imperio. Ten en cuenta que tu personaje pertenece a la realeza, deberá de conocer el campo político del reino al que pertenece, esto incluye la corte mayor, la nobleza influyente y los militares del daio de alto prestigio. El personaje tendrá una bonificación de 20 a su presencia inicial.`
  },
  {
    nombre: "Capitalista",
    puntos: 9,
    descripcion: `Eres extremadamente adinerado, seguramente tus arcas sean mayores a las del mismo señor feudal. Podrías ser un famoso comerciante del reino de Zendo o un magnate de alguna región imperial. Deberás justificar cómo están distribuidos tus capitales y cómo los administran. Por mes tendrás una entrada de 20.000 créditos y si liquidaras todo tendrías cuatro veces dicha suma.`
  },
  {
    nombre: "Mi padre es leyenda",
    puntos: 10,
    descripcion: `Tú eres hijo de una de las personas más reconocidas en el universo celeste, la vivida imagen de él se encarna en ti. Tu padre es un sujeto de gran poder e influencia, alguien quien te aprecia y ya sea por sus enemigos o circunstancias solo te ha criado en tu infancia temprana dejándote a cargo seguramente de alguien de su más suma confianza.

El jugador deberá de coordinar con el narrador que tipo de personaje es este (ya sea profesión primaria y secundarias, lineamientos etc.), este personaje deberá ser de gran trasfondo en ciertos campos, ya sea un Imperialista legendario, un temible asesino o un antiguo Sennin. El nombre de tu padre se reconocerá por aquellos bien entendidos que podrían relacionarse al contexto de sus aventuras.

Además de esto el personaje comenzará con un nivel de ki superior al de cualquier humano, dado el inmenso poder de su progenitor. El personaje comenzará con tres niveles absolutos iniciales (ki inicial 30).`
  },
  {
    nombre: "Clan Legendario",
    puntos: 11,
    descripcion: `Tú eres miembro de uno de los enigmáticos clanes que han forjado la historia a través de las eras. El prestigio de tu estirpe es reconocido en las antiguas leyendas por aquellos grandes conocedores de la historia. Además de este renombre, cada uno de estos clanes posee capacidades únicas heredadas desde tiempos de antaño, lo que los posiciona en la cúspide de los maestros de los antiguos Dominios. El jugador, al obtener esta ventaja, podrá seleccionar uno de los clanes legendarios: el clan Ynasha, guardianes del Himitsu de la tierra de Hanata en el mundo de Nadashi; el orgulloso clan Kurokami, guerreros Jinken de la antigua Uriuja, nativos de las legendarias islas de Gokan en el mundo de Saitama; los jóvenes Tenchu, hechiceros descendientes de la más pura sangre de los Ryujin, errantes del mundo de Nagara; el clan Kusanagi, cazadores de demonios provenientes del sagrado valle de Kurotsuki en el mundo de Xoama; y el infame clan Yagami, asesinos Yamato, habitantes de las fantasmales tierras de Izumo en el mundo de Sekishiki.`
  }
];

const ventajasMagicas = [
  {
    nombre: "Bendición de Eibisu",
    puntos: 1,
    descripcion: `Tu personaje ha sido tocado por la presencia de un dios de la fortuna, por esta razón cada vez que algo te sale muy mal la gracia de Eibisu vendrá para salvarte. En el caso de que el personaje al realizar una tirada de esfuerzo saque fracaso rotundo este podrá realizar nuevamente dicha tirada anulando el efecto de fracaso rotundo y tomando así el nuevo resultado. Esta ventaja se podrá aplicar sólo una vez por sesión.`
  },
  {
    nombre: "Manuscritos adquiridos",
    puntos: "1 a 3",
    descripcion: `Son de tu propiedad manuscritos que contienen fórmulas mágicas antiguas. En el caso de comprar esta ventaja pagando un punto, será el manuscrito de un hechizo a tu elección nivel 1. En el caso de pagar dos puntos, será un manuscrito de hechizo nivel 1 y otro adicional nivel 2. En el caso de pagar tres puntos, será un manuscrito de hechizo nivel 1, otro nivel dos y otro nivel tres a tu elección.`
  },
  {
    nombre: "Dispositivo neotecnico",
    puntos: "1 a 5",
    descripcion: `Posees un dispositivo neotecnico, un elemento extraño de la magia tecnológica, este podría ser desde unas antiparras telescópicas que afinaran tu visión a nivel de la vista de un águila o hasta una sorprendente marioneta la cual te servirá en todo lo que gustes. El jugador deberá seleccionar un elemento del segmento de dispositivos neotecnicos a razón de un costo de ventaja equivalente al nivel de tecnología de dicho dispositivo.Ver segmento de “dispositivos neotecnicos”.`
  },
  {
    nombre: "Objeto mágico",
    puntos: "1 a 8",
    descripcion: `Tu personaje cuenta con un objeto mágico, materia, un objeto sellado o tal vez un fruto místico. Pudo haber pertenecido a tu familia o lo has encontrado perdido en alguna de tus aventuras. El jugador debería seleccionar un objeto mágico de los preestablecidos en el libro. Ver segmento de “objetos mágicos”.`
  },
  {
    nombre: "Maldición",
    puntos: "-1 a -5",
    descripcion: `Tu personaje posee una maldición encima, esta podría ser algo gracioso o algo realmente mortal.

Por un punto el personaje podría cambiar de sexo cuando se moje con agua fría y volver a su normalidad con agua caliente.

Por dos puntos el personaje podría tener una maldición que no le permitiese entrar a una casa ajena sin previo permiso de alguien que se encuentre dentro.

Por tres puntos la maldición que pesa sobre el personaje comienza a tornarse mortal, podría ser que tu personaje tenga una maldición que no le permita utilizar sus habilidades mágicas en días de lluvia.

Por cuatro puntos podría ser que tu personaje no pudiera curar su daño por medio de la recuperación normal por fortaleza, debiendo este siempre recurrir a métodos mágicos.

Por cinco puntos podría ser que tu personaje no pudiera incrementar una de sus características principales por profesión jamás, no pudiendo elevar los valores permanentes de la misma.

El master siempre deberá de regularizar el coste de esta desventaja si desea acordar otras maldiciones con un jugador.`
  },
  {
    nombre: "Objeto magico robado",
    puntos: -1,
    descripcion: `Motivado por tu ambición o tu codicia, te has robado un antiguo objeto mágico. Pudiste haber hurtado el objeto a una familia reconocida del reino, a un peligroso jefe de la Yakuza o a un viejo templo shinto. Por tal acción, aquellos dueños te buscarán incansablemente para recuperar lo suyo y castigarte. El jugador podrá comprar un objeto mágico de coste mayor a 1 punto, adquiriéndolo a 1 punto menos de su coste. El personaje podrá intentar ocultar su presencia, evitando dejar rastros para que sus perseguidores no lo encuentren, quienes podrían ser más o menos peligrosos dependiendo del contexto en el que el personaje hurtó el objeto.`
  },
  {
    nombre: "Ocultar rasgo demonio",
    puntos: 2,
    descripcion: `Tu personaje cuenta con la habilidad natural de ocultar sus rasgos demonio, dejando solo ver su apariencia humana. Esta ventaja sólo puede ser adquirida por demonios de apariencia similar a la humana o personajes medio demonio.

Sistema: Un personaje con esta habilidad es capaz de ocultar sus rasgos demoníacos, de manera instantánea y consumiendo 2 puntos de ki, su apariencia será completamente humana. El efecto se podrá mantener por todo un día. Si al encontrarse en forma humana el personaje fuera aturdido, este volverá a su forma natural revelando sus rasgos demonio.`
  },
  {
    nombre: "Técnica adicional",
    puntos: 2,
    descripcion: `Te has esforzado mucho para dominar las técnicas que tu antiguo maestro te enseñaba, con tu esfuerzo has logrado controlar más técnicas que cualquier otro de sus alumnos. Tu personaje podrá empezar con una técnica más que la regla normal, comenzando con cuatro en vez de tres. Esta ventaja sólo es posible comprarla una única vez, pero es acoplable con la ventaja gratuita de la profesión “maestro de armas”.`
  },
  {
    nombre: "Perseguido por Kaiju",
    puntos: -2,
    descripcion: `Tu personaje por alguna razón desconocida para él es perseguido por un kaiju, podría tratarse de una manada Trasgo o de un kaiju Wuargo, sea como sea te sigue la pista de cerca y lo sabes. El narrador secretamente deberá lanzar un dado de 10, en el caso de sacar 1, 2, 3 o 4 se presentará en algún momento de la sesión la bestia kaiju común que persigue al personaje, vale aclarar que estas bestias son temibles depredadores que lo pondrá en una situación mortal.`
  },
  {
    nombre: "Auto parte defectuosa",
    puntos: -2,
    descripcion: `Tienes una autoparte que no funciona como se esperaría, falta de mantenimiento, dañada por un combate previo, o porque no tenias los créditos suficientes para colocarte una nueva.

Convives con ella y  sabes que dejará de funcionar en el momento menos indicado. Un personjae para adquirir esta desventaja debera poseer la ventaja "Auto parte" , siendo asi dicha ventaja reducira su coste a 1 punto. Cada vez que quieras utilizar la autoparte, en dicha escena, deberás tirar 1d10, con 1, 2 o 3, la autoparte se trabará o no funcionará durante toda la escena.`
  },
  {
    nombre: "Espíritu shikigami",
    puntos: 3,
    descripcion: `Te has unido a un espíritu de la naturaleza quien te acompaña en tus aventuras sirviendote como tu guardian Shikigami, ambos mantienen una fuerte alianza o una noble amistad que los ata. Podría ser que este juro protegerte y atarse a tu causa, o tal vez dada tu noble personalidad se haya encariñado contigo, convirtiéndose en leales amigos.

El shikigami pertenecera a un elemento de la naturaleza, fuego, agua, tierra, viento, rayo o luz. Su nivel de ki inicial será de 2 absoluto. Las características del espíritu acompañante serán 100p en el tronco y 80 p en aptitudes, máximo a repartir en una aptitud seleccionada 20 puntos y minimo 5 puntos. Contarán con un dado de desarrollo y poseera habilidades magicas segun su elemento ( ver mundo invisible "Espiritus shikigamis"). Su daño será del elemento al que pertenezcan, además de poder absorber fuentes de daño con resistencia de su propio elemento.

Esta ventaja sólo se podrá adquirir con personajes que practiquen el arte espiritual.`
  },
  {
    nombre: "Mascota Bakemono",
    puntos: 3,
    descripcion: `Tu personaje tiene como mascota un Bakemono común, dicha bestia actúara como un leal compañero de aventuras. El jugador podrá seleccionar del bestiario un bakemono común el cual será su mascota aliada. Al comprar esta ventaja la bestia contará con 1 dado de desarrollo a alguna de sus características principales y 1d6 a su nivel de ki. Solo es posible comprar esta ventaja para un personaje con el dominio de criador bakemono.`
  },
  {
    nombre: "Sangre Demoniaca",
    puntos: -3,
    descripcion: `En tu sangre corre el poder del caos y la oscuridad, seguramente tu padre o madre fue un medio demonio y tú has nacido con rasgos de algo de su poder. Tu personaje cuenta con algun razgo propio de la raza demonia de tus antepasados, tal vez cuernos, alas, colas o un enorme brazo grotesco. Ademas en territorias imperiores tu vida sieempre correra riesgo por ser considerado un anatema. Un personaje con esta desventaja en el caso de poseer naturaleza caótica u oscura podrá liberar su esencia Hakai, un aura demoniaca destructiva que lo volvera sumamente letal contra sus oponentes. Tras una invocacion narrativa, superarndo una tirada de Presencia dificultad 20 por nivel de ki absoluto del personaje, siendo exitosa este liberara su Hakai, obteniendo hasta finalizar la escena 1d10 por nivel de ki absoluto de bonificacion a todas sus fuentes de dañó. Un personaje con sangre demoniaca no tendra absorcion a fuentes de daño de luz.`
  },
  {
    nombre: "Cazando el temible Kaiju",
    puntos: -3,
    descripcion: `Tu personaje junto a otro personaje de la mesa se han unido para dar cacería de una temible bestia maligna, pudiendo ser que está haya atacado sus pueblos natales o que hayan sido contratados por campesinos o autoridades del lugar, sea cual sea la razón ambos han juntado fuerzas y estan en busqueda de la temible bestia para darle su fin. Esta ventaja deberá ser adquirida por dos o más personajes de la mesa, se tratara siempre de un kaiju poco común, el narrador podrá elevar el nivel de poder del monstruo si le fuera necesario.`
  },
  {
    nombre: "Linaje Oni",
    puntos: -3,
    descripcion: `Más allá de tu apariencia como demonio ogro eres despreciado tanto por humanos como por los de tu misma raza, como sea siempre serás una amenaza de apariencia grotesca o la sangre más débil de los tuyos. Un personaje del linaje demonio oni contará con la desventaja "Esclavo", debiendo servir siempre a un amo oscuro. Si el jugador comprara la ventaja "Perdon de raza y credo" para su personaje, este se habra liberado de la esclavitud y podra vivir sus aventuras en los reinos, en este caso la desventaja sera convertida en una ventaja, teniendo un coste de 2p.`
  },
  {
    nombre: "Expiación divina",
    puntos: -3,
    descripcion: `Tu personaje ha cometido una grave falta, o ha vivido una vida de la cual se arrepiente, pero ahora busca redimirse. En tu pasado podrías haber llevado una vida como un mercenario sin escrúpulos, haber sido un asesino despiadado o esbirro de un ser oscuro, abandonaste aquella vida buscando consejo de la sabiduría de un monje o poniéndote al servicio en un templo dorado. El personaje con esta desventaja deberá interpretar la búsqueda de un camino justo y benevolente, el cual lo ayudará a purificar su alma, siendo guiado por los consejos de una figura religiosa, quién le otorgó  tareas que deberá cumplir bajo una naturaleza benigna. Aquellos personajes anatemas que deseen verdaderamente redimirse ante la justicia divina adquiriran esta desventaja para poder conseguir el perdón de raza y credo.

Nota para el narrador: un personaje bajo “Expiación divina” se encontrará protegido por un salvoconducto que las autoridades del reino deberán respetar.`
  },
  {
    nombre: "Destino compartido",
    puntos: 3,
    descripcion: `Tu y otro personaje comparten un vinculo del destino, bajo esto ambos una y cientos de veces se encuentraran en diferentes aventuras. Podria ser que ya se conocieran desde su preludio por haberse relaciona para resolver una problematica comun. En cada saga existiran sucesos importantes de la trama en donde ambos estaran ligados, dado que las problemáticas los relacionaran afectandolos directamente, podria tratarse de un siniestro demonio Shitai que a profanado los difuntos de sus pueblos o de un importante budokai que se celebre en el reino. Siendo que los personajes logren en conjunto resolver exitosamente dicha problematica, ambos recibiran una bonificacion de 3 puntos de ken adicionales en la asignacion de Ken del cierre de sesion. El narrador podria poner en una misma saga varios sucesos problematicos a resolver. Esta ventaja debera ser comprada por dos jugadores.`
  },
  {
    nombre: "Medio demonio menor",
    puntos: "4 a 9",
    descripcion: `Llevas en tu sangre el poder de un demonio verdadero, uno de tus padres perteneció a algún linaje de los poderosos demonios menores. El jugador que opte por esta ventaja tendrá como raza medio demonio menor, y se le estará permitido seleccionar su linaje demoníaco entre las diferentes líneas de demonios menores que están detallados en el manual, el costo a pagar estará marcado por el linaje específico elegido.

Ver segmento “Linajes demoníacos”`
  },
  {
    nombre: "Demonio menor",
    puntos: "5 a 10",
    descripcion: `Tu personaje es un demonio menor, una entidad temida por los hombres y respetada por los demonios, eres descendiente del legado de los grandes demonios de la era antigua. Perteneces a algún linaje específico de demonios. El jugador que opte por esta ventaja tendrá permitido seleccionar su linaje demoníaco entre las diferentes líneas de demonios menores que están detallados en el manual, el costo a pagar estará marcado por el linaje específico elegido. Ver segmento “Linajes demoníacos”.`
  },
  {
    nombre: "Destino sellado",
    puntos: -5,
    descripcion: `Tu destino ya está marcado, sea por una maldición o por los dioses mismos estas destinado a que algo suceda, esta fatalidad podría llevarte a la muerte a ti y a los que te rodean, esta secuencia se determinará en la creación de personaje siendo acordada con el narrador, tu eres consciente dado que has sido avisado de tu mal augurio o tienes pesadillas recurrentes sobre el hecho. Podrías ser tú el que en un futuro cercano por accidente libera una poderosa fuerza maligna la cual estuvo sellada por cientos de años.

Detener esta fatalidad sera prioridad para el personaje, el narrador deberá presentarte la línea de historia la cual este deberá resolver para que el destino se corrija, si su mision no tiene éxito el destino sellado se cumplirá inevitablemente y el personaje morira.`
  },
  {
    nombre: "Marca del ogro temerario, mítico cuerno de Gogoko",
    puntos: 6,
    descripcion: `Pese a que desde los inicios la sangre Oni fue bastardeada, los mismísimos oráculos oscuros del gran Panu Yakuta predijeron el despertar de los hijos del gran Titán Gogoko, hijo del dragón del ébano. Tu personaje, ya sea un oni o medio demonio oni, posee en su frente el mítico cuerno del creador del linaje. El intenso poder de esta ornamenta no dejará que el personaje caiga bajo el miedo jamás. Se dice que los generales del ejército de los cien mil demonios portan este extraordinario rasgo. Tu personaje al resolver el chequeo de coraje, no importando el resultado de este (ya sea fallo o fracaso rotundo), siempre serán exitosos. Un personaje Oni con esta ventaja no tendrá la desventaja “esclavo” propia del linaje Oni.

Nota para el narrador: el jugador que posea esta ventaja al presentarse una situación de tirada de personaje podrá realizar su esfuerzo, dado que esto manifiesta su "valor" interpretativo.`
  },
  {
    nombre: "Espíritu Bouken",
    puntos: 6,
    descripcion: `Tu personaje extrañamente cuenta con una suerte para el descubrimiento de objetos mágicos, las leyendas de los antiguos cazadores se refieren a este don como el despertar del espíritu bouken, una fuerza sobrenatural capaz de atraer tesoros perdidos del universo, pero sin embargo para otros simplemente podría tratarse de una buena racha. Lo cierto es que siempre que tu personaje sale de aventuras lograra dar con algún tesoro del universo. Un personaje que cuente con esta ventaja, al emprender una aventura, conseguirá dar con el descubrimiento de uno o más objetos mágicos, dicho objeto será escogido a discreción del narrador, siempre teniendo en cuenta el grado de dificultad de la aventura. Un personaje que cuente con esta ventaja al inicio de juego contará con un objeto magico de rareza hasta poco común.`
  },
  {
    nombre: "Guardian Ayakashi",
    puntos: 6,
    descripcion: `Desde la antigüedad muchas sectas que componen los templos creen que la manipulación sobre espiritus malignos en contra de las presencias Yokai es una herramienta necesaria para la lucha en contra del mal, atando a aquellos ayakashis capturados y obligándolos a actuar a favor del orden espiritual para limpiar su karma. Pero esta es una peligrosa tradición dado que para hacerlo el maestro espiritual debe realizar un pacto con el espíritu maligno, muchos onmyojis arrogantes suelen subestimar la astucia de sus prisioneros, que con manipulaciones los llevaran a quebrar sus propios pactos siendo devorados tras liberarse del sello. La principal razón por la cual un ayakashi acepta es porque al ocurrir la muerte de su maestro éste quedará liberado, viendo a los humanos debiles y influenciables esto tarde o temprano eso sucedera.

Un personaje del dominio maestro espiritual que cuente con esta ventaja deberá poseer la técnica inicial “Guardian shikigami” del arte espiritual. Además el pacto deberá ser claro, dado que si el personaje violara el mismo este se romperá liberando al ayakashi de su juramento como guardián, el cual seguramente tomará venganza.

El el nivel de poder del ayakashi será el de una pesadilla Yurei, contando con dos niveles de ki absolutos, tendrá 120 puntos a distribuir en el tronco y 120 en sus en sus aptitudes, asignado mínimo 5 y máximo 30 en dichas características seleccionadas, además contará con un dado de desarrollo en alguna de sus caracteristicas principales. Ver capítulo “Mundo invisible”.`
  },
  {
    nombre: "Estrella guardiana",
    puntos: 7,
    descripcion: `Tu personaje cuenta con una estrella guardiana, un personaje estrella del destino de algun jugador o pnj, este misterioso personaje lo cuidara apareciendo como salvador en los momentos más propicios. El poder de la misma estará a discreción del narrador, quien además deberá aprobar la historia del personaje permitiéndole esta ventaja. El personaje debera poseer naturaleza buena.`
  },
  {
    nombre: "Criador kaiju",
    puntos: 8,
    descripcion: `Ya sea por tu poder oscuro o por tu naturaleza perversa, tu te has convertido en un criador de bestias kaiju, alguien capaz de sentir y dominar el destructivo instinto de estas temibles criaturas.

Un criador de bestias al poseer esta ventaja, podrá seleccionar una bestia kaiju como su bakemono aliado. Este kaiju verá al personaje como su amo y señor, sirviendole fielmente y cumpliendo todas sus órdenes. El personaje debera ser de naturaleza caótica u oscura, también algunos estereotipos de la naturaleza neutral que se alineen con fines malignos podrán acceder a esta ventaja.

Un criador de bestias al poseer esta ventaja, perderá su ventaja inicial “Mascota bakemono”, además de esto los bakemonos lo percibirán como una presencia kaiju, imposibilitando adquirir alianzas con bestias bakemono. La bestia Kaiju tendra 1d10 de desarrollo a alguna de sus caracteristicas princiapales y 1d6 de desarrollo a su nivel de ki.`
  },
  {
    nombre: "Estrella verdadera",
    puntos: 8,
    descripcion: `Tu personaje ha nacido bajo las influencias cercanas de una de las enigmáticas ciento ocho marcas del destino, pudiendo ser que tu nacimiento sea parte de una leyenda profetizada hace cientos de años por los monjes shintoistas, y por esto en tu destino se haya cargado una enorme responsabilidad, sea cual sea la razón la presencia de tu personaje en cada saga es realmente trascendente para el curso de la historia. El personaje que compre esta ventaja iniciará con un nivel de destino adicional desde creación de personaje. Será requisito para adquirir esta ventaja que el personaje cuente con una convicción. Ver capítulo "Estrellas del destino".`
  },
  {
    nombre: "Adorador",
    puntos: 8,
    descripcion: `Tu personaje es fiel creyente de una divinidad del universo celeste, ya sea un monje religioso o no, será devoto a las tradiciones y preceptos del dios que escoja, de esta manera llevará esta fe en todas sus aventuras.

El jugador escogerá una divinidad a la cual adorará con verdadera devoción, podría ser un kami del shinto, un dios bakemono, un Yomigama oscuro o hasta un temible dijin del caos.

Todo dios deberá ser venerado bajo su paradigma, un personaje deberá cumplir siempre dichos requisitos de naturaleza y prácticas habituales. Las bendiciones podrán invocarse de manera narrativa una única vez por sesión. Si un personaje cambiará su naturaleza o no honrará sus prácticas, perderá la bendición de su dios.`
  },
  {
    nombre: "Criado por un dragón",
    puntos: 9,
    descripcion: `Podría ser que llegaste a él por designios del destino cuando te abandonaron a orillas de aquel río, o tal vez tu padre quien era un importante líder de un clan prestigioso pacto con el que tu fueras criado como su discípulo en las artes del mundo antiguo, por alguna de estas razones tu desde pequeño has sido criado por un antiguo Ryujin, un mítico dragón elemental. Esta figura te ha criado inculcandote todo tipo de enseñanzas del mundo antiguo, con el correr de los años tú has crecido como su único discípulo, ahora seguramente eres un maestro de las artes del ki con el paradigma ancestral de la noble raza ryujin, quienes en antaño fueron los guardianes del universo. Un personaje con esta ventaja deberá ser interpretado con una percepción del universo el cual debe de proteger de las amenazas oscuras, desarrollando seguramente su convicción a base de las enseñanzas de su sensei ryujin. El sensei dragon no tomará interacción directa en el curso de los acontecimientos que le sucederán al personaje, pero sí será su guía, siempre que el personaje viaje al encuentro con su maestro podrá recurrir a sus consejos así como también proseguir con sus entrenamientos. un personaje con esta ventaja iniciara con todas las técnicas de su arte (mientras que cumpla los requisitos de las mismas), iniciara con un adicional de ki de 1d4 relativos, ademas de esto tendra acceso a las aptitudes especializadas del dominio hechicero. El personaje obtendra con esta ventaja la lengua antigua Densetsu.`
  },
  {
    nombre: "Técnica especial",
    puntos: 9,
    descripcion: `Tu personaje ha conseguido dominar la maestría de su arte de ki, desarrollando un gran poder, una técnica especial. Esta podría estar justificada como una técnica legada por su maestro o construida por el mismo. El personaje comenzará con una técnica especial la cual deberá establecerse junto al narrador, será bonificado su principio y presencia de manera gratuita. El personaje contará con las cinco técnicas de su arte.

Esta ventaja le dará a un personaje ki especial (tres absolutos), no podrá comprar un absoluto adicional en su creación de personaje, pero sí tendrá 1d6 relativos.

Sólo se podrá acceder a esta ventaja siendo el caso que uno o mas personajes ya hayan alcanzado el nivel de maestros de sus dominios y posean tecnica especial, con el fin de balancear la llegada de un nuevo personaje con el nivel de desarrollo de la mesa.`
  },
  {
    nombre: "Poder especial",
    puntos: 10,
    descripcion: `Tu personaje tiene una habilidad especial, pudiendo haberla obtenido o estando desde su nacimiento. Esta habilidad es como una técnica natural, así como las que poseen los linajes. Deberá ser construida con el narrador. Un personaje que cuente con esta ventaja tendra una bonificacion de +10 p a su caracteristica Presencia.

Es recomendable que solo los jugadores avanzados den uso a esta ventaja, siempre a discreción del narrador.`
  },
  {
    nombre: "Medio demonio mayor",
    puntos: 10,
    descripcion: `Tu padre pertenece al linaje de los verdaderos reyes oscuros, en tu sangre corre el poder del caos de eras mitológicas. Eres la mezcla del antiguo poder con la sangre humana. El jugador podrá seleccionar un linaje de la sangre mayor demoníaca.Ver capitulo Mundo demonio-Linajes demoniacos.`
  }
];

const ventajasBizarras = [
  {
    nombre: "Torpe",
    puntos: -1,
    descripcion: `La motricidad de tu personaje apesta, lo que le ha traído problemas a lo largo de tu vida para tus entrenamientos. Un personaje con esta desventaja no podrá poseer en la creación de personaje más de 4 puntos en la característica de destreza o agilidad, tampoco asignarle a esta dados de desarrollo.`
  },
  {
    nombre: "Desmemoriado",
    puntos: -1,
    descripcion: `Realmente sí que eres un tipo olvidadizo, los personajes con este defecto suelen tener una memoria muy mala, olvidando siempre nombres, caminos, elementos y hasta datos importantes de la historia. El jugador deberá interpretar un personaje desmemoriado constantemente, no importando las consecuencias negativas o positivas que le acarreen. En caso de ser necesario el máster podrá marcar datos a olvidársel&#x65;**,** si el jugador deseara recordarlos deberá consumir 10 de ken.

Ninguno de estos datos olvidados podrá tener relación directa con la convicción del personaje.`
  },
  {
    nombre: "Fobia",
    puntos: -1,
    descripcion: `Podrías ser el gran guerrero de las artes marciales temido y respetado por muchos pero si alguien supiese de tu temor a los gatos tu prestigio caería en un mar de risas. El jugador debe seleccionar “algo” a lo que su personaje tema absolutamente, siempre que esté bajo la presencia de ese “algo” este entrara en efectos de terror, vale aclarar que el objeto que produce dicho efecto no podrá hacer algo que sea verdaderamente de temer, (ejemplo un Shinigami) sino más bien algo común para el personaje.

Si el jugador deseara repeler dicho pánico deberá consumir 20 de ken con lo cual podrá repeler los efectos de fobia por toda la escena.`
  },
  {
    nombre: "Fracaso romántico",
    puntos: -1,
    descripcion: `No es que seas feo o tal vez si tengas un poco de cara de kapa, como sea algo en ti no anda bien con el sexo opuesto, las mujeres te rechazan constantemente o tratan de evitarte. Cualquier interacción de tu personaje con el sexo opuesto aumenta en 40 la dificultad.

El jugador que seleccione esta ventaja deberá ser consciente que su personaje si está interesado realmente en ligar con una chica.&#xA0;`
  },
  {
    nombre: "Miedoso",
    puntos: -1,
    descripcion: `Tu personaje es increíblemente cobarde, sea una situación peligrosa o no para él todo es un riesgo latente. Aquellos personajes que tengan esta desventaja tienen una penalizacion de -20 en todos sus chequeos de coraje.`
  },
  {
    nombre: "Mano endemoniada",
    puntos: -1,
    descripcion: `Producto de un embrujo o de una mala cordinacion fisica, tu personaje desde pequeño posee una mano traicionera, jamás confiarías tu espada a esta si no fuera el último recurso. Todas las acciones que tu personaje realice con esa mano estarán penalizadas en un -20.`
  },
  {
    nombre: "Identidad idéntica",
    puntos: -1,
    descripcion: `Aunque a ti te parezca inexplicable como la gente puede verlo igual que tú, hay un sujeto que anda dañando tu reputación siempre por los lugares donde andas. Un pnj igual a tu personaje anda trayéndote problemas y para colmo no puedes dar con su paradero.

El jugador con esta desventaja tendrá montones de disparatadas situaciones graciosas creadas por el narrador. El jugador podrá si lo desea tratar de resolver y dar con el paradero de tu identidad idéntica, a su vez el narrador deberá crear montones de desencuentros que deberá sorfear para dar con él.`
  },
  {
    nombre: "Pelon",
    puntos: -1,
    descripcion: `No sabes realmente si es un castigo de los kamis, o si la genética de tu familia tiene este rasgo peculiar. Eres lo que llaman un auténtico pelón. Pudiste haber tenido una hermosa cabellera en algún momento, la cual amabas, pero esta se ha ido y jamás volverá. El jugador que tome esta desventaja debe con su personaje desear con ansias algún día tener pelo, podría envidiar la cabellera de los demás, y hasta poderia volverse esto parte de su propia convicción. Sea como sea, este es un tema muy importante para él.`
  },
  {
    nombre: "Derrochador",
    puntos: -1,
    descripcion: `Eres una persona que no puede guardar un crédito, compras todo lo que ves, lo necesites o no, jamás te has preocupado por el precio y cuanto más tienes, mayores son tus deseos de derrocharlo. En cuanto obtienes algo que no te sirve, buscas la forma de convertirlo en créditos para poder gastarlo. No ha sido la primera vez que has pedido créditos a algún amigo o conocido, con la promesa de devolverlo algún día. Con esta desventaja tendrás todas las sesiones que gastar los créditos que posees, y si no tienes, buscaras la forma de obtener algunos.`
  },
  {
    nombre: "Villano de poca monta",
    puntos: 1,
    descripcion: `Eres un aspirante a villano con un nombre que ya es algo conocido, pero no por inspirar miedo, sino por historias absurdas de tus primeros fracasos: robos ridículos, planes mal ejecutados o huidas cómicas. Aunque estás decidido a ganarte un lugar como verdadero villano, por ahora, intentas que se te respete. Comienzas el juego con un plan villanesco de pequeña escala (como robar algún artefacto mágico o intimidar a comerciantes), pero con grandes sueños de que algún día tu nombre inspire el respeto y el temor que anhelas. Un personaje con esta desventaja debe poseer una naturaleza neutral y contará con uno o más secuaces con habilidades de categoría normal (Ki categoría normal), quienes, no podrias asegurar su lealtad, y a menudo reflejan tu inexperiencia y torpeza.`
  },
  {
    nombre: "Sensible al dolor",
    puntos: -1,
    descripcion: `Tu personaje es un verdadero llorón cuando de lastimarse se trata, tan solo un rasguño le será suficiente para sentir que la muerte vino a buscarlo. Un personaje con esta desventaja deberá interpretar sus lesiones con verdadero énfasis de sufrimiento.`
  },
  {
    nombre: "Huidor experto",
    puntos: 2,
    descripcion: `Si hay algo en lo que realmente eres bueno es en el arte del escape, tu cuerpo reacciona increíblemente a la hora de huir de una situación. El personaje en cualquier acción de huida recibirá una bonificación de movimiento que lo dejará desplazarse física o mágicamente en la escena al doble de su movimiento.`
  },
  {
    nombre: "Cuatro ojos",
    puntos: -3,
    descripcion: `Tal vez naciste con este defecto, o tal vez tus ojos decidieron tomarse unas largas vacaciones justo en plena pubertad. En cualquier caso, sin tus queridísimos y gruesos lentes, el mundo entero es una colección de sombras borrosas y manchas sospechosas. Con esta desventaja, al no poseer tus lentes, tendrás un glorioso penalizador de -40 en cualquier cosa que requiera ver más allá de tus propias narices: atacar, esquivar, encontrar la salida de una habitación o incluso asegurarte de que le estás lanzando una magia de sanación a un compañero y no a un perchero. Pero no todo está perdido, el Kido puede ayudarte a detectar auras, evitando al menos que le pidas disculpas a una estatua por chocarte con ella.`
  },
  {
    nombre: "Yandere",
    puntos: -3,
    descripcion: `Tu personaje está irremediablemente obsesionado con otro personaje (el cual será el *Objeto de tu Devoción* y deberá ser otro jugador que acepte participar en esta relación). No importa si es tu enemigo, tu aliado o simplemente alguien que te prestó atención durante cinco segundos: tu amor es absoluto, irracional e imposible de apagar.

Esta obsesión va más allá de lo normal y se manifiesta en formas exageradas, incómodas o peligrosamente bizarras. El *Objeto de tu Devoción* puede ser completamente indiferente, incómodo o incluso asustado por este comportamiento, pero nada de eso cambiará el destino: el amor de tu personaje es eterno y está dispuesto a cualquier cosa para demostrarlo.

Un perosnaje con esta desventaja al encontrar en peligro a su ser amado, podra liberar su Ken para salvaguardar al mismo.

El personaje objeto de la obsesión del Yandere deberá ser siempre un personaje de un jugador, el jugador objetivo de este desarrollo comico deberá estar de acuerdo con ello para que esta desventaja bizarra pueda habilitarse.&#xA0;`
  },
  {
    nombre: "Debilucho",
    puntos: -3,
    descripcion: `Desde pequeño, siempre has sido el más débil entre los niños, y con los años esto no ha mejorado. Ahora, en la plenitud de tu adolescencia, tu fuerza y resistencia no superan las de un niño bien alimentado… y lo sabes. Un personaje con esta desventaja&#xA0; en la creacion de personaje deberá asignar entre 1 a 4 puntos en las características de Fuerza y Fortaleza.`
  },
  {
    nombre: "Cara de ruin",
    puntos: -3,
    descripcion: `Dado que tu eres seguramente una rata de Zen Zen o tus rasgos de personalidad encajarían con la hipocresía, la falsedad, la traición y el engaño, te es muy difícil ocultarlo ante los demás, siendo así tu apariencia te traicionara, develando una presencia desconfiable. Bajo esta desventaja un personaje al actuar de forma ruin tendrá un penalizador de -40 a sus tiradas sociales, más allá de esto tu cara develara las malas intenciones de tus actos, haciendo que nadie confie en ti.`
  },
  {
    nombre: "Eres el mejor",
    puntos: -5,
    descripcion: `Tu personaje es increíblemente pedante, crees ser el más experto y capaz siempre, para lo que sea no importando si lo eres realmente o no. Este estilo de sujetos mete su nariz en cualquier campo tratando de resaltar sobre los demás, sea peligroso o no el asunto. Podría ser un Shinobi, el cual tratará de controlar a un peligroso bakemono aunque el criador de bestias le advirtiera los terribles riesgos.

El jugador deberá interpretar un personaje extremadamente creído, capaz de realizar cualquier proeza le cueste o no su pellejo.

El jugador podrá repeler los efectos de su pedancia si lo deseara, consumiendo 10p de ken y pudiendo rolear con coherencia acorde a la situación hasta finalizar la escena.`
  }
];



const [busqueda, setBusqueda] = useState("");
const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
const [tipoFiltro, setTipoFiltro] = useState("Todas");

const todasLasVentajas = [
  { categoria: "Físicas", datos: ventajasFisicas },
  { categoria: "Mentales", datos: ventajasMentales },
  { categoria: "Trasfondos", datos: ventajasTrasfondos },
  { categoria: "Mágicas", datos: ventajasMagicas },
  { categoria: "Bizarras", datos: ventajasBizarras },
].flatMap(({ categoria, datos }) =>
  datos.map(ventaja => ({ ...ventaja, categoria }))
);

const busquedaActiva = busqueda.trim() !== "" ||
  categoriaFiltro !== "Todas" ||
  tipoFiltro !== "Todas";

const resultadosBusqueda = todasLasVentajas.filter(ventaja => {
  const texto = busqueda.toLowerCase().trim();

  const coincideTexto =
    ventaja.nombre.toLowerCase().includes(texto) ||
    (ventaja.descripcion || "").toLowerCase().includes(texto);

  const coincideCategoria =
    categoriaFiltro === "Todas" ||
    ventaja.categoria === categoriaFiltro;

  const coincideTipo =
    tipoFiltro === "Todas" ||
    (tipoFiltro === "Ventajas" && ventaja.puntos > 0) ||
    (tipoFiltro === "Desventajas" && ventaja.puntos < 0);

  return coincideTexto && coincideCategoria && coincideTipo;
});
  return (
<main >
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
  {["Físicas", "Mentales", "Trasfondos", "Mágicas", "Bizarras"].map((categoria) => (
    <a
      key={categoria}
      href={`#${categoria.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}`}
      className="
        group rounded-lg border border-violet-400/20
        bg-[#252940]/80 px-2 py-4 text-center
        transition-all duration-300
        hover:border-violet-400/70
        hover:bg-violet-500/15
        hover:shadow-[0_0_15px_rgba(167,139,250,0.15)]
      "
    >
      <span className="
        mb-2 block text-xl text-violet-400
        drop-shadow-[0_0_6px_#A78BFA]
        transition-transform duration-300
        group-hover:scale-125
      ">
        ✦
      </span>

      <span className="font-semibold text-slate-100">
        {categoria}
      </span>
    </a>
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
                    Máximo puntaje en desventajas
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
               <h3 className="font-bold tracking-wider text-[#17212B] uppercase">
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



{/* BUSCADOR RÁPIDO */}
<section className="
  relative mb-14 overflow-hidden rounded-2xl
  border border-violet-500/25
  bg-gradient-to-br from-[#171827] via-[#1b1d30] to-[#11121d]
  p-5 sm:p-7
  shadow-[0_12px_35px_rgba(0,0,0,0.3)]
">

  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />

  <div className="relative">

    {/* ENCABEZADO */}
    <div className="mb-5">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-xl text-violet-400">⌕</span>
        <h3 className="font-bold uppercase tracking-widest text-violet-200">
          Buscador de ventajas
        </h3>
      </div>

      <p className="text-sm text-slate-400">
        Encontrá rápidamente ventajas y desventajas entre todas las categorías.
      </p>
    </div>

    {/* RESUMEN GENERAL */}
    <div className="grid grid-cols-3 gap-3 mb-6">

      {/* TOTAL */}
      <div className="
        rounded-xl border border-violet-400/20
        bg-[#111321] p-3 text-center
      ">
        <span className="block text-2xl font-black text-violet-300">
          {todasLasVentajas.length}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Total
        </span>
      </div>

      {/* VENTAJAS */}
      <div className="
        rounded-xl border border-emerald-400/20
        bg-[#111b1b] p-3 text-center
      ">
        <span className="block text-2xl font-black text-emerald-400">
          {todasLasVentajas.filter(v => v.puntos > 0).length}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Ventajas
        </span>
      </div>

      {/* DESVENTAJAS */}
      <div className="
        rounded-xl border border-rose-400/20
        bg-[#1b141c] p-3 text-center
      ">
        <span className="block text-2xl font-black text-rose-400">
          {todasLasVentajas.filter(v => v.puntos < 0).length}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Desventajas
        </span>
      </div>

    </div>

    {/* CAMPO DE BÚSQUEDA */}
    <div className="relative mb-4">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-violet-400">
        ⌕
      </span>

      <input
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar por nombre o descripción..."
        className="
          w-full rounded-xl border border-violet-400/25
          bg-[#0e101b] py-4 pl-12 pr-12
          text-sm text-white placeholder:text-slate-500
          outline-none transition-all
          focus:border-violet-400/70
          focus:ring-2 focus:ring-violet-500/15
        "
      />

      {busqueda && (
        <button
          onClick={() => setBusqueda("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
        >
          ✕
        </button>
      )}
    </div>

    {/* FILTROS */}
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

      <select
        value={categoriaFiltro}
        onChange={(e) => setCategoriaFiltro(e.target.value)}
        className="
          rounded-lg border border-violet-400/20
          bg-[#111321] px-4 py-3
          text-sm text-slate-200 outline-none
          focus:border-violet-400/60
        "
      >
        <option value="Todas">Todas las categorías</option>
        <option value="Físicas">Físicas</option>
        <option value="Mentales">Mentales</option>
        <option value="Trasfondos">Trasfondos</option>
        <option value="Mágicas">Mágicas</option>
        <option value="Bizarras">Bizarras</option>
      </select>

      <select
        value={tipoFiltro}
        onChange={(e) => setTipoFiltro(e.target.value)}
        className="
          rounded-lg border border-violet-400/20
          bg-[#111321] px-4 py-3
          text-sm text-slate-200 outline-none
          focus:border-violet-400/60
        "
      >
        <option value="Todas">Ventajas y desventajas</option>
        <option value="Ventajas">Solo ventajas</option>
        <option value="Desventajas">Solo desventajas</option>
      </select>

    </div>

    {/* RESULTADOS */}
    <div className="mt-5">

      {busquedaActiva ? (
        <>
          <div className="mb-4 flex items-center justify-between border-b border-violet-400/15 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Resultados encontrados
            </span>

            <span className="font-mono text-sm font-bold text-violet-300">
              {resultadosBusqueda.length}
            </span>
          </div>

          {resultadosBusqueda.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {resultadosBusqueda.map((ventaja) => (
                <div key={`${ventaja.categoria}-${ventaja.nombre}`}>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-violet-300">
                      {ventaja.categoria}
                    </span>
                  </div>

                  <VentajaCard ventaja={ventaja} />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-white/5 bg-black/20 px-4 py-10 text-center">
              <span className="mb-3 block text-3xl text-slate-600">⌕</span>
              <p className="font-semibold text-slate-300">
                No se encontraron coincidencias
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Probá con otro nombre o modificá los filtros.
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-xl border border-dashed border-violet-400/20 bg-black/10 px-4 py-6 text-center">
          <p className="text-sm text-slate-400">
            Escribí el nombre de una ventaja o utilizá los filtros para encontrarla.
          </p>
        </div>
      )}

    </div>

  </div>
</section>



{/* Secciones Ventajas y desventajas*/}


<div className="space-y-14 pb-14">

  {[
    {
      nombre: "Físicas",
      frase: "Forja tu cuerpo, supera tus límites.",
      datos: ventajasFisicas,
      imagen: ventajaFisicaImg
    },
    {
      nombre: "Mentales",
      frase: "Cultiva tu mente, comprende lo que otros ignoran.",
      datos: ventajasMentales,
      imagen: ventajaMentalImg
    },
    {
      nombre: "Trasfondos",
      frase: "Honra tu pasado, porque nadie nace de la nada.",
      datos: ventajasTrasfondos,
      imagen: ventajaTrasfondoImg
    },
    {
      nombre: "Mágicas",
      frase: "Despierta tu potencial, domina aquello que escapa a lo natural.",
      datos: ventajasMagicas,
      imagen: ventajaMagicaImg
    },
    {
      nombre: "Bizarras",
      frase: "Abraza lo extraordinario, porque ser diferente también te define.",
      datos: ventajasBizarras,
      imagen: ventajaBizarraImg
    },
  ].map((categoria) => (
    <section
      key={categoria.nombre}
      id={categoria.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}
      className="
        group/categoria relative overflow-hidden
        scroll-mt-24
        rounded-2xl border border-[#a58a50]/25
        bg-[#101015]
        shadow-[0_12px_40px_rgba(0,0,0,0.35)]
        transition-all duration-500
        hover:border-[#c5a45b]/50
        hover:shadow-[0_18px_50px_rgba(0,0,0,0.5)]
      "
    >

      {/* BANNER DE CATEGORÍA */}
      <div className="
        group/banner relative h-52 overflow-hidden
        bg-[#17171d] sm:h-60 md:h-72
      ">

        {/* IMAGEN */}
        <div
          className="
            absolute inset-0 bg-cover bg-center
            scale-100 transition-transform duration-1000
            ease-out group-hover/banner:scale-110
          "
          style={{ backgroundImage: `url(${categoria.imagen})` }}
        />

        {/* OSCURECIMIENTO */}
        <div className="
          absolute inset-0
          bg-gradient-to-r from-[#08090d]/90 via-[#08090d]/35 to-[#08090d]/10
        " />

        <div className="
          absolute inset-0
          bg-gradient-to-t from-[#101015] via-transparent to-black/20
        " />

        {/* ILUMINACIÓN */}
        <div className="
          absolute inset-0 opacity-0
          bg-gradient-to-r from-[#c5a45b]/10 via-transparent to-transparent
          transition-opacity duration-700
          group-hover/banner:opacity-100
        " />

        {/* CONTENIDO */}
        <div className="
          absolute inset-0 flex items-end justify-between
          gap-4 px-6 pb-7 sm:px-9 sm:pb-8
        ">

          <div className="
            translate-y-3 transition-transform duration-500
            group-hover/banner:translate-y-0
          ">

            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d5b36b]" />
              <span className="text-[#d5b36b] text-xs">✦</span>
              <span className="h-px w-8 bg-[#d5b36b]" />
            </div>

            <h3 className="
              text-3xl font-black uppercase
              tracking-[0.16em] text-[#f3ecdc]
              drop-shadow-[0_3px_12px_rgba(0,0,0,0.8)]
              sm:text-4xl md:text-5xl
            ">
              {categoria.nombre}
            </h3>

            {/* FRASE */}
            <p className="
              mt-3 max-w-2xl
              text-xs font-medium italic
              tracking-wide text-[#e2c98f]
              drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]
              sm:text-sm md:text-base
            ">
              {categoria.frase}
            </p>

            <div className="
              mt-4 h-[2px] w-12 bg-[#c5a45b]/70
              transition-all duration-500
              group-hover/banner:w-28
            " />
          </div>

          {/* CONTADOR */}
          <div className="
            mb-1 flex shrink-0 flex-col items-center
            justify-center rounded-xl
            border border-[#d5b36b]/40
            bg-black/60 px-4 py-3
            backdrop-blur-md
            transition-all duration-500
            group-hover/banner:border-[#e4c77f]/70
            group-hover/banner:bg-[#c5a45b]/15
            group-hover/banner:scale-105
          ">

            {/* TOTAL */}
            <span className="
              font-mono text-2xl font-black
              leading-none text-[#e5c77e] sm:text-3xl
            ">
              {String(categoria.datos.length).padStart(2, "0")}
            </span>

            <span className="
              mt-1 text-[8px] font-bold uppercase
              tracking-[0.2em] text-[#c5bda9]
            ">
              Total
            </span>

            <div className="my-2 h-px w-full bg-[#c5a45b]/25" />

            {/* VENTAJAS Y DESVENTAJAS */}
            <div className="flex items-center gap-3">

              {/* VENTAJAS */}
              <div className="flex flex-col items-center">
                <span className="
                  font-mono text-lg font-black
                  leading-none text-[#d5b36b]
                ">
                  {categoria.datos.filter(v => v.puntos > 0).length}
                </span>

                <span className="
                  mt-1 text-[8px] font-bold uppercase
                  tracking-wider text-[#c5bda9]
                ">
                  Ventajas
                </span>
              </div>

              <div className="h-7 w-px bg-[#c5a45b]/25" />

              {/* DESVENTAJAS */}
              <div className="flex flex-col items-center">
                <span className="
                  font-mono text-lg font-black
                  leading-none text-[#bd7180]
                ">
                  {categoria.datos.filter(v => v.puntos < 0).length}
                </span>

                <span className="
                  mt-1 text-[8px] font-bold uppercase
                  tracking-wider text-[#c5bda9]
                ">
                  Desventajas
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* BORDE INFERIOR */}
        <div className="
          absolute bottom-0 left-0 h-[2px] w-full
          bg-gradient-to-r from-[#c5a45b]/80
          via-[#c5a45b]/20 to-transparent
        " />

      </div>

      {/* VENTAJAS */}
      <div className="
        grid grid-cols-1 gap-4
        bg-gradient-to-b from-[#101015] to-[#0c0c11]
        p-4 sm:p-5 md:grid-cols-2 md:gap-5 md:p-6
      ">
        {categoria.datos.map((ventaja) => (
          <VentajaCard key={ventaja.nombre} ventaja={ventaja} />
        ))}
      </div>

    </section>
  ))}

</div>






      </PageContainer>
    </main>
  );
};

export default Ventajas;
