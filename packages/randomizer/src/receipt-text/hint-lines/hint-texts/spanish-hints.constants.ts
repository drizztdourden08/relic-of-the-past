/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { HintTexts } from './hint-texts.type';

const SPANISH_HINTS: HintTexts = {
  place: ['{place}. Contenido: {item}.', '{place}: {item}.'],
  giver: ['{place} tiene esto: {item}.', '{place}: {item}.'],
  pair: ['{dungeon}, los dos cofres del oeste: {first} y {second}.', '{dungeon}, al oeste: {first}, {second}.'],
  item: ['{item}. Escondite: {place}.', '{item}: {place}.'],
  owned: '{item} para {player}',
  ownedAlone: 'un objeto para {player}',
  far: ['{item}. Lugar en el mundo de {player}: {place}.', '{item}: {place}, mundo de {player}.'],
  farGiver: ['{place}, en el mundo de {player}, tiene esto: {item}.', '{place}, mundo de {player}: {item}.'],
  farAlone: ['{item}. Escondite: el mundo de {player}.'],
  hidden: {
    owned: '{item} para otro jugador',
    ownedAlone: 'un objeto para otro jugador',
    far: ['{item}. Escondite en el mundo de otro jugador: {place}.', '{item}: {place}, mundo de otro jugador.'],
    farAlone: ['{item}. Escondite: el mundo de otro jugador.'],
  },
  sign: {
    on: ['Las losas telepáticas a veces guardan una pista para ti.'],
    full: ['Cada losa telepática guarda una pista para ti.'],
  },
  fillers: [
    ['Hoy la piedra calla. Hasta las piedras descansan.'],
    ['Corta bastante hierba y podrás abrir una tienda.'],
    ['Una gallina nunca olvida una cara. Sigue tu camino.'],
    ['Este muro es más viejo que el castillo, y está mejor.'],
    ['¿Lo has leído todo? Abrir un cofre era más rápido.'],
    ['Aquí entrenó un héroe. Las vasijas no lo superaron.'],
    ['Siéntate un rato. El laberinto te esperará.'],
    ['Un mapa ayuda más cuando alguien lo mira.'],
    ['Viejos héroes escribieron aquí su nombre. La lluvia lo borró.'],
    ['Si oyes agua, pronto tendrás los pies mojados.'],
  ],
};

export { SPANISH_HINTS };
