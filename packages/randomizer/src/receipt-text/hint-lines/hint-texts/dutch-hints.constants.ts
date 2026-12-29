/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { HintTexts } from './hint-texts.type';

const DUTCH_HINTS: HintTexts = {
  place: ['{place}. Inhoud: {item}.', '{place}: {item}.'],
  giver: ['{place} heeft dit: {item}.', '{place}: {item}.'],
  pair: [
    '{dungeon}, de twee kisten in het westen: {first} en {second}.',
    '{dungeon}, in het westen: {first}, {second}.',
  ],
  item: ['{item}. Vindplaats: {place}.', '{item}: {place}.'],
  owned: '{item} voor {player}',
  ownedAlone: 'een voorwerp voor {player}',
  far: ['{item}. Vindplaats in de wereld van {player}: {place}.', '{item}: {place}, wereld van {player}.'],
  farGiver: ['{place} in de wereld van {player} heeft dit: {item}.', '{place}, wereld van {player}: {item}.'],
  farAlone: ['{item}. Vindplaats: de wereld van {player}.'],
  hidden: {
    owned: '{item} voor een andere speler',
    ownedAlone: 'een voorwerp voor een andere speler',
    far: ['{item}. Vindplaats in de wereld van een andere speler: {place}.', '{item}: {place}, wereld van een andere speler.'],
    farAlone: ['{item}. Vindplaats: de wereld van een andere speler.'],
  },
  sign: {
    on: ['De telepathische tegels hebben soms een hint voor je.'],
    full: ['Elke telepathische tegel heeft een hint voor je.'],
  },
  fillers: [
    ['De steen zwijgt vandaag. Ook stenen hebben rust nodig.'],
    ['Maai genoeg gras en je kunt een winkel openen.'],
    ['Een kip vergeet nooit een gezicht. Loop door.'],
    ['Deze muur is ouder dan het kasteel, en in betere staat.'],
    ['Heb je alles gelezen? Een kist was sneller geweest.'],
    ['Hier oefende ooit een held. De potten overleefden het niet.'],
    ['Ga even zitten. Het doolhof wacht wel op je.'],
    ['Een kaart helpt het meest als iemand ernaar kijkt.'],
    ['Oude helden schreven hier hun naam. De regen nam die mee.'],
    ['Als je water hoort, heb je straks natte voeten.'],
  ],
};

export { DUTCH_HINTS };
