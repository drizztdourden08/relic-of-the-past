/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const SPANISH_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Gracias a ti escapo de las garras de los monstruos. Muchas gracias.'],
    ['Ganon no podía romper solo el sello de los sabios. Por eso usó al mago Agahnim.'],
    ['Con nuestros poderes rompió el sello y luego nos encerró en estos cristales.'],
    ['Pero Ganon no esperaba que llegaras tan lejos. Sigue adelante y no te rindas. Date prisa.'],
  ],
  maidenTower: [
    ['Gracias por venir tan lejos a rescatarme. Lo sabía: eres el Héroe de la leyenda.'],
    ['Ganon espera en su torre. Quiere cruzar la puerta que une los dos mundos.'],
    ['Si entra en el Mundo de la Luz, nadie podrá pararlo. En este mundo aún puedes encontrarlo.'],
    ['Cumple lo que pide la barrera y ve a este lugar: {tower}. La romperemos con nuestro poder.'],
  ],
  sageTest: [
    ['Bien. Como prueba, ¿puedes traerme esto: {pendant}? Está en este lugar: {dungeon}.'],
    ['Si lo traes aquí, te contaré más de la leyenda y te daré algo a cambio.'],
    ['Ahora, ponte en camino.'],
  ],
  sageTestAnywhere: [
    ['Bien. Como prueba, ¿puedes encontrar esto y traérmelo: {pendant}?'],
    ['Entonces te contaré más de la leyenda y te daré algo a cambio.'],
  ],
  sageTestPalace: [
    ['Bien. Como prueba, ¿puedes vencer al mal de este lugar: {dungeon}?'],
    ['Entonces te contaré más de la leyenda y te daré algo a cambio.'],
  ],
  sageThanks: [
    ['Oh. Venciste al mal de este lugar: {dungeon}. Ahora te contaré más de la leyenda.'],
    ['Hace mucho, los Caballeros de Hyrule protegían a la realeza y guardaban los Colgantes.'],
    ['Casi todos cayeron en la gran guerra. Entre sus descendientes debe aparecer un Héroe.'],
    ['Ya veo. Te creo. Ve a buscar los Colgantes. Y llévate esto contigo.'],
  ],
  sageDarkWorld: [
    ['Soy yo, Sahasrahla. Te hablo a través del vacío por telepatía.'],
    ['Este lugar era la Tierra Dorada, pero un poder maligno la volvió el Mundo de las Tinieblas.'],
    ['Para salvar el Mundo de la Luz, recupera el Poder Dorado y rescata a las siete doncellas.'],
    ['Están en mazmorras llenas de monstruos y trampas. Búscalas en los dos mundos.'],
    ['Solo puedo confiar en ti. Cumple el deseo de este viejo, por favor.'],
  ],
  sagePearl: [
    ['Pero siento que estás indefenso. Antes de seguir, encuentra esto: {item}.'],
    ['Te protege de la magia del Mundo de las Tinieblas para que conserves tu figura.'],
  ],
  sageCave: [['Hay algo escondido en este lugar: {place}. Ve a buscarlo.']],
  tileTreasure: [
    ['Soy yo, Sahasrahla. Cuando tocas estas losas puedo hablarte por telepatía.'],
    ['Una pista: en este palacio hay tesoros escondidos. Búscalos todos.'],
  ],
  tilePearl: [
    ['Soy yo, Sahasrahla el anciano. ¿Tienes esto: {item}? Si no, sigue buscando.'],
    ['Quien lo lleva conserva su figura en el Mundo de las Tinieblas. No lo olvides.'],
  ],
  tileZelda: [['¿Puedes oírme? Soy yo, Zelda. Sé que haces todo lo posible, pero date prisa...']],
  aginahBook: [
    ['Soy Aginah. Siento algo en la Tierra Dorada que sellaron los siete sabios.'],
    ['Debe de ser un presagio del Gran Cataclismo que predijo el pueblo de sangre hyliana.'],
    ['La profecía dice que el Héroe estará en el desierto con esto: {book}.'],
    ['Así podrás leer la lengua de los Hylia. Si no lo tienes, sigue buscando.'],
  ],
  aginahPendants: [
    ['Has reunido los tres Colgantes.'],
    ['Si eres el Héroe con Sabiduría, Valor y Poder, lo que duerme en el bosque será tuyo.'],
  ],
  aginahTrials: [['Tus pruebas te han hecho más fuerte. La sangre del Héroe debe correr por tus venas...']],
  pedestalAwaits: [['Ahora ve al Bosque Perdido. Algo reposa en el pedestal y espera al verdadero Héroe.']],
  pedestalStone: [
    ['En la víspera del Cataclismo el Héroe gana los símbolos de la virtud.'],
    ['Lo que duerme en esta piedra él lo tomará, fiel al linaje de los Caballeros.'],
  ],
  lastPendant: [['Este es el último de los tres Colgantes. Algo te espera en el Bosque Perdido.']],
  villageLegend: {
    ask: ['Los Hylia escondieron muchos tesoros en esta tierra. Uno duerme en el bosque...'],
    prompt: ['¿Lo entiendes?'],
    yes: 'Sí',
    no: 'Para nada',
  },
  oldManPearl: [
    ['El mago ha engañado al Rey y ahora quiere abrir el camino al Mundo de las Tinieblas.'],
    ['Para cumplir tu misión necesitas esto: {item}. Si no lo tienes, sigue buscando.'],
    ['Ahora solo puedo aliviar tu cansancio... Vuelve cuando quieras.'],
  ],
  bullyPearl: [
    ['¿Qué quieres? ¿Tienes algo que decirme, conejo tonto?'],
    ['Vine por el Poder Dorado, pero ahora soy un monstruo y no puedo volver.'],
    ['Si tuviera esto: {item}. Recuperaría mi figura. Así que largo. Fuera.'],
  ],
  stumpyFlute: {
    ask: ['Aquí tomé esta forma. En el otro mundo tocaba la flauta. Allí la perdí...'],
    prompt: ['¿Buscarás mi flauta?'],
    yes: 'Sí',
    no: 'Ni hablar',
  },
  neighbourZora: [
    ['Hola. Perdona por mi jardín tan descuidado. Te contaré una historia interesante.'],
    ['En la fuente del río hay un lago lleno de Zoras, pero es difícil de encontrar.'],
    ['Allí Zora guarda un tesoro. Je je je. Me encantaría verlo.'],
  ],
  gossipSwamp: [
    ['Je je. Gracias. En realidad, la magia de los monstruos hace llover en el pantano.'],
    ['Allí la marca del suelo muestra qué magia necesitas. Entonces quizá pare la lluvia.'],
  ],
  gossipSwampSecret: [
    ['Je je. Gracias. En realidad, la magia de los monstruos hace llover en el pantano.'],
    ['Allí hay una marca en el suelo, pero está borrada. La magia correcta debes hallarla tú.'],
  ],
  gossipSwampOpen: [['Je je. Gracias. Ya no llueve en el pantano. Dicen que las ruinas están abiertas.']],
  fortuneTower: [['Abracadabra. El verdadero Héroe hallará un tesoro en la torre de la montaña.']],
};

export { SPANISH_GUIDES };
