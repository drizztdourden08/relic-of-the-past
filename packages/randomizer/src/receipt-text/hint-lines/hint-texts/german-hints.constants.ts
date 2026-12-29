/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { HintTexts } from './hint-texts.type';

const GERMAN_HINTS: HintTexts = {
  place: ['{place}. Inhalt: {item}.', '{place}: {item}.'],
  giver: ['{place} hat das hier: {item}.', '{place}: {item}.'],
  pair: ['{dungeon}, die zwei Truhen im Westen: {first} und {second}.', '{dungeon}, im Westen: {first}, {second}.'],
  item: ['{item}. Fundort: {place}.', '{item}: {place}.'],
  owned: '{item} für {player}',
  ownedAlone: 'ein Gegenstand für {player}',
  far: ['{item}. Fundort: {place}. Frag {player}.', '{item}: {place}. Frag {player}.'],
  farGiver: ['{place} hat das hier: {item}. Frag {player}.', '{place}: {item}. Frag {player}.'],
  farAlone: ['{item}: Frag {player}.'],
  hidden: {
    owned: '{item} für einen anderen Spieler',
    ownedAlone: 'ein Gegenstand für einen anderen Spieler',
    far: ['{item}. Fundort in der Welt eines anderen Spielers: {place}.', '{item}: {place}, in einer anderen Welt.'],
    farAlone: ['{item}. Fundort: die Welt eines anderen Spielers.'],
  },
  sign: {
    on: ['Die Telepathie-Platten haben manchmal einen Hinweis für dich.'],
    full: ['Jede Telepathie-Platte hat einen Hinweis für dich.'],
  },
  fillers: [
    ['Der Stein schweigt heute. Auch Steine brauchen Ruhe.'],
    ['Mähe genug Gras, und du kannst einen Laden aufmachen.'],
    ['Ein Huhn vergisst nie ein Gesicht. Geh weiter.'],
    ['Diese Wand ist älter als das Schloss und besser erhalten.'],
    ['Du hast alles gelesen? Eine Truhe wäre schneller gewesen.'],
    ['Hier hat ein Held geübt. Die Töpfe haben es nicht überlebt.'],
    ['Setz dich kurz hin. Das Labyrinth wartet auf dich.'],
    ['Eine Karte hilft am besten, wenn man sie ansieht.'],
    ['Alte Helden schrieben hier ihre Namen. Der Regen nahm sie mit.'],
    ['Wenn du Wasser hörst, hast du bald nasse Füße.'],
  ],
};

export { GERMAN_HINTS };
