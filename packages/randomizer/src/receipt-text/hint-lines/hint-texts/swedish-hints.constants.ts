/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { HintTexts } from './hint-texts.type';

const SWEDISH_HINTS: HintTexts = {
  place: ['{place}. Innehåll: {item}.', '{place}: {item}.'],
  giver: ['{place} har det här: {item}.', '{place}: {item}.'],
  pair: ['{dungeon}, de två kistorna i väster: {first} och {second}.', '{dungeon}, i väster: {first}, {second}.'],
  item: ['{item}. Gömställe: {place}.', '{item}: {place}.'],
  owned: '{item} till {player}',
  ownedAlone: 'ett föremål till {player}',
  far: ['{item}. Plats hos {player}: {place}.', '{item}: {place}, hos {player}.'],
  farGiver: ['{place} hos {player} har det här: {item}.', '{place}, hos {player}: {item}.'],
  farAlone: ['{item}. Gömställe: hos {player}.'],
  hidden: {
    owned: '{item} till en annan spelare',
    ownedAlone: 'ett föremål till en annan spelare',
    far: ['{item}. Gömställe hos en annan spelare: {place}.', '{item}: {place}, hos en annan spelare.'],
    farAlone: ['{item}. Gömställe: hos en annan spelare.'],
  },
  sign: {
    on: ['De telepatiska plattorna har ibland en ledtråd åt dig.'],
    full: ['Varje telepatisk platta har en ledtråd åt dig.'],
  },
  fillers: [
    ['Stenen är tyst i dag. Även stenar behöver vila.'],
    ['Klipp tillräckligt med gräs så kan du öppna en butik.'],
    ['En höna glömmer aldrig ett ansikte. Gå vidare.'],
    ['Den här väggen är äldre än slottet, och i bättre skick.'],
    ['Läste du allt? En kista hade gått fortare.'],
    ['En hjälte övade här en gång. Krukorna klarade det inte.'],
    ['Sitt ner en stund. Labyrinten väntar på dig.'],
    ['En karta hjälper mest när någon tittar på den.'],
    ['Gamla hjältar skrev sina namn här. Regnet tog dem.'],
    ['Hör du vatten blir du snart blöt om fötterna.'],
  ],
};

export { SWEDISH_HINTS };
