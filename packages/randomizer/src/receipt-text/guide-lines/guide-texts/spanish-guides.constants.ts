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
};

export { SPANISH_GUIDES };
