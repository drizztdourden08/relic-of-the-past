/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { HintTexts } from './hint-texts.type';

const POLISH_HINTS: HintTexts = {
  place: ['{place}. W środku: {item}.', '{place}: {item}.'],
  giver: ['{place} ma to: {item}.', '{place}: {item}.'],
  pair: ['{dungeon}, dwie skrzynie na zachodzie: {first} i {second}.', '{dungeon}, na zachodzie: {first}, {second}.'],
  item: ['{item}. Kryjówka: {place}.', '{item}: {place}.'],
  owned: '{item} dla {player}',
  ownedAlone: 'przedmiot dla {player}',
  far: ['{item}. Miejsce w świecie {player}: {place}.', '{item}: {place}, świat {player}.'],
  farGiver: ['{place} w świecie {player} ma to: {item}.', '{place}, świat {player}: {item}.'],
  farAlone: ['{item}. Kryjówka: świat {player}.'],
  hidden: {
    owned: '{item} dla innego gracza',
    ownedAlone: 'przedmiot dla innego gracza',
    far: ['{item}. Kryjówka w świecie innego gracza: {place}.', '{item}: {place}, świat innego gracza.'],
    farAlone: ['{item}. Kryjówka: świat innego gracza.'],
  },
  sign: {
    on: ['Telepatyczne płyty czasem mają dla ciebie wskazówkę.'],
    full: ['Każda telepatyczna płyta ma dla ciebie wskazówkę.'],
  },
  fillers: [
    ['Kamień dziś milczy. Nawet kamienie muszą odpocząć.'],
    ['Zetnij dość trawy, a otworzysz własny sklep.'],
    ['Kura nigdy nie zapomina twarzy. Idź dalej.'],
    ['Ta ściana jest starsza niż zamek i lepiej się trzyma.'],
    ['Czytasz to do końca? Skrzynia byłaby szybsza.'],
    ['Ćwiczył tu bohater. Dzbany tego nie przetrwały.'],
    ['Usiądź na chwilę. Labirynt na ciebie zaczeka.'],
    ['Mapa pomaga najbardziej, gdy ktoś na nią patrzy.'],
    ['Dawni bohaterowie pisali tu swoje imiona. Zmył je deszcz.'],
    ['Jeśli słyszysz wodę, zaraz zmoczysz sobie buty.'],
  ],
};

export { POLISH_HINTS };
